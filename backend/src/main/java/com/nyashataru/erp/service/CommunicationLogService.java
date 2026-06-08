package com.nyashataru.erp.service;

import com.nyashataru.erp.model.CommunicationLog;
import com.nyashataru.erp.repository.CommunicationLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommunicationLogService {
    private final CommunicationLogRepository communicationLogRepository;

    public List<CommunicationLog> findAll() { return communicationLogRepository.findAll(); }
    public CommunicationLog create(CommunicationLog log) { return communicationLogRepository.save(log); }
    public CommunicationLog update(Long id, CommunicationLog log) { log.setId(id); return communicationLogRepository.save(log); }
    public void delete(Long id) { communicationLogRepository.deleteById(id); }
}
