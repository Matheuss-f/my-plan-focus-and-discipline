import Button from '../Button';
import TableListTasks from '../tableListTasks';
import {
  ContainerListTasks,
  ContainerAddNewTask,
  ContainerFilters,
} from './styles';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import { useEffect, useState, useContext } from 'react';
import { TasksContext } from '../../contexts/tasksContext';

type FilterProps = 'todas' | 'pendentes' | 'concluídas';

function ListTasks() {
  const [disableButton, setDisableButton] = useState<FilterProps>('todas');
  const { dataTable } = useContext(TasksContext)!;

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
          onClickButton={() => console.log('clicou')}
          disable={true}
        />
      </ContainerAddNewTask>
      <ContainerFilters>
        <Button
          icon={FormatListBulletedOutlinedIcon}
          textButton={`Todas (${dataTable.length})`}
          size="small"
          disable={disableButton === 'todas'}
          onClickButton={() => filterTable('todas')}
        />
        <Button
          icon={AccessTimeOutlinedIcon}
          textButton={`Pendentes (${
            dataTable.filter((data) => data.taskStatus === 'Pendente').length
          })`}
          size="small"
          disable={disableButton === 'pendentes'}
          onClickButton={() => filterTable('pendentes')}
        />
        <Button
          icon={CheckOutlinedIcon}
          textButton={`Concluídas (${
            dataTable.filter((data) => data.taskStatus === 'Concluída').length
          })`}
          size="small"
          disable={disableButton === 'concluídas'}
          onClickButton={() => filterTable('concluídas')}
        />
      </ContainerFilters>
      <div>
        <TableListTasks />
      </div>
    </ContainerListTasks>
  );
}

export default ListTasks;
