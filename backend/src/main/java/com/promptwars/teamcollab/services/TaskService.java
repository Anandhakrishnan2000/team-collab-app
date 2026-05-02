package com.promptwars.teamcollab.services;

import com.promptwars.teamcollab.models.Task;
import com.promptwars.teamcollab.repositories.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;

    @Transactional(readOnly = true)
    public Page<Task> getTasksByTeam(UUID teamId, Pageable pageable) {
        return taskRepository.findByTeamId(teamId, pageable);
    }

    @Transactional(readOnly = true)
    public Task getTaskById(UUID taskId) {
        return taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }

    @Transactional
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    @Transactional
    public Task updateTask(UUID taskId, Task taskDetails) {
        Task task = getTaskById(taskId);
        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setStatus(taskDetails.getStatus());
        task.setPriority(taskDetails.getPriority());
        task.setDueDate(taskDetails.getDueDate());
        task.setAssigneeId(taskDetails.getAssigneeId());
        return taskRepository.save(task);
    }

    @Transactional
    public void deleteTask(UUID taskId) {
        Task task = getTaskById(taskId);
        taskRepository.delete(task);
    }
}
