package com.promptwars.teamcollab.services;

import com.promptwars.teamcollab.models.Task;
import com.promptwars.teamcollab.repositories.TaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.util.Arrays;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @InjectMocks
    private TaskService taskService;

    private Task mockTask;
    private UUID taskId;
    private UUID teamId;

    @BeforeEach
    void setUp() {
        taskId = UUID.randomUUID();
        teamId = UUID.randomUUID();
        mockTask = Task.builder()
                .id(taskId)
                .title("Test Task")
                .status(com.promptwars.teamcollab.models.TaskStatus.TODO)
                .priority(com.promptwars.teamcollab.models.TaskPriority.HIGH)
                .teamId(teamId)
                .build();
    }

    @Test
    void getTasksByTeam_ReturnsPageOfTasks() {
        PageRequest pageRequest = PageRequest.of(0, 10);
        Page<Task> taskPage = new PageImpl<>(Arrays.asList(mockTask));
        
        when(taskRepository.findByTeamId(teamId, pageRequest)).thenReturn(taskPage);
        
        Page<Task> result = taskService.getTasksByTeam(teamId, pageRequest);
        
        assertNotNull(result);
        assertEquals(1, result.getTotalElements());
        verify(taskRepository).findByTeamId(teamId, pageRequest);
    }

    @Test
    void getTaskById_ExistingId_ReturnsTask() {
        when(taskRepository.findById(taskId)).thenReturn(Optional.of(mockTask));
        
        Task result = taskService.getTaskById(taskId);
        
        assertNotNull(result);
        assertEquals(taskId, result.getId());
    }

    @Test
    void getTaskById_NonExistingId_ThrowsException() {
        when(taskRepository.findById(taskId)).thenReturn(Optional.empty());
        
        assertThrows(RuntimeException.class, () -> taskService.getTaskById(taskId));
    }

    @Test
    void createTask_SavesAndReturnsTask() {
        when(taskRepository.save(any(Task.class))).thenReturn(mockTask);
        
        Task result = taskService.createTask(mockTask);
        
        assertNotNull(result);
        assertEquals("Test Task", result.getTitle());
        verify(taskRepository).save(mockTask);
    }
}
