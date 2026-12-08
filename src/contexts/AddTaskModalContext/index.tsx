import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

type AddTaskModalProviderProps = {
  children: ReactNode;
};

type AddTaskModal = {
  isOpenAddTaskModal: boolean;
  setIsOpenAddTaskModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const AddTaskModalContext = createContext<AddTaskModal | null>(null);
export function AddTaskModalProvider({ children }: AddTaskModalProviderProps) {
  const [isOpenAddTaskModal, setIsOpenAddTaskModal] = useState<boolean>(false);
  return (
    <AddTaskModalContext.Provider
      value={{ isOpenAddTaskModal, setIsOpenAddTaskModal }}
    >
      {children}
    </AddTaskModalContext.Provider>
  );
}
