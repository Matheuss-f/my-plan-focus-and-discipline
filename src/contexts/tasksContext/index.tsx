import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

type TasksProviderProps = {
  children: ReactNode;
};

export type Task = {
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
    { taskName: 'Academia', taskCategories: 'Saúde', taskStatus: 'Concluída' },
    {
      taskName: 'Trabalhar',
      taskCategories: 'Trabalho',
      taskStatus: 'Pendente',
    },
    { taskName: 'Ler', taskCategories: 'Estudos', taskStatus: 'Pendente' },
    { taskName: 'Igreja', taskCategories: 'Saúde', taskStatus: 'Concluída' },
    { taskName: 'Igreja', taskCategories: 'Saúde', taskStatus: 'Pendente' },
    { taskName: 'Igreja', taskCategories: 'Saúde', taskStatus: 'Concluída' },
    { taskName: 'Igreja', taskCategories: 'Saúde', taskStatus: 'Pendente' },
    { taskName: 'Igreja', taskCategories: 'Saúde', taskStatus: 'Concluída' },
  ]);
  return (
    <TasksContext.Provider value={{ dataTable, setDataTable }}>
      {children}
    </TasksContext.Provider>
  );
}
