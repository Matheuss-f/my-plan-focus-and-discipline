import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './containers/home';
import { GlobalStyles } from './styles/globalStyles';
import { TasksProvider } from './contexts/tasksContext';
import { AddTaskModalProvider } from './contexts/AddTaskModalContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyles />
    <TasksProvider>
      <AddTaskModalProvider>
        <Home />
      </AddTaskModalProvider>
    </TasksProvider>
  </StrictMode>,
);
