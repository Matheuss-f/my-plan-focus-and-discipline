import {
  ProgressBar,
  ProgressBarContainer,
  ProgressTextQuantity,
  ProgressBarFill,
} from './styles';
import { useContext } from 'react';
import { TasksContext } from '../../contexts/tasksContext';

function ProgressBarTasks() {
  const { dataTable } = useContext(TasksContext)!;
  const totalTasks = dataTable.length;
  const completedTasks = dataTable.filter(
    (data) => data.taskStatus === 'Concluída',
  ).length;

  const progress = (completedTasks / totalTasks) * 100;
  return (
    <ProgressBarContainer>
      <ProgressTextQuantity>
        {completedTasks} de {totalTasks} tarefas concluídas
      </ProgressTextQuantity>
      <ProgressBar>
        <ProgressBarFill style={{ width: `${progress}%` }} />
      </ProgressBar>
    </ProgressBarContainer>
  );
}

export default ProgressBarTasks;
