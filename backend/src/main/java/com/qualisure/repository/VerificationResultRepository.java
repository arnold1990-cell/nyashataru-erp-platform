package com.qualisure.repository;

import com.qualisure.domain.VerificationResult;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface VerificationResultRepository extends JpaRepository<VerificationResult, Long> {
    @EntityGraph(attributePaths = {"request", "evidence", "evidence.authority", "evidence.officialSource"})
    Optional<VerificationResult> findWithEvidenceById(Long id);
}
