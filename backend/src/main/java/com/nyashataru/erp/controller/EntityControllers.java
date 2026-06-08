package com.nyashataru.erp.controller;

import com.nyashataru.erp.model.*;
import com.nyashataru.erp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class UserController extends AbstractCrudController<User> {
    private final UserRepository repo;
    @Override protected JpaRepository<User, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class ProjectController extends AbstractCrudController<Project> {
    private final ProjectRepository repo;
    @Override protected JpaRepository<Project, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class PostController extends AbstractCrudController<SocialMediaPost> {
    private final SocialMediaPostRepository repo;
    @Override protected JpaRepository<SocialMediaPost, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class PaymentController extends AbstractCrudController<Payment> {
    private final PaymentRepository repo;
    @Override protected JpaRepository<Payment, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class DocumentController extends AbstractCrudController<Document> {
    private final DocumentRepository repo;
    @Override protected JpaRepository<Document, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class MessageController extends AbstractCrudController<Message> {
    private final MessageRepository repo;
    @Override protected JpaRepository<Message, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/admin/testimonials")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class TestimonialController extends AbstractCrudController<Testimonial> {
    private final TestimonialRepository repo;
    @Override protected JpaRepository<Testimonial, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
class NotificationController extends AbstractCrudController<Notification> {
    private final NotificationRepository repo;
    @Override protected JpaRepository<Notification, Long> repository() { return repo; }
}

@RestController
@RequestMapping("/api/ai-assistant")
@PreAuthorize("hasAnyRole('ADMIN','USER')")
class AiAssistantController {
    @PostMapping
    public Map<String, String> generate(@RequestBody Map<String, String> payload) {
        String prompt = payload.getOrDefault("prompt", "");
        return Map.of(
                "response",
                "Suggested campaign idea: launch a short-form video sequence with value hooks, CTA in every third post, and hashtag clusters for your niche. Prompt received: " + prompt
        );
    }
}
