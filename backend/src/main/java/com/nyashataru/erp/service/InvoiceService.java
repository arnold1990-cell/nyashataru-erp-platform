package com.nyashataru.erp.service;

import com.nyashataru.erp.model.Invoice;
import com.nyashataru.erp.model.InvoiceStatus;
import com.nyashataru.erp.repository.InvoiceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class InvoiceService {
    private final InvoiceRepository invoiceRepository;

    public List<Invoice> findAll() {
        try {
            return invoiceRepository.findAll();
        } catch (RuntimeException ex) {
            log.error("Failed loading invoices. Trying legacy status migration.", ex);
            invoiceRepository.migratePendingToUnpaid();
            return invoiceRepository.findAll();
        }
    }

    public Invoice create(Invoice invoice) {
        validate(invoice);
        return invoiceRepository.save(invoice);
    }

    public Invoice update(Long id, Invoice invoice) {
        validate(invoice);
        invoice.setId(id);
        return invoiceRepository.save(invoice);
    }

    public void delete(Long id) { invoiceRepository.deleteById(id); }

    private void validate(Invoice invoice) {
        if (invoice == null) {
            throw new IllegalArgumentException("Invoice payload is required");
        }
        if (invoice.getStatus() == InvoiceStatus.PENDING) {
            invoice.setStatus(InvoiceStatus.UNPAID);
        }
        if (invoice.getStatus() == null) {
            invoice.setStatus(InvoiceStatus.UNPAID);
        }
    }
}
