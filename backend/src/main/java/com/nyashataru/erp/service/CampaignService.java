package com.nyashataru.erp.service;

import com.nyashataru.erp.model.Campaign;
import com.nyashataru.erp.repository.CampaignRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CampaignService {
    private final CampaignRepository campaignRepository;

    public List<Campaign> findAll() { return campaignRepository.findAll(); }

    public Campaign create(Campaign campaign) {
        applyRoi(campaign);
        return campaignRepository.save(campaign);
    }

    public Campaign update(Long id, Campaign campaign) {
        campaign.setId(id);
        applyRoi(campaign);
        return campaignRepository.save(campaign);
    }

    public void delete(Long id) { campaignRepository.deleteById(id); }

    private void applyRoi(Campaign campaign) {
        if (campaign.getRevenue() == null || campaign.getBudget() == null || BigDecimal.ZERO.compareTo(campaign.getBudget()) == 0) {
            campaign.setRoi(BigDecimal.ZERO);
            return;
        }
        BigDecimal roi = campaign.getRevenue().subtract(campaign.getBudget())
                .divide(campaign.getBudget(), 4, RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100));
        campaign.setRoi(roi.setScale(2, RoundingMode.HALF_UP));
    }
}
