import Button from '../button';
import TableListTasks from '../tableListTasks';
import {
  ContainerListTasks,
  ContainerAddNewTask,
  ContainerFilters,
  ContainerTableListTasks,
  ContainerProgressingTasks,
  ContainerTrophy,
  TrophyIcon,
} from './styles';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import TrophyImg from '../../assets/trophy-icon.png';
import { useEffect, useState, useContext } from 'react';
import { TasksContext } from '../../contexts/tasksContext';
import ProgressBarTasks from '../progressBarTasks';
import { AddTaskModalContext } from '../../contexts/AddTaskModalContext';

type FilterProps = 'todas' | 'pendentes' | 'concluídas';

function ListTasks() {
  const [disableButton, setDisableButton] = useState<FilterProps>('todas');
  const { dataTable } = useContext(TasksContext)!;
  const { setIsOpenAddTaskModal } = useContext(AddTaskModalContext)!;

  const filterTable = (typeFilter: FilterProps) => {
    if (typeFilter === 'todas') {
      setDisableButton('todas');
    }
    if (typeFilter === 'pendentes') {
      setDisableButton('pendentes');
    }
    if (typeFilter === 'concluídas') {
      setDisableButton('concluídas');
    }
  };

  useEffect(() => {
    setDisableButton('todas');
  }, []);

  return (
    <ContainerListTasks>
      <ContainerAddNewTask>
        <Button
          icon={AddOutlinedIcon}
          textButton={'Adicionar nova tarefa'}
          animationIcon
          onClickButton={() => setIsOpenAddTaskModal(true)}
        />
      </ContainerAddNewTask>
      <ContainerFilters>
        <Button
          icon={FormatListBulletedOutlinedIcon}
          textButton={`Todas (${dataTable.length})`}
          size="small"
          active={disableButton === 'todas'}
          onClickButton={() => filterTable('todas')}
        />
        <Button
          icon={AccessTimeOutlinedIcon}
          textButton={`Pendentes (${
            dataTable.filter((data) => data.taskStatus === 'Pendente').length
          })`}
          size="small"
          active={disableButton === 'pendentes'}
          onClickButton={() => filterTable('pendentes')}
        />
        <Button
          icon={CheckOutlinedIcon}
          textButton={`Concluídas (${
            dataTable.filter((data) => data.taskStatus === 'Concluída').length
          })`}
          size="small"
          active={disableButton === 'concluídas'}
          onClickButton={() => filterTable('concluídas')}
        />
      </ContainerFilters>
      <ContainerTableListTasks>
        <TableListTasks />
      </ContainerTableListTasks>
      <ContainerProgressingTasks>
        <ContainerTrophy>
          <TrophyIcon src={TrophyImg} />
        </ContainerTrophy>
        <ProgressBarTasks />
      </ContainerProgressingTasks>
    </ContainerListTasks>
  );
}

export default ListTasks;
