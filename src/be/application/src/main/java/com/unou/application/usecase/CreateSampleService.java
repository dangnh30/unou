package com.unou.application.usecase;

import com.unou.application.dto.command.CreateSampleCommand;
import com.unou.application.dto.result.SampleResult;
import com.unou.application.mapper.SampleResultMapper;
import com.unou.application.port.in.CreateSampleUseCase;
import com.unou.application.port.out.SampleRepositoryPort;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

/**
 * Implementation of {@link CreateSampleUseCase}.
 * No Spring stereotype annotation: the bean is declared in bootstrap (UseCaseConfig).
 */
@RequiredArgsConstructor
public class CreateSampleService implements CreateSampleUseCase {

    private final SampleRepositoryPort sampleRepositoryPort;
    private final SampleResultMapper sampleResultMapper;

    @Override
    @Transactional
    public SampleResult execute(CreateSampleCommand command) {
        // TODO: Sample sample = Sample.create(command.name());
        //       Sample saved = sampleRepositoryPort.save(sample);
        //       return sampleResultMapper.toResult(saved);
        throw new UnsupportedOperationException("TODO: CreateSampleService.execute");
    }
}
