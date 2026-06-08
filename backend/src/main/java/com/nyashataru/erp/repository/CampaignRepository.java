package com.nyashataru.erp.repository;

import com.nyashataru.erp.model.Campaign;
import com.nyashataru.erp.model.CampaignStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CampaignRepository extends JpaRepository<Campaign, Long> {
    long countByStatus(CampaignStatus status);
}
