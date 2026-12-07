package com.unou.infrastructure.persistence.mapper;

import com.unou.domain.model.Sample;
import com.unou.domain.valueobject.SampleId;
import com.unou.infrastructure.persistence.entity.SampleJpaEntity;
import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;

import java.util.UUID;

/**
 * Domain model <-> JPA entity mapper.
 */
@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface SamplePersistenceMapper {

    SampleJpaEntity toEntity(Sample sample);

    Sample toDomain(SampleJpaEntity entity);

    default UUID map(SampleId id) {
        return id == null ? null : id.value();
    }

    default SampleId map(UUID value) {
        return value == null ? null : new SampleId(value);
    }
}
