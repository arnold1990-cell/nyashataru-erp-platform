package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.CommunicationLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunicationLogRepository extends JpaRepository<CommunicationLog, Long> {
}
