package com.qualisure.api;

import com.qualisure.api.Dto.VerificationCreateRequest;
import com.qualisure.api.Dto.VerificationResultDto;
import com.qualisure.repository.VerificationResultRepository;
import com.qualisure.verification.VerificationEngine;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/verifications")
public class VerificationController {
    private final VerificationEngine engine;
    private final VerificationResultRepository results;

    public VerificationController(VerificationEngine engine, VerificationResultRepository results) {
        this.engine = engine;
        this.results = results;
    }

    @PostMapping
    public VerificationResultDto create(@Valid @RequestBody VerificationCreateRequest request) {
        return VerificationResultDto.from(engine.verify(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<VerificationResultDto> get(@PathVariable Long id) {
        return results.findWithEvidenceById(id)
                .map(VerificationResultDto::from)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
