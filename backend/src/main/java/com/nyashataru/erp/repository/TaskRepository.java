package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    long countByStatus(com.nyashataru.erp.model.TaskStatus status);
    List<Task> findByBookingId(Long bookingId);
    List<Task> findByClientId(Long clientId);
    List<Task> findByCampaignId(Long campaignId);
}
