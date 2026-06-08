package com.nyashataru.erp.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ClientResponse {
    private Long id;
    private String name;
    private String companyName;
    private String email;
    private String status;
    private String industry;
    private String businessProfile;
    private String goals;
    private String painPoints;
    private String budget;
    private String strategyNotes;
    private String notes;
    private String source;
    private String avatarUrl;
}
