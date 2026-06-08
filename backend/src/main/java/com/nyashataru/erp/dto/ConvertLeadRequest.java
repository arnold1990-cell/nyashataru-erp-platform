package com.nyashataru.erp.dto;

import lombok.Data;

@Data
public class ConvertLeadRequest {
    private Long leadId;
    private String industry;
    private String goals;
    private String painPoints;
    private String budget;
    private String strategyNotes;
}
