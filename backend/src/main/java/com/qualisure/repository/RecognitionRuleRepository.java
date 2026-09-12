package com.qualisure.repository;

import com.qualisure.domain.RecognitionRule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RecognitionRuleRepository extends JpaRepository<RecognitionRule, Long> {
    List<RecognitionRule> findByCountryIso2CodeIgnoreCaseOrderByRuleType(String code);
}
