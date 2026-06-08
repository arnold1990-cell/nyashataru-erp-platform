package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {}

