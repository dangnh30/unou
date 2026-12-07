package com.unou.presentation.rest.controller;

import com.unou.application.dto.result.SampleResult;
import com.unou.application.port.in.CreateSampleUseCase;
import com.unou.presentation.rest.mapper.SampleRestMapper;
import com.unou.presentation.rest.request.CreateSampleRequest;
import com.unou.presentation.rest.response.SampleResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

/**
 * Only talks to inbound ports (use case interfaces), never to repositories.
 */
@RestController
@RequestMapping("/api/v1/samples")
@RequiredArgsConstructor
public class SampleController {

    private final CreateSampleUseCase createSampleUseCase;
    private final SampleRestMapper sampleRestMapper;

    @PostMapping
    public ResponseEntity<SampleResponse> create(@Valid @RequestBody CreateSampleRequest request) {
        SampleResult result = createSampleUseCase.execute(sampleRestMapper.toCommand(request));
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(result.id())
                .toUri();
        return ResponseEntity.created(location).body(sampleRestMapper.toResponse(result));
    }
}
