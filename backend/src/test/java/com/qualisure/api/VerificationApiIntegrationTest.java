package com.qualisure.api;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class VerificationApiIntegrationTest {
    @Autowired
    private MockMvc mockMvc;

    @Test
    void exposesCountryPackData() throws Exception {
        mockMvc.perform(get("/api/countries"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));

        mockMvc.perform(get("/api/countries/BW/credential-evaluators"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].shortName").value("BQA"));
    }

    @Test
    void verifiesIndiaToBotswanaWithoutInventingPositiveResult() throws Exception {
        var body = """
                {
                  "country": "India",
                  "institution": "University of Example",
                  "programme": "Bachelor of Computer Science",
                  "qualificationType": "Bachelor's Degree",
                  "studyMode": "On-campus",
                  "destinationCountry": "Botswana",
                  "purpose": "Employment"
                }
                """;

        mockMvc.perform(post("/api/verifications").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("FORMAL_EVALUATION_REQUIRED"))
                .andExpect(jsonPath("$.evidence", hasSize(10)));
    }

    @Test
    void verifiesIndiaToSouthAfricaWithoutInventingPositiveResult() throws Exception {
        var body = """
                {
                  "country": "India",
                  "institution": "University of Example",
                  "programme": "Bachelor of Computer Science",
                  "qualificationType": "Bachelor's Degree",
                  "studyMode": "On-campus",
                  "destinationCountry": "South Africa",
                  "purpose": "Employment"
                }
                """;

        mockMvc.perform(post("/api/verifications").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("FORMAL_EVALUATION_REQUIRED"))
                .andExpect(jsonPath("$.destinationCountry").value("South Africa"));
    }
}
