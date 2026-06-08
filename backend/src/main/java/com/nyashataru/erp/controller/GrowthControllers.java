package com.nyashataru.erp.controller;

import com.nyashataru.erp.model.*;
import com.nyashataru.erp.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class LeadController {
    private final LeadService leadService;

    @GetMapping
    public List<Lead> all() { return leadService.findAll(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Lead create(@RequestBody Lead lead) { return leadService.create(lead); }

    @PutMapping("/{id}")
    public Lead update(@PathVariable Long id, @RequestBody Lead lead) { return leadService.update(id, lead); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { leadService.delete(id); }
}

@RestController
@RequestMapping("/api/campaigns")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class GrowthCampaignController {
    private final CampaignService campaignService;

    @GetMapping
    public List<Campaign> all() { return campaignService.findAll(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Campaign create(@RequestBody Campaign campaign) { return campaignService.create(campaign); }

    @PutMapping("/{id}")
    public Campaign update(@PathVariable Long id, @RequestBody Campaign campaign) { return campaignService.update(id, campaign); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { campaignService.delete(id); }
}

@RestController
@RequestMapping("/api/invoices")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class GrowthInvoiceController {
    private final InvoiceService invoiceService;

    @GetMapping
    public List<Invoice> all() { return invoiceService.findAll(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Invoice create(@RequestBody Invoice invoice) { return invoiceService.create(invoice); }

    @PutMapping("/{id}")
    public Invoice update(@PathVariable Long id, @RequestBody Invoice invoice) { return invoiceService.update(id, invoice); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { invoiceService.delete(id); }
}

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class GrowthTaskController {
    private final TaskManagementService taskService;

    @GetMapping
    public List<Task> all(@RequestParam(required = false) Long bookingId,
                          @RequestParam(required = false) Long clientId,
                          @RequestParam(required = false) Long campaignId) {
        return taskService.findAll(bookingId, clientId, campaignId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Task create(@RequestBody Task task) { return taskService.create(task); }

    @PutMapping("/{id}")
    public Task update(@PathVariable Long id, @RequestBody Task task) { return taskService.update(id, task); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { taskService.delete(id); }
}

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class GrowthReportController {
    private final ReportService reportService;

    @GetMapping
    public List<Report> all() { return reportService.findAll(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Report create(@RequestBody Report report) { return reportService.create(report); }

    @PutMapping("/{id}")
    public Report update(@PathVariable Long id, @RequestBody Report report) { return reportService.update(id, report); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { reportService.delete(id); }
}

@RestController
@RequestMapping("/api/communication-logs")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class CommunicationLogController {
    private final CommunicationLogService communicationLogService;

    @GetMapping
    public List<CommunicationLog> all() { return communicationLogService.findAll(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CommunicationLog create(@RequestBody CommunicationLog log) {
        if (log.getLoggedAt() == null) {
            log.setLoggedAt(LocalDateTime.now());
        }
        return communicationLogService.create(log);
    }

    @PutMapping("/{id}")
    public CommunicationLog update(@PathVariable Long id, @RequestBody CommunicationLog log) { return communicationLogService.update(id, log); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { communicationLogService.delete(id); }
}
