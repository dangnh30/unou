package com.unou.infrastructure.persistence.adapter;

import com.unou.application.port.out.SampleRepositoryPort;
import com.unou.domain.model.Sample;
import com.unou.domain.valueobject.SampleId;
import com.unou.infrastructure.persistence.mapper.SamplePersistenceMapper;
import com.unou.infrastructure.persistence.repository.SampleJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Optional;

/**
 * Implements the outbound persistence port with Spring Data JPA.
 */
@Component
@RequiredArgsConstructor
public class SamplePersistenceAdapter implements SampleRepositoryPort {

    private final SampleJpaRepository sampleJpaRepository;
    private final SamplePersistenceMapper samplePersistenceMapper;

    @Override
    public Sample save(Sample sample) {
        // TODO: SampleJpaEntity saved = sampleJpaRepository.save(samplePersistenceMapper.toEntity(sample));
        //       return samplePersistenceMapper.toDomain(saved);
        throw new UnsupportedOperationException("TODO: SamplePersistenceAdapter.save");
    }

    @Override
    public Optional<Sample> findById(SampleId id) {
        // TODO: return sampleJpaRepository.findById(id.value()).map(samplePersistenceMapper::toDomain);
        throw new UnsupportedOperationException("TODO: SamplePersistenceAdapter.findById");
    }
}
