package com.nyashataru.erp.service;

import com.nyashataru.erp.dto.BookingConvertRequest;
import com.nyashataru.erp.model.*;
import com.nyashataru.erp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {
    private final BookingRepository bookingRepository;
    private final LeadRepository leadRepository;
    private final ClientRepository clientRepository;
    private final TaskRepository taskRepository;
    private final CommunicationLogRepository communicationLogRepository;

    public Booking createPublicBooking(Booking booking) {
        if (booking.getStatus() == null) booking.setStatus(BookingStatus.REQUESTED);
        booking.setLeadCreated(Boolean.FALSE);
        booking.setClientDraftCreated(Boolean.FALSE);
        return bookingRepository.save(booking);
    }

    public List<Booking> all() { return bookingRepository.findAll(); }

    public Booking byId(Long id) { return bookingRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Booking not found")); }

    public Booking updateStatus(Long id, BookingStatus status) {
        Booking booking = byId(id);
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    public Booking confirm(Long id, boolean createClientDraft) {
        Booking booking = byId(id);
        booking.setStatus(BookingStatus.CONFIRMED);

        Task consultationTask = Task.builder()
                .title("Consultation: " + booking.getBusinessName())
                .description("Run discovery consultation from confirmed booking")
                .status(TaskStatus.TO_DO)
                .priority(TaskPriority.HIGH)
                .dueDate(booking.getPreferredDate())
                .booking(booking)
                .assigneeName("Consulting Team")
                .build();
        taskRepository.save(consultationTask);

        CommunicationLog log = CommunicationLog.builder()
                .booking(booking)
                .channel("BOOKING")
                .message("Booking confirmed for " + booking.getPreferredDate() + " " + booking.getPreferredTime())
                .loggedAt(LocalDateTime.now())
                .build();
        communicationLogRepository.save(log);

        if (Boolean.TRUE.equals(createClientDraft) && (booking.getClientDraftCreated() == null || !booking.getClientDraftCreated())) {
            clientRepository.save(Client.builder()
                    .name(booking.getFullName())
                    .companyName(booking.getBusinessName() == null ? booking.getFullName() : booking.getBusinessName())
                    .email(booking.getEmail())
                    .status("DRAFT")
                    .industry(booking.getIndustry())
                    .budget(booking.getEstimatedBudget())
                    .goals(booking.getBusinessGoals())
                    .painPoints(booking.getMarketingChallenge())
                    .source("BOOKING")
                    .booking(booking)
                    .notes(booking.getNotes())
                    .build());
            booking.setClientDraftCreated(Boolean.TRUE);
        }

        return bookingRepository.save(booking);
    }

    public Booking cancel(Long id) {
        return updateStatus(id, BookingStatus.CANCELLED);
    }

    public Lead convertToLead(Long bookingId, LeadSource source) {
        Booking booking = byId(bookingId);
        Lead lead = Lead.builder()
                .name(booking.getFullName())
                .companyName(booking.getBusinessName())
                .email(booking.getEmail())
                .phone(booking.getPhone())
                .status(LeadStatus.HOT)
                .source(source == null ? LeadSource.OTHER : source)
                .appointmentDate(booking.getPreferredDate())
                .notes(booking.getMarketingChallenge())
                .booking(booking)
                .build();
        Lead saved = leadRepository.save(lead);
        booking.setLeadCreated(Boolean.TRUE);
        bookingRepository.save(booking);
        return saved;
    }

    public Client convertToClient(Long bookingId, LeadSource source) {
        Booking booking = byId(bookingId);
        if (!Boolean.TRUE.equals(booking.getLeadCreated())) {
            convertToLead(bookingId, source);
        }
        Client client = Client.builder()
                .name(booking.getFullName())
                .companyName(booking.getBusinessName() == null ? booking.getFullName() : booking.getBusinessName())
                .email(booking.getEmail())
                .status("ACTIVE")
                .industry(booking.getIndustry())
                .goals(booking.getBusinessGoals())
                .painPoints(booking.getMarketingChallenge())
                .budget(booking.getEstimatedBudget())
                .source("BOOKING")
                .booking(booking)
                .notes(booking.getNotes())
                .build();
        return clientRepository.save(client);
    }
}
