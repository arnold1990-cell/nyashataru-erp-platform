package com.nyashataru.erp.service;

import com.nyashataru.erp.dto.ClientRequest;
import com.nyashataru.erp.dto.ClientResponse;
import com.nyashataru.erp.dto.ConvertLeadRequest;
import com.nyashataru.erp.model.Client;
import com.nyashataru.erp.model.Lead;
import com.nyashataru.erp.repository.ClientRepository;
import com.nyashataru.erp.repository.LeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClientService {
    private final ClientRepository clientRepository;
    private final LeadRepository leadRepository;

    public List<ClientResponse> getClients() {
        return clientRepository.findAll().stream().map(this::toResponse).toList();
    }

    public ClientResponse getClientById(Long id) {
        return toResponse(clientRepository.findById(id).orElseThrow(() -> new ClientNotFoundException(id)));
    }

    public ClientResponse createClient(ClientRequest request) {
        Client client = new Client();
        apply(client, request);
        return toResponse(save(client));
    }

    public ClientResponse updateClient(Long id, ClientRequest request) {
        Client client = clientRepository.findById(id).orElseThrow(() -> new ClientNotFoundException(id));
        apply(client, request);
        return toResponse(save(client));
    }

    public ClientResponse convertLead(ConvertLeadRequest request) {
        Lead lead = leadRepository.findById(request.getLeadId()).orElseThrow();
        Client client = Client.builder()
                .name(lead.getName())
                .companyName(lead.getCompanyName() == null ? lead.getName() + " Business" : lead.getCompanyName())
                .email(lead.getEmail())
                .source(lead.getSource() == null ? null : lead.getSource().name())
                .status("ACTIVE")
                .industry(request.getIndustry())
                .goals(request.getGoals())
                .painPoints(request.getPainPoints())
                .budget(request.getBudget())
                .strategyNotes(request.getStrategyNotes())
                .businessProfile("Converted from lead")
                .notes(lead.getNotes())
                .build();
        return toResponse(save(client));
    }

    public void deleteClient(Long id) {
        if (!clientRepository.existsById(id)) {
            throw new ClientNotFoundException(id);
        }
        clientRepository.deleteById(id);
    }

    private Client save(Client client) {
        try {
            return clientRepository.save(client);
        } catch (DataIntegrityViolationException ex) {
            throw new IllegalArgumentException("Client email already exists");
        }
    }

    private void apply(Client client, ClientRequest request) {
        client.setName(request.getName().trim());
        client.setCompanyName(request.getCompanyName().trim());
        client.setEmail(request.getEmail().trim().toLowerCase());
        client.setStatus(request.getStatus().trim());
        client.setIndustry(request.getIndustry().trim());
        client.setBusinessProfile(request.getBusinessProfile());
        client.setGoals(request.getGoals());
        client.setPainPoints(request.getPainPoints());
        client.setBudget(request.getBudget());
        client.setStrategyNotes(request.getStrategyNotes());
        client.setNotes(request.getNotes());
    }

    private ClientResponse toResponse(Client client) {
        return ClientResponse.builder()
                .id(client.getId())
                .name(client.getName())
                .companyName(client.getCompanyName())
                .email(client.getEmail())
                .status(client.getStatus())
                .industry(client.getIndustry())
                .businessProfile(client.getBusinessProfile())
                .goals(client.getGoals())
                .painPoints(client.getPainPoints())
                .budget(client.getBudget())
                .strategyNotes(client.getStrategyNotes())
                .notes(client.getNotes())
                .source(client.getSource())
                .avatarUrl(client.getAvatarUrl())
                .build();
    }
}
