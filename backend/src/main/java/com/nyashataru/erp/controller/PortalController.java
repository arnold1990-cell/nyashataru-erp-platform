package com.nyashataru.erp.controller;

import com.nyashataru.erp.model.*;
import com.nyashataru.erp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/portal")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN','USER')")
public class PortalController {
    private final CampaignRepository campaignRepository;
    private final SocialMediaPostRepository postRepository;
    private final InvoiceRepository invoiceRepository;
    private final DocumentRepository documentRepository;
    private final MessageRepository messageRepository;
    private final AnalyticsReportRepository reportRepository;
    private final NotificationRepository notificationRepository;

    @GetMapping("/campaigns")
    public List<Campaign> campaigns() { return campaignRepository.findAll(); }

    @GetMapping("/calendar")
    public List<SocialMediaPost> calendar() { return postRepository.findAll(); }

    @GetMapping("/invoices")
    public List<Invoice> invoices() { return invoiceRepository.findAll(); }

    @GetMapping("/documents")
    public List<Document> documents() { return documentRepository.findAll(); }

    @GetMapping("/messages")
    public List<Message> messages() { return messageRepository.findAll(); }

    @GetMapping("/reports")
    public List<AnalyticsReport> reports() { return reportRepository.findAll(); }

    @GetMapping("/notifications")
    public List<Notification> notifications() { return notificationRepository.findAll(); }

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        return Map.of(
                "campaigns", campaignRepository.count(),
                "scheduledPosts", postRepository.count(),
                "invoices", invoiceRepository.count(),
                "documents", documentRepository.count(),
                "notifications", notificationRepository.count()
        );
    }
}
