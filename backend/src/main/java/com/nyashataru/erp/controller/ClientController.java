package com.nyashataru.erp.controller;

import com.nyashataru.erp.dto.ClientRequest;
import com.nyashataru.erp.dto.ClientResponse;
import com.nyashataru.erp.dto.ConvertLeadRequest;
import com.nyashataru.erp.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class ClientController {
    private final ClientService clientService;

    @GetMapping
    public List<ClientResponse> all() {
        return clientService.getClients();
    }

    @GetMapping("/{id}")
    public ClientResponse one(@PathVariable Long id) {
        return clientService.getClientById(id);
    }

    @PostMapping
    public ResponseEntity<ClientResponse> create(@Valid @RequestBody ClientRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(clientService.createClient(request));
    }

    @PutMapping("/{id}")
    public ClientResponse update(@PathVariable Long id, @Valid @RequestBody ClientRequest request) {
        return clientService.updateClient(id, request);
    }

    @PostMapping("/convert-lead")
    public ResponseEntity<ClientResponse> convertLead(@RequestBody ConvertLeadRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(clientService.convertLead(request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        clientService.deleteClient(id);
    }
}
