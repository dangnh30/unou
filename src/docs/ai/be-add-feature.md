# Backend: thêm một feature

Code tham chiếu: feature `Sample` (đọc trước khi bắt đầu).

| Tầng           | File mẫu                                                                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| domain         | `be/domain/src/main/java/com/unou/domain/model/Sample.java`, `valueobject/SampleId.java`                                                                                                         |
| application    | `be/application/src/main/java/com/unou/application/port/in/CreateSampleUseCase.java`, `port/out/SampleRepositoryPort.java`, `usecase/CreateSampleService.java`, `mapper/SampleResultMapper.java` |
| infrastructure | `be/infrastructure/src/main/java/com/unou/infrastructure/persistence/{entity,repository,mapper,adapter}/Sample*.java`                                                                            |
| presentation   | `be/presentation/src/main/java/com/unou/presentation/rest/{controller,request,response,mapper}/*Sample*.java`                                                                                    |
| bootstrap      | `be/bootstrap/src/main/java/com/unou/bootstrap/config/UseCaseConfig.java`, `src/main/resources/db/migration/V1__create_samples_table.sql`                                                        |

## Các bước (theo đúng thứ tự, từ trong ra ngoài)

1. **domain** `com.unou.domain`
   - `model/Xxx.java`: aggregate, Java thuần, có constructor rehydrate `(XxxId id, ...)` + factory `create(...)` chứa invariant.
   - `valueobject/XxxId.java`: `record` bọc `UUID`, validate trong compact constructor.
   - Lỗi nghiệp vụ: subclass `exception/DomainException`.
2. **application** `com.unou.application`
   - `port/in/XxxUseCase.java`: interface, 1 method `execute(Command|Query)`.
   - `port/out/XxxRepositoryPort.java`: interface nhận/trả **domain model**.
   - `usecase/XxxService.java`: implement port.in, `@RequiredArgsConstructor`, **không** annotation stereotype Spring; `@Transactional` nếu ghi DB.
   - `dto/command|query|result`: `record`. Không trả domain model ra ngoài application.
   - `mapper/`: MapStruct `@Mapper` (component model mặc định, **không** `spring`).
   - Bắt `DomainException` và ném lại subclass `ApplicationException` (presentation không được biết domain).
3. **infrastructure** `com.unou.infrastructure`
   - `persistence/entity/XxxJpaEntity.java`: `@Entity`, Lombok `@Getter @Setter @NoArgsConstructor`. Tách hoàn toàn khỏi domain model.
   - `persistence/repository/XxxJpaRepository.java`: `JpaRepository<XxxJpaEntity, UUID>`.
   - `persistence/mapper/XxxPersistenceMapper.java`: MapStruct `componentModel = SPRING`, map domain ⇄ entity (kèm `default` method cho value object ⇄ UUID).
   - `persistence/adapter/XxxPersistenceAdapter.java`: `@Component`, implement port.out.
   - Gọi API ngoài: `external/`; message broker: `messaging/`. Cả hai đều implement port.out.
4. **presentation** `com.unou.presentation`
   - `rest/request` + `rest/response`: `record`, Bean Validation trên request.
   - `rest/mapper`: MapStruct `componentModel = SPRING`, request → command, result → response.
   - `rest/controller/XxxController.java`: `@RestController`, `@RequestMapping("/api/v1/xxx")`, chỉ inject interface port.in + mapper. `@Valid` trên `@RequestBody`. POST tạo mới trả `201 Created` + header `Location`.
5. **bootstrap**
   - Đăng ký use case thành `@Bean` trong `config/UseCaseConfig.java` (mapper application lấy qua `Mappers.getMapper(...)`).
   - Migration Flyway mới: `bootstrap/src/main/resources/db/migration/V{n}__{mo_ta}.sql` (n = số lớn nhất hiện có + 1).

Mỗi package mới cần có `package-info.java` mô tả vai trò.

## Kiểm tra

```bash
cd be && ./mvnw clean install          # compile + MapStruct + ArchUnit
docker compose up -d && ./mvnw -pl bootstrap -am spring-boot:run   # Flyway + Hibernate validate khi khởi động
```

Lỗi hay gặp:

| Triệu chứng                                             | Nguyên nhân                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------------- |
| ArchUnit fail `application_only_depends_on_domain`      | Dùng class Spring/JPA trong `application`                           |
| ArchUnit fail `presentation_does_not_depend_on_domain…` | Controller/mapper presentation import `com.unou.domain`             |
| MapStruct `Unmapped target property`                    | Thiếu `@Mapping` hoặc tên field lệch (`unmappedTargetPolicy=ERROR`) |
| App fail lúc khởi động: `Schema-validation`             | JPA entity không khớp migration                                     |
| `No qualifying bean of type XxxUseCase`                 | Quên khai báo `@Bean` trong `UseCaseConfig`                         |

Endpoint mới: cập nhật cả FE theo [`api-contract.md`](api-contract.md).
