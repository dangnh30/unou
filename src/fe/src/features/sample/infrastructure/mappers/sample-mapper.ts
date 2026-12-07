import type { CreateSampleInput, Sample } from "../../domain";
import type { CreateSampleRequestDto, SampleResponseDto } from "../dto/sample-dto";

export const sampleMapper = {
  toDomain(dto: SampleResponseDto): Sample {
    return { id: dto.id, name: dto.name };
  },
  toCreateRequest(input: CreateSampleInput): CreateSampleRequestDto {
    return { name: input.name.trim() };
  },
};
