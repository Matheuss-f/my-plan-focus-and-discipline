import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

type TasksProviderProps = {
  children: ReactNode;
};

export type Task = {
  id: string;
  taskName: string;
  taskCategories: string;
  taskStatus: string;
};

type TasksContextType = {
  dataTable: Task[];
  setDataTable: React.Dispatch<React.SetStateAction<Task[]>>;
};

export const TasksContext = createContext<TasksContextType | null>(null);
export function TasksProvider({ children }: TasksProviderProps) {
  const [dataTable, setDataTable] = useState<Task[]>([
    {
      id: '1',
      taskName: 'Academia',
      taskCategories: 'Saúde',
      taskStatus: 'Concluída',
    },
    {
      id: '2',
      taskName: 'Trabalhar',
      taskCategories: 'Trabalho',
      taskStatus: 'Pendente',
    },
    {
      id: '3',
      taskName: 'Ler',
      taskCategories: 'Estudos',
      taskStatus: 'Pendente',
    },
    {
      id: '4',
      taskName: 'Igreja',
      taskCategories: 'Saúde',
      taskStatus: 'Concluída',
    },
    {
      id: '5',
      taskName: 'Igreja',
      taskCategories: 'Saúde',
      taskStatus: 'Pendente',
    },
    {
      id: '6',
      taskName: 'Igreja',
      taskCategories: 'Saúde',
      taskStatus: 'Concluída',
    },
    {
      id: '7',
      taskName: 'Igreja',
      taskCategories: 'Saúde',
      taskStatus: 'Pendente',
    },
    {
      id: '8',
      taskName: 'Igreja',
      taskCategories: 'Saúde',
      taskStatus: 'Concluída',
    },
  ]);
  return (
    <TasksContext.Provider value={{ dataTable, setDataTable }}>
      {children}
    </TasksContext.Provider>
  );
}
