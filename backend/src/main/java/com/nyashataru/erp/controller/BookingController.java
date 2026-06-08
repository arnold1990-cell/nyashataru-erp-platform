package com.nyashataru.erp.controller;

import com.nyashataru.erp.dto.BookingConvertRequest;
import com.nyashataru.erp.dto.BookingStatusUpdateRequest;
import com.nyashataru.erp.model.*;
import com.nyashataru.erp.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public/bookings")
@RequiredArgsConstructor
class PublicBookingController {
    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<Booking> create(@RequestBody Booking booking) {
        return ResponseEntity.status(HttpStatus.CREATED).body(bookingService.createPublicBooking(booking));
    }
}

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class BookingController {
    private final BookingService bookingService;

    @GetMapping
    public List<Booking> all() { return bookingService.all(); }

    @GetMapping("/{id}")
    public Booking byId(@PathVariable Long id) { return bookingService.byId(id); }

    @PutMapping("/{id}/status")
    public Booking updateStatus(@PathVariable Long id, @RequestBody BookingStatusUpdateRequest request) {
        BookingStatus status = BookingStatus.valueOf(request.getStatus().toUpperCase());
        return bookingService.updateStatus(id, status);
    }

    @PostMapping("/{id}/confirm")
    public Booking confirm(@PathVariable Long id, @RequestBody(required = false) Map<String, Object> payload) {
        boolean createDraft = payload != null && Boolean.TRUE.equals(payload.get("createClientDraft"));
        return bookingService.confirm(id, createDraft);
    }

    @PostMapping("/{id}/cancel")
    public Booking cancel(@PathVariable Long id) { return bookingService.cancel(id); }

    @PostMapping("/{id}/convert")
    public ResponseEntity<?> convert(@PathVariable Long id, @RequestBody BookingConvertRequest request) {
        LeadSource source = null;
        if (request.getLeadSource() != null && !request.getLeadSource().isBlank()) {
            source = LeadSource.valueOf(request.getLeadSource().toUpperCase());
        }
        if (request.isCreateClient()) {
            return ResponseEntity.ok(bookingService.convertToClient(id, source));
        }
        return ResponseEntity.ok(bookingService.convertToLead(id, source));
    }
}
