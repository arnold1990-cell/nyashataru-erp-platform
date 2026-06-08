package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Client;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Long> {}

