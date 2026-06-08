package com.nyashataru.erp.config;

import com.nyashataru.erp.model.*;
import com.nyashataru.erp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Configuration
@RequiredArgsConstructor
public class DataSeeder {
    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner seed(RoleRepository roleRepo, UserRepository userRepo, ClientRepository clientRepo,
                           ProjectRepository projectRepo, CampaignRepository campaignRepo,
                           SocialMediaPostRepository postRepo, InvoiceRepository invoiceRepo,
                           AnalyticsReportRepository reportRepo, LeadRepository leadRepository,
                           TaskRepository taskRepository, ReportRepository growthReportRepository) {
        return args -> {
            Role adminRole = roleRepo.findByName(RoleName.ADMIN).orElseGet(() -> roleRepo.save(Role.builder().name(RoleName.ADMIN).build()));
            Role userRole = roleRepo.findByName(RoleName.USER).orElseGet(() -> roleRepo.save(Role.builder().name(RoleName.USER).build()));

            if (!userRepo.existsByEmail("admin@nyashataru.com")) {
                userRepo.save(User.builder()
                        .fullName("NyashaTaru Admin")
                        .email("admin@nyashataru.com")
                        .password(passwordEncoder.encode("Admin@123"))
                        .roles(Set.of(adminRole, userRole))
                        .avatarUrl("https://i.pravatar.cc/150?img=11")
                        .build());
            }

            if (!userRepo.existsByEmail("client@nyashataru.com")) {
                userRepo.save(User.builder()
                        .fullName("Sample Client")
                        .email("client@nyashataru.com")
                        .password(passwordEncoder.encode("Client@123"))
                        .roles(Set.of(userRole))
                        .avatarUrl("https://i.pravatar.cc/150?img=32")
                        .build());
            }

            if (clientRepo.count() == 0) {
                List<Client> clients = clientRepo.saveAll(List.of(
                        Client.builder().name("Liam Zhou").companyName("Zenora Fitness").email("liam@zenora.com").source("Referral").industry("Fitness").status("Active").avatarUrl("https://i.pravatar.cc/100?img=1").build(),
                        Client.builder().name("Amara Ncube").companyName("LuxeWeave").email("amara@luxeweave.com").source("Instagram").industry("Fashion").status("Active").avatarUrl("https://i.pravatar.cc/100?img=2").build(),
                        Client.builder().name("Mpho Dube").companyName("Bolt Energy").email("mpho@boltenergy.com").source("LinkedIn").industry("Energy").status("Pending").avatarUrl("https://i.pravatar.cc/100?img=3").build(),
                        Client.builder().name("Ella Mensah").companyName("BloomSkin").email("ella@bloomskin.com").source("Website").industry("Beauty").status("Active").avatarUrl("https://i.pravatar.cc/100?img=4").build(),
                        Client.builder().name("Tinashe Moyo").companyName("Nova Estates").email("tinashe@novaestates.com").source("Ads").industry("Real Estate").status("Active").avatarUrl("https://i.pravatar.cc/100?img=5").build()
                ));

                Project p1 = projectRepo.save(Project.builder().name("Zenora Growth Plan").description("Omnichannel campaign").client(clients.get(0)).build());
                Project p2 = projectRepo.save(Project.builder().name("LuxeWeave Rebrand").description("Rebrand + launch").client(clients.get(1)).build());
                Project p3 = projectRepo.save(Project.builder().name("BloomSkin Awareness").description("Awareness sprint").client(clients.get(3)).build());
                Project p4 = projectRepo.save(Project.builder().name("Nova Lead Funnel").description("Lead generation").client(clients.get(4)).build());

                List<Campaign> campaigns = campaignRepo.saveAll(List.of(
                        Campaign.builder().name("Q2 Performance Campaign").status(CampaignStatus.ACTIVE).project(p1).build(),
                        Campaign.builder().name("Creator Collab Week").status(CampaignStatus.ACTIVE).project(p2).build(),
                        Campaign.builder().name("Product Education Burst").status(CampaignStatus.ACTIVE).project(p3).build(),
                        Campaign.builder().name("Conversion Funnel Sprint").status(CampaignStatus.ACTIVE).project(p4).build()
                ));

                postRepo.saveAll(List.of(
                        SocialMediaPost.builder().content("5 day transformation reel").scheduledAt(LocalDateTime.now().plusDays(1)).status(PostStatus.SCHEDULED).campaign(campaigns.get(0)).build(),
                        SocialMediaPost.builder().content("Behind the scenes carousel").scheduledAt(LocalDateTime.now().plusDays(2)).status(PostStatus.SCHEDULED).campaign(campaigns.get(1)).build(),
                        SocialMediaPost.builder().content("Customer testimonial cut").scheduledAt(LocalDateTime.now().plusDays(3)).status(PostStatus.SCHEDULED).campaign(campaigns.get(2)).build(),
                        SocialMediaPost.builder().content("FAQ short clip").scheduledAt(LocalDateTime.now().plusDays(4)).status(PostStatus.SCHEDULED).campaign(campaigns.get(3)).build(),
                        SocialMediaPost.builder().content("Weekly CTA post").scheduledAt(LocalDateTime.now().plusDays(5)).status(PostStatus.SCHEDULED).campaign(campaigns.get(0)).build(),
                        SocialMediaPost.builder().content("Trend adaptation meme").scheduledAt(LocalDateTime.now().plusDays(6)).status(PostStatus.SCHEDULED).campaign(campaigns.get(1)).build()
                ));

                invoiceRepo.saveAll(List.of(
                        Invoice.builder().invoiceNumber("INV-2026-001").amount(BigDecimal.valueOf(1500)).monthlyFee(BigDecimal.valueOf(1500)).packageType(PackageType.GROWTH).dueDate(LocalDate.now().plusDays(7)).status(InvoiceStatus.UNPAID).client(clients.get(0)).build(),
                        Invoice.builder().invoiceNumber("INV-2026-002").amount(BigDecimal.valueOf(2200)).monthlyFee(BigDecimal.valueOf(2200)).packageType(PackageType.PREMIUM).dueDate(LocalDate.now().plusDays(9)).status(InvoiceStatus.UNPAID).client(clients.get(1)).build(),
                        Invoice.builder().invoiceNumber("INV-2026-003").amount(BigDecimal.valueOf(1800)).monthlyFee(BigDecimal.valueOf(1800)).packageType(PackageType.STARTER).dueDate(LocalDate.now().plusDays(11)).status(InvoiceStatus.PAID).client(clients.get(2)).build(),
                        Invoice.builder().invoiceNumber("INV-2026-004").amount(BigDecimal.valueOf(2400)).monthlyFee(BigDecimal.valueOf(2400)).packageType(PackageType.GROWTH).dueDate(LocalDate.now().plusDays(13)).status(InvoiceStatus.UNPAID).client(clients.get(3)).build(),
                        Invoice.builder().invoiceNumber("INV-2026-005").amount(BigDecimal.valueOf(3200)).monthlyFee(BigDecimal.valueOf(3200)).packageType(PackageType.PREMIUM).dueDate(LocalDate.now().plusDays(15)).status(InvoiceStatus.OVERDUE).client(clients.get(4)).build()
                ));

                reportRepo.saveAll(List.of(
                        AnalyticsReport.builder().campaign(campaigns.get(0)).reportDate(LocalDate.now()).impressions(150000).reach(82000).clicks(4200).engagementRate(7.8).build(),
                        AnalyticsReport.builder().campaign(campaigns.get(1)).reportDate(LocalDate.now()).impressions(98000).reach(56000).clicks(2800).engagementRate(6.9).build()
                ));
            }

            if (leadRepository.count() == 0) {
                leadRepository.saveAll(List.of(
                        Lead.builder().name("Ruth K").companyName("Aurora Wellness").email("ruth@aurora.com").phone("+26771000001").status(LeadStatus.HOT).source(LeadSource.WHATSAPP).followUpDate(LocalDate.now().plusDays(1)).appointmentDate(LocalDate.now().plusDays(2)).notes("Requested paid ads strategy call").build(),
                        Lead.builder().name("Brian T").companyName("Peak Auto").email("brian@peakauto.com").phone("+26771000002").status(LeadStatus.WARM).source(LeadSource.LINKEDIN).followUpDate(LocalDate.now().plusDays(3)).appointmentDate(LocalDate.now().plusDays(5)).notes("Interested in LinkedIn + Email funnel").build(),
                        Lead.builder().name("Sharon M").companyName("Nala Foods").email("sharon@nalafoods.com").phone("+26771000003").status(LeadStatus.COLD).source(LeadSource.FACEBOOK).followUpDate(LocalDate.now().plusDays(7)).notes("Needs follow-up next week").build()
                ));
            }

            if (taskRepository.count() == 0 && clientRepo.count() > 0 && campaignRepo.count() > 0) {
                List<Client> clients = clientRepo.findAll();
                List<Campaign> campaigns = campaignRepo.findAll();
                taskRepository.saveAll(List.of(
                        Task.builder().title("Launch ad creative set").description("Prepare and publish 3 ad variants for testing").status(TaskStatus.TO_DO).priority(TaskPriority.HIGH).dueDate(LocalDate.now().plusDays(2)).assigneeName("Nyasha").client(clients.get(0)).campaign(campaigns.get(0)).build(),
                        Task.builder().title("Weekly performance review").description("Review CPL and ROAS trends").status(TaskStatus.IN_PROGRESS).priority(TaskPriority.MEDIUM).dueDate(LocalDate.now().plusDays(4)).assigneeName("Tariro").client(clients.get(1)).campaign(campaigns.get(1)).build()
                ));
            }

            if (growthReportRepository.count() == 0 && clientRepo.count() > 0) {
                List<Client> clients = clientRepo.findAll();
                List<Campaign> campaigns = campaignRepo.findAll();
                growthReportRepository.saveAll(List.of(
                        Report.builder().client(clients.get(0)).campaign(campaigns.get(0)).monthLabel("May 2026").campaignSummary("Scaled high-intent lead campaign and improved conversion flow.").leadsGrowth(37).conversionCount(14).roi(BigDecimal.valueOf(128.50)).beforeAfter("Before: inconsistent weekly leads. After: stable qualified pipeline with clear CAC.").build(),
                        Report.builder().client(clients.get(1)).campaign(campaigns.get(1)).monthLabel("May 2026").campaignSummary("Improved organic + paid coordination for consistent demand generation.").leadsGrowth(24).conversionCount(9).roi(BigDecimal.valueOf(84.20)).beforeAfter("Before: irregular campaign output. After: repeatable monthly growth cadence.").build()
                ));
            }
        };
    }
}
