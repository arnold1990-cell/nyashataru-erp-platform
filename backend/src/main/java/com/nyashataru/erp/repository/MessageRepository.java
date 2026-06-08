package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<Message, Long> {}

