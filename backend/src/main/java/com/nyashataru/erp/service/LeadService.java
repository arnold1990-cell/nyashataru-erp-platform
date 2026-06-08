package com.nyashataru.erp.service;

import com.nyashataru.erp.model.Lead;
import com.nyashataru.erp.repository.LeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeadService {
    private final LeadRepository leadRepository;

    public List<Lead> findAll() { return leadRepository.findAll(); }
    public Lead create(Lead lead) { return leadRepository.save(lead); }
    public Lead update(Long id, Lead lead) { lead.setId(id); return leadRepository.save(lead); }
    public void delete(Long id) { leadRepository.deleteById(id); }
    public Lead findById(Long id) { return leadRepository.findById(id).orElseThrow(); }
}
