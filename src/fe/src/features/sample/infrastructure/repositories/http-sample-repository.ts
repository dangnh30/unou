import type { HttpClient } from "@/shared/lib/http";

import type { SampleRepository } from "../../application";
import type { CreateSampleInput, Sample } from "../../domain";
import { sampleResponseDtoSchema } from "../dto/sample-dto";
import { sampleMapper } from "../mappers/sample-mapper";

/** Backend endpoint (Spring Boot: SampleController). */
const SAMPLES_ENDPOINT = "/api/v1/samples";

export class HttpSampleRepository implements SampleRepository {
  constructor(private readonly http: HttpClient) {}

  async create(input: CreateSampleInput): Promise<Sample> {
    // TODO: add auth headers / idempotency key if needed
    const dto = await this.http.post(SAMPLES_ENDPOINT, sampleMapper.toCreateRequest(input), {
      schema: sampleResponseDtoSchema,
    });
    return sampleMapper.toDomain(dto);
  }
}
