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
import { useEffect, useState } from 'react';

type FilterProps = 'todas' | 'pendentes' | 'concluídas';

function ListTasks() {
  const [disableButton, setDisableButton] = useState<FilterProps>('todas');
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
          textButton="Adicionar nova tarefa"
          animationIcon
          onClickButton={() => console.log('clicou')}
          disable={true}
        />
      </ContainerAddNewTask>
      <ContainerFilters>
        <Button
          icon={FormatListBulletedOutlinedIcon}
          textButton="Todas"
          size="small"
          disable={disableButton === 'todas'}
          onClickButton={() => filterTable('todas')}
        />
        <Button
          icon={AccessTimeOutlinedIcon}
          textButton="Pendentes"
          size="small"
          disable={disableButton === 'pendentes'}
          onClickButton={() => filterTable('pendentes')}
        />
        <Button
          icon={CheckOutlinedIcon}
          textButton="Concluídas"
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
