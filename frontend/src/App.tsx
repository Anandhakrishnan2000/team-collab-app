import React from 'react';
import { TaskBoard } from './components/TaskBoard';

function App() {
  return (
    <div className="App">
      <TaskBoard teamId="mock-team-123" />
    </div>
  );
}

export default App;
