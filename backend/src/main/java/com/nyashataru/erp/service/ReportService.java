package com.nyashataru.erp.service;

import com.nyashataru.erp.model.Report;
import com.nyashataru.erp.repository.ReportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {
    private final ReportRepository reportRepository;

    public List<Report> findAll() { return reportRepository.findAll(); }
    public Report create(Report report) { return reportRepository.save(report); }
    public Report update(Long id, Report report) { report.setId(id); return reportRepository.save(report); }
    public void delete(Long id) { reportRepository.deleteById(id); }
}
