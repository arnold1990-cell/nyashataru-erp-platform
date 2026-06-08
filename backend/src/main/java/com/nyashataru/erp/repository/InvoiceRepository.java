package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Invoice;
import com.nyashataru.erp.model.InvoiceStatus;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    long countByStatus(InvoiceStatus status);

    @Modifying
    @Transactional
    @Query(value = "update invoice set status = 'UNPAID' where status = 'PENDING'", nativeQuery = true)
    int migratePendingToUnpaid();
}
