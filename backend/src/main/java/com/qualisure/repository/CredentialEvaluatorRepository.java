package com.qualisure.repository;

import com.qualisure.domain.CredentialEvaluator;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CredentialEvaluatorRepository extends JpaRepository<CredentialEvaluator, Long> {
    List<CredentialEvaluator> findByCountryIso2CodeIgnoreCaseOrderByName(String code);
}
