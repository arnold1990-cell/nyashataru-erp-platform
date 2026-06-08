package com.nyashataru.erp.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.nyashataru.erp.dto.ClientRequest;
import com.nyashataru.erp.dto.ClientResponse;
import com.nyashataru.erp.service.ClientService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class ClientControllerTest {
    private final ObjectMapper mapper = new ObjectMapper();
    private MockMvc mockMvc;
    private ClientService clientService;

    @BeforeEach
    void setUp() {
        clientService = mock(ClientService.class);
        mockMvc = MockMvcBuilders
                .standaloneSetup(new ClientController(clientService))
                .setControllerAdvice(new ApiExceptionHandler())
                .build();
    }

    @Test
    void getClients_returnsOk() throws Exception {
        when(clientService.getClients()).thenReturn(List.of(
                ClientResponse.builder().id(1L).name("Test").companyName("Company").email("test@co.com").status("Active").industry("Tech").build()
        ));

        mockMvc.perform(get("/api/clients"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Test"));
    }

    @Test
    void createClient_returnsCreated() throws Exception {
        ClientRequest request = buildRequest();
        when(clientService.createClient(any(ClientRequest.class))).thenReturn(
                ClientResponse.builder().id(10L).name("New Client").companyName("New Co").email("new@co.com").status("Active").industry("Tech").build()
        );

        mockMvc.perform(post("/api/clients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(10L));
    }

    @Test
    void updateClient_returnsOk() throws Exception {
        ClientRequest request = buildRequest();
        when(clientService.updateClient(eq(1L), any(ClientRequest.class))).thenReturn(
                ClientResponse.builder().id(1L).name("Updated").companyName("Company").email("update@co.com").status("Active").industry("Tech").build()
        );

        mockMvc.perform(put("/api/clients/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Updated"));
    }

    @Test
    void deleteClient_returnsNoContent() throws Exception {
        doNothing().when(clientService).deleteClient(1L);

        mockMvc.perform(delete("/api/clients/1"))
                .andExpect(status().isNoContent());
    }

    private ClientRequest buildRequest() {
        ClientRequest request = new ClientRequest();
        request.setName("New Client");
        request.setCompanyName("New Co");
        request.setEmail("new@co.com");
        request.setStatus("Active");
        request.setIndustry("Tech");
        request.setNotes("Test");
        return request;
    }
}
