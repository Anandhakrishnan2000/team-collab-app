import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { Task, TaskStatus } from '../types';

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'TODO', title: 'To Do' },
  { id: 'IN_PROGRESS', title: 'In Progress' },
  { id: 'IN_REVIEW', title: 'In Review' },
  { id: 'DONE', title: 'Done' }
];

export const TaskBoard: React.FC<{ teamId: string }> = ({ teamId }) => {
  const { tasks, loading, error, moveTask, announcement } = useTasks(teamId);

  if (loading) return <div role="status" aria-live="polite" className="kanban-container" style={{ textAlign: 'center', fontSize: '1.5rem', marginTop: '2rem' }}>Loading tasks...</div>;
  if (error) return <div role="alert" className="kanban-container" style={{ color: '#ef4444', textAlign: 'center', fontSize: '1.5rem' }}>{error}</div>;

  return (
    <div className="kanban-container">
      <h1 tabIndex={0} className="kanban-header">Team Task Board</h1>
      <div aria-live="polite" className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}>
        {announcement}
      </div>
      
      <div className="board-columns">
        {COLUMNS.map(column => (
          <section 
            key={column.id} 
            aria-labelledby={`col-${column.id}`}
            className="column"
          >
            <h2 id={`col-${column.id}`} className="column-title">
              {column.title}
            </h2>
            
            <ul className="task-list">
              {tasks.filter(t => t.status === column.id).map(task => (
                <li 
                  key={task.id} 
                  tabIndex={0}
                  className="task-card"
                >
                  <h3 className="task-title">{task.title}</h3>
                  <p className="task-desc">{task.description}</p>
                  
                  <div className="task-actions">
                    {COLUMNS.filter(c => c.id !== task.status).map(c => (
                      <button
                        key={c.id}
                        onClick={() => moveTask(task, c.id)}
                        aria-label={`Move ${task.title} to ${c.title}`}
                        className="btn-move"
                      >
                        {c.title}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
