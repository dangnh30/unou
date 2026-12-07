package com.unou.bootstrap.config;

import com.unou.application.mapper.SampleResultMapper;
import com.unou.application.port.in.CreateSampleUseCase;
import com.unou.application.port.out.SampleRepositoryPort;
import com.unou.application.usecase.CreateSampleService;
import org.mapstruct.factory.Mappers;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Registers use cases as beans. Use cases carry no Spring stereotype, so the
 * application layer stays framework-free; wiring happens only here.
 */
@Configuration
public class UseCaseConfig {

    @Bean
    public SampleResultMapper sampleResultMapper() {
        return Mappers.getMapper(SampleResultMapper.class);
    }

    @Bean
    public CreateSampleUseCase createSampleUseCase(SampleRepositoryPort sampleRepositoryPort,
                                                   SampleResultMapper sampleResultMapper) {
        return new CreateSampleService(sampleRepositoryPort, sampleResultMapper);
    }
}
