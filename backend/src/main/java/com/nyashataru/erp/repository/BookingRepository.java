package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Booking;
import com.nyashataru.erp.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    long countByStatus(BookingStatus status);
    long countByPreferredDate(LocalDate preferredDate);
    long countByLeadCreatedTrue();
}
