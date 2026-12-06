import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './containers/home';
import { GlobalStyles } from './styles/globalStyles';
import { TasksProvider } from './contexts/tasksContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyles />
    <TasksProvider>
      <Home />
    </TasksProvider>
  </StrictMode>,
);
