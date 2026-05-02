import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { TaskBoard } from '../components/TaskBoard';
import { TaskService } from '../services/api';
import { Task } from '../types';
import '@testing-library/jest-dom';

// Mock the API service
jest.mock('../services/api');
const mockedTaskService = TaskService as jest.Mocked<typeof TaskService>;

const mockTasks = {
  content: [
    {
      id: '1',
      title: 'Fix Login Bug',
      description: 'Ensure token is stored',
      status: 'TODO' as const,
      priority: 'HIGH' as const,
      teamId: 'team-1'
    },
    {
      id: '2',
      title: 'Setup CI/CD',
      description: 'Use GitHub Actions',
      status: 'IN_PROGRESS' as const,
      priority: 'URGENT' as const,
      teamId: 'team-1'
    }
  ],
  totalElements: 2,
  totalPages: 1,
  size: 10,
  number: 0
};

describe('TaskBoard Accessibility and Rendering', () => {
  beforeEach(() => {
    mockedTaskService.getTasksByTeam.mockResolvedValue(mockTasks);
    mockedTaskService.updateTaskStatus.mockResolvedValue({ ...mockTasks.content[0], status: 'IN_PROGRESS' });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders loading state then tasks', async () => {
    render(<TaskBoard teamId="team-1" />);
    
    // Check loading ARIA
    expect(screen.getByRole('status')).toHaveTextContent('Loading tasks...');

    // Wait for tasks to render
    await waitFor(() => {
      expect(screen.getByText('Fix Login Bug')).toBeInTheDocument();
      expect(screen.getByText('Setup CI/CD')).toBeInTheDocument();
    });
  });

  test('has accessible column headers', async () => {
    render(<TaskBoard teamId="team-1" />);
    await waitFor(() => {
      const todoSection = screen.getByRole('region', { name: /To Do/i });
      expect(todoSection).toBeInTheDocument();
    });
  });

  test('supports moving tasks with accessible buttons and announces changes', async () => {
    render(<TaskBoard teamId="team-1" />);
    
    await waitFor(() => {
      expect(screen.getByText('Fix Login Bug')).toBeInTheDocument();
    });

    // Find the specific accessible button
    const moveButton = screen.getByRole('button', { name: 'Move Fix Login Bug to In Progress' });
    fireEvent.click(moveButton);

    // Wait for optimistic update in DOM
    await waitFor(() => {
      // The task should now have a move to TODO button since it's in IN_PROGRESS
      expect(screen.getByRole('button', { name: 'Move Fix Login Bug to To Do' })).toBeInTheDocument();
    });
  });
});
