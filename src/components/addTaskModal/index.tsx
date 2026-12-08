import Modal from '@mui/material/Modal';
import {
  ContainerModal,
  ContainerTitle,
  ModalTitle,
  ModalSubtitle,
  ContainerForm,
  ContainerInputTaskName,
  ContainerButton,
} from './styles';
import Button from '../button';
import Input from '../input';
import type { SelectChangeEvent } from '@mui/material/Select';
import { useContext, useState } from 'react';
import { AddTaskModalContext } from '../../contexts/AddTaskModalContext';

type TaskCategories =
  | 'Selecione uma categoria'
  | 'Trabalho'
  | 'Estudos'
  | 'Saúde'
  | 'Lazer';

function AddTaskModal() {
  const { isOpenAddTaskModal, setIsOpenAddTaskModal } =
    useContext(AddTaskModalContext)!;

  const [taskCategories, setTaskCategories] = useState<TaskCategories>(
    'Selecione uma categoria',
  );
  const taskOptions = [
    {
      name: 'Selecione uma categoria',
      value: 'Selecione uma categoria',
    },
    {
      name: 'Health',
      value: 'Saúde',
    },
    {
      name: 'Work',
      value: 'Trabalho',
    },
    {
      name: 'Study',
      value: 'Estudos',
    },
    {
      name: 'Leisure',
      value: 'Lazer',
    },
  ];

  const onChangeSelect = (event: SelectChangeEvent) => {
    setTaskCategories(event.target.value as TaskCategories);
  };
  return (
    <Modal open={isOpenAddTaskModal}>
      <ContainerModal>
        <ContainerTitle>
          <ModalTitle>Nova Tarefa</ModalTitle>
          <ModalSubtitle>Organize mais um passo do seu dia</ModalSubtitle>
        </ContainerTitle>
        <ContainerForm>
          <ContainerInputTaskName>
            <Input
              label="Nome da tarefa"
              placeholder="Ex: Academia"
              type="text"
            />
          </ContainerInputTaskName>
          <Input
            label="Categoria"
            placeholder="Selecione a categoria"
            type="select"
            options={taskOptions}
            handleChangeSelect={onChangeSelect}
            valueSelect={taskCategories}
          />
        </ContainerForm>
        <ContainerButton>
          <Button
            textButton="Cancelar"
            onClickButton={() => setIsOpenAddTaskModal(false)}
            disable={false}
          />
          <Button
            textButton="Criar tarefa"
            onClickButton={() => console.log('clicou criar')}
            disable={true}
          />
        </ContainerButton>
      </ContainerModal>
    </Modal>
  );
}

export default AddTaskModal;
