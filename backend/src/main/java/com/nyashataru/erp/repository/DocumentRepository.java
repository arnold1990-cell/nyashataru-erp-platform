package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DocumentRepository extends JpaRepository<Document, Long> {}

