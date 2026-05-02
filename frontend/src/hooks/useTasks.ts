import { useState, useEffect, useCallback } from 'react';
import { Task, TaskStatus } from '../types';
import { TaskService } from '../services/api';

export const useTasks = (teamId: string) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await TaskService.getTasksByTeam(teamId, 0, 100);
      setTasks(data.content);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const moveTask = async (task: Task, newStatus: TaskStatus) => {
    const originalStatus = task.status;
    const updatedTask = { ...task, status: newStatus };
    
    // Optimistic update
    setTasks(prev => prev.map(t => t.id === task.id ? updatedTask : t));
    setAnnouncement(`Task "${task.title}" moved to ${newStatus}`);

    try {
      await TaskService.updateTaskStatus(task.id, updatedTask);
    } catch (err) {
      // Revert on failure
      setTasks(prev => prev.map(t => t.id === task.id ? { ...task, status: originalStatus } : t));
      setError('Failed to update task status');
      setAnnouncement(`Failed to move task "${task.title}"`);
    }
  };

  return { tasks, loading, error, moveTask, announcement };
};
