package com.nyashataru.erp.controller;

import com.nyashataru.erp.model.CampaignStatus;
import com.nyashataru.erp.model.InvoiceStatus;
import com.nyashataru.erp.model.LeadStatus;
import com.nyashataru.erp.model.TaskStatus;
import com.nyashataru.erp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class DashboardController {
    private final LeadRepository leadRepository;
    private final ClientRepository clientRepository;
    private final CampaignRepository campaignRepository;
    private final InvoiceRepository invoiceRepository;
    private final TaskRepository taskRepository;
    private final BookingRepository bookingRepository;

    @GetMapping("/overview")
    public Map<String, Object> overview() {
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("totalLeads", leadRepository.count());
        payload.put("hotLeads", leadRepository.countByStatus(LeadStatus.HOT));
        payload.put("activeClients", clientRepository.count());
        payload.put("activeCampaigns", campaignRepository.countByStatus(CampaignStatus.ACTIVE));
        payload.put("todaysBookings", bookingRepository.countByPreferredDate(java.time.LocalDate.now()));
        payload.put("pendingBookings", bookingRepository.countByStatus(com.nyashataru.erp.model.BookingStatus.REQUESTED));
        payload.put("newLeadsFromBookings", bookingRepository.countByLeadCreatedTrue());

        BigDecimal monthlyRevenue = invoiceRepository.findAll().stream()
                .map(i -> i.getMonthlyFee() == null ? BigDecimal.ZERO : i.getMonthlyFee())
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        payload.put("monthlyRevenue", monthlyRevenue);

        payload.put("overdueInvoices", invoiceRepository.countByStatus(InvoiceStatus.OVERDUE));

        BigDecimal avgRoi = campaignRepository.findAll().stream()
                .map(c -> c.getRoi() == null ? BigDecimal.ZERO : c.getRoi())
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        long campaignCount = campaignRepository.count();
        payload.put("averageRoi", campaignCount == 0 ? BigDecimal.ZERO : avgRoi.divide(BigDecimal.valueOf(campaignCount), 2, RoundingMode.HALF_UP));

        payload.put("pendingTasks", taskRepository.countByStatus(TaskStatus.TO_DO));
        payload.put("clients", clientRepository.findAll());
        return payload;
    }
}
