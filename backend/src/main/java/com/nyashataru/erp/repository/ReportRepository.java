package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Report;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReportRepository extends JpaRepository<Report, Long> {
}
