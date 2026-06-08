package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Lead;
import com.nyashataru.erp.model.LeadStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeadRepository extends JpaRepository<Lead, Long> {
    long countByStatus(LeadStatus status);
}
