package com.nyashataru.erp.service;

import com.nyashataru.erp.model.Task;
import com.nyashataru.erp.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskManagementService {
    private final TaskRepository taskRepository;

    public List<Task> findAll(Long bookingId, Long clientId, Long campaignId) {
        if (bookingId != null) return taskRepository.findByBookingId(bookingId);
        if (clientId != null) return taskRepository.findByClientId(clientId);
        if (campaignId != null) return taskRepository.findByCampaignId(campaignId);
        return taskRepository.findAll();
    }
    public Task create(Task task) { return taskRepository.save(task); }
    public Task update(Long id, Task task) { task.setId(id); return taskRepository.save(task); }
    public void delete(Long id) { taskRepository.deleteById(id); }
}
