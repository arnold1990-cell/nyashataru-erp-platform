package com.nyashataru.erp.controller;

import com.nyashataru.erp.model.Testimonial;
import com.nyashataru.erp.repository.TestimonialRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class PublicController {
    private final TestimonialRepository testimonialRepository;

    @GetMapping({"/testimonials", "/public/testimonials"})
    public List<Testimonial> testimonials() {
        return testimonialRepository.findAll();
    }

    @PostMapping("/testimonials")
    public ResponseEntity<?> createTestimonial(@RequestBody Map<String, Object> request) {
        String clientName = String.valueOf(request.getOrDefault("clientName", "")).trim();
        String company = String.valueOf(request.getOrDefault("company", "")).trim();
        String quote = String.valueOf(request.getOrDefault("quote", "")).trim();
        int rating;
        try {
            rating = Integer.parseInt(String.valueOf(request.getOrDefault("rating", "0")));
        } catch (NumberFormatException ex) {
            rating = 0;
        }

        if (clientName.isEmpty() || company.isEmpty() || quote.isEmpty() || rating < 1 || rating > 5) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", "Validation failed. clientName, company, quote, and rating (1-5) are required."
            ));
        }

        Testimonial saved = testimonialRepository.save(
                Testimonial.builder()
                        .clientName(clientName)
                        .company(company)
                        .quote(quote)
                        .rating(rating)
                        .build()
        );
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/portfolio")
    public List<Map<String, String>> portfolio() {
        return List.of(
                Map.of("title", "Fashion Launch", "tag", "Instagram Growth + Reels", "metric", "+210% Reach"),
                Map.of("title", "Food Brand Push", "tag", "Paid Ads + Stories", "metric", "4.8x ROAS"),
                Map.of("title", "Wellness Campaign", "tag", "Branding + Content", "metric", "+92% Engagement")
        );
    }

    @PostMapping({"/contact", "/public/contact"})
    public ResponseEntity<?> contact(@RequestBody Map<String, String> request) {
        return ResponseEntity.ok(Map.of(
                "message", "Contact request received.",
                "at", LocalDateTime.now().toString(),
                "name", request.getOrDefault("name", "")
        ));
    }

    @PostMapping({"/booking", "/public/booking"})
    public ResponseEntity<?> booking(@RequestBody Map<String, String> request) {
        return ResponseEntity.ok(Map.of(
                "message", "Consultation booking received.",
                "at", LocalDateTime.now().toString(),
                "email", request.getOrDefault("email", "")
        ));
    }
}
