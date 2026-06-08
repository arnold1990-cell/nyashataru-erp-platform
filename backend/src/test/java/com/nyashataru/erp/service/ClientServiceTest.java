package com.nyashataru.erp.service;

import com.nyashataru.erp.dto.ClientRequest;
import com.nyashataru.erp.dto.ClientResponse;
import com.nyashataru.erp.model.Client;
import com.nyashataru.erp.repository.ClientRepository;
import com.nyashataru.erp.repository.LeadRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ClientServiceTest {

    @Mock
    private ClientRepository clientRepository;
    @Mock
    private LeadRepository leadRepository;

    @InjectMocks
    private ClientService clientService;

    private ClientRequest request;

    @BeforeEach
    void setUp() {
        request = new ClientRequest();
        request.setName("Acme Client");
        request.setCompanyName("Acme Inc");
        request.setEmail("owner@acme.com");
        request.setStatus("Active");
        request.setIndustry("SaaS");
        request.setNotes("VIP");
    }

    @Test
    void createClient_savesAndReturnsClient() {
        Client saved = Client.builder().id(1L).name("Acme Client").companyName("Acme Inc").email("owner@acme.com").status("Active").industry("SaaS").notes("VIP").build();
        when(clientRepository.save(any(Client.class))).thenReturn(saved);

        ClientResponse response = clientService.createClient(request);

        assertEquals(1L, response.getId());
        assertEquals("Acme Client", response.getName());
        verify(clientRepository).save(any(Client.class));
    }

    @Test
    void updateClient_updatesExistingRecord() {
        Client existing = Client.builder().id(2L).name("Old").companyName("Old Co").email("old@co.com").status("Pending").industry("Retail").build();
        Client updated = Client.builder().id(2L).name("Acme Client").companyName("Acme Inc").email("owner@acme.com").status("Active").industry("SaaS").build();
        when(clientRepository.findById(2L)).thenReturn(Optional.of(existing));
        when(clientRepository.save(any(Client.class))).thenReturn(updated);

        ClientResponse response = clientService.updateClient(2L, request);

        assertEquals(2L, response.getId());
        assertEquals("Acme Inc", response.getCompanyName());
        verify(clientRepository).save(existing);
    }

    @Test
    void deleteClient_deletesWhenFound() {
        when(clientRepository.existsById(3L)).thenReturn(true);

        clientService.deleteClient(3L);

        verify(clientRepository).deleteById(3L);
    }

    @Test
    void getClients_returnsList() {
        when(clientRepository.findAll()).thenReturn(List.of(
                Client.builder().id(1L).name("A").companyName("A Co").email("a@co.com").status("Active").industry("Tech").build()
        ));

        List<ClientResponse> result = clientService.getClients();

        assertEquals(1, result.size());
        assertEquals("A", result.getFirst().getName());
    }
}
