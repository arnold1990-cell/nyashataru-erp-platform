package com.nyashataru.erp.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ClientRequest {
    @NotBlank(message = "Client name is required")
    @Size(max = 255)
    private String name;

    @NotBlank(message = "Company is required")
    @Size(max = 255)
    private String companyName;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    @Size(max = 255)
    private String email;

    @NotBlank(message = "Status is required")
    @Size(max = 100)
    private String status;

    @NotBlank(message = "Industry is required")
    @Size(max = 255)
    private String industry;

    @Size(max = 2000)
    private String businessProfile;

    @Size(max = 2000)
    private String goals;

    @Size(max = 2000)
    private String painPoints;

    @Size(max = 255)
    private String budget;

    @Size(max = 2000)
    private String strategyNotes;

    @Size(max = 1000)
    private String notes;
}
