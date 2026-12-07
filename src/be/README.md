# Unou Backend — Clean Architecture skeleton

Spring Boot 3.5 · Java 21 · Maven multi-module · PostgreSQL · Spring Data JPA · Flyway · Lombok · MapStruct · ArchUnit

> Đây là **khung** dự án: chỉ có cấu trúc và một feature mẫu `Sample` để minh họa cách các tầng nối với nhau.
> Các phương thức nghiệp vụ đều là `TODO` (ném `UnsupportedOperationException`, được map thành HTTP 501).

## Kiến trúc

```
            ┌──────────────┐        ┌────────────────┐
            │ presentation │        │ infrastructure │
            │ (REST, in)   │        │ (JPA, out)     │
            └──────┬───────┘        └───────┬────────┘
                   │ port.in                │ implements port.out
                   ▼                        ▼
            ┌───────────────────────────────────────┐
            │              application              │
            │  port.in / port.out / usecase / dto   │
            └──────────────────┬────────────────────┘
                               ▼
            ┌───────────────────────────────────────┐
            │          domain (pure Java)           │
            └───────────────────────────────────────┘

   bootstrap = composition root: depends on all modules, wires the beans
```

| Module | Phụ thuộc | Vai trò |
|---|---|---|
| `domain` | (không gì cả) | Entity/aggregate, value object, domain exception, domain service, domain event. Java thuần. |
| `application` | `domain`, `spring-tx` | Use case (`port.in`) + implementation (`usecase`), port ra ngoài (`port.out`), DTO command/query/result, mapper. Không dùng `@Service`. |
| `infrastructure` | `application`, `domain` | JPA entity (tách khỏi domain model), Spring Data repository, adapter implement `port.out`, mapper, external client, messaging, config. |
| `presentation` | `application` | REST controller, request/response, mapper, `GlobalExceptionHandler` (RFC 9457 `ProblemDetail`). |
| `bootstrap` | tất cả | `@SpringBootApplication`, đăng ký use case thành bean (`UseCaseConfig`), `application*.yml`, Flyway migration. |
| `architecture-test` | `bootstrap` (test) | ArchUnit kiểm tra các quy tắc phụ thuộc. |

### Luồng của feature mẫu

```
POST /api/v1/samples
  SampleController ──(SampleRestMapper)──► CreateSampleCommand
      └─► CreateSampleUseCase (port.in)
            └─ CreateSampleService (usecase, bean khai báo trong bootstrap/UseCaseConfig)
                 ├─ Sample.create(...)                    (domain)
                 └─ SampleRepositoryPort.save(...)        (port.out)
                      └─ SamplePersistenceAdapter         (infrastructure)
                           ├─ SamplePersistenceMapper     Sample ⇄ SampleJpaEntity
                           └─ SampleJpaRepository         (Spring Data JPA)
```

### Quy tắc (được ArchUnit kiểm tra — `architecture-test/.../CleanArchitectureTest.java`)

- Phụ thuộc chỉ hướng vào trong: presentation → application → domain; infrastructure → application/domain; không ai phụ thuộc bootstrap.
- `domain` chỉ dùng JDK (không Spring, không JPA).
- `application` chỉ dùng domain + JDK + `spring-tx` + MapStruct.
- `presentation` không phụ thuộc `domain` hay `infrastructure`.
- Controller không gọi `port.out`, `usecase` hay repository; chỉ gọi interface `port.in`.
- Use case không gắn `@Service`/`@Component`.
- `@Entity` chỉ nằm trong `infrastructure.persistence.entity`; Spring Data repository chỉ nằm trong `infrastructure.persistence.repository`.
- Không dùng field injection (chỉ constructor injection, qua `@RequiredArgsConstructor`).

Vì `presentation` không được biết `domain`, use case cần chuyển `DomainException` thành `ApplicationException` trước khi ném ra ngoài.

## Yêu cầu

- JDK 21+ (build với `release 21`)
- Docker (cho PostgreSQL)
- Không cần cài Maven: dùng Maven Wrapper (`mvnw` / `mvnw.cmd`)

## Build

```bash
./mvnw clean install          # Windows: mvnw.cmd clean install
```

Lệnh này build mọi module và chạy test ArchUnit. Không cần database.

## Chạy

```bash
# 1. Khởi động PostgreSQL (db/user/password: unou/unou/unou)
docker compose up -d

# 2a. Chạy từ jar
java -jar bootstrap/target/unou-backend-exec.jar

# 2b. Hoặc dùng Maven
./mvnw -pl bootstrap -am spring-boot:run
```

Flyway sẽ tự chạy `V1__create_samples_table.sql` khi khởi động. Profile mặc định là `dev`.

Thử endpoint (sẽ trả về **501 Not Implemented** cho đến khi các TODO được viết):

```bash
curl -i -X POST http://localhost:8080/api/v1/samples \
     -H "Content-Type: application/json" -d '{"name":"demo"}'
```

### Biến môi trường

| Biến | Mặc định | Dùng cho |
|---|---|---|
| `SPRING_PROFILES_ACTIVE` | `dev` | `dev` hoặc `prod` |
| `SERVER_PORT` | `8080` | cổng HTTP |
| `DB_HOST`, `DB_PORT`, `DB_NAME` | `localhost`, `5432`, `unou` | profile dev (`DB_PORT` cũng là cổng host trong docker-compose) |
| `DB_USERNAME`, `DB_PASSWORD` | `unou` / `unou` | profile dev; **bắt buộc** với prod |
| `DB_URL` | — | profile prod (bắt buộc) |
| `DB_POOL_SIZE` | `10` | profile prod |

Nếu cổng 5432/8080 đã bị chiếm:

```bash
DB_PORT=55432 docker compose up -d
DB_PORT=55432 SERVER_PORT=18080 java -jar bootstrap/target/unou-backend-exec.jar
```

## Thêm một feature mới

1. `domain`: model + value object (+ exception/event nếu cần).
2. `application`: interface `port.in`, `port.out`, DTO, implementation trong `usecase` (không annotation Spring).
3. `infrastructure`: JPA entity, Spring Data repository, mapper, adapter implement `port.out` (`@Component`).
4. `presentation`: request/response, mapper, controller gọi `port.in`.
5. `bootstrap`: khai báo `@Bean` cho use case trong `UseCaseConfig`; thêm migration `V{n}__*.sql`.
6. `./mvnw clean install`: ArchUnit sẽ báo nếu vi phạm quy tắc phụ thuộc.
