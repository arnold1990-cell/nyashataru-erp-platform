package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {}

