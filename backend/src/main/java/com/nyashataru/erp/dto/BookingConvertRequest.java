package com.nyashataru.erp.dto;

import lombok.Data;

@Data
public class BookingConvertRequest {
    private boolean createClient;
    private String leadSource;
}
