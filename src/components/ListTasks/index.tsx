import { ContainerListTasks } from './styles';

type ListTasksProps = {
  text: string;
};

function ListTasks({ text }: ListTasksProps) {
  return (
    <ContainerListTasks>
      <h1>{text}</h1>
    </ContainerListTasks>
  );
}

export default ListTasks;
