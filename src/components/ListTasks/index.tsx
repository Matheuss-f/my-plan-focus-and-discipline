import MenuItem from '../menuItem';
import {
  ContainerListTasks,
  IconMounatin,
  SubtitleSidebar,
  TitleSidebar,
} from './styles';

type ListTasksProps = {
  text: string;
};

function ListTasks({ text }: ListTasksProps) {
  return (
    <ContainerListTasks>
      {/* <MenuItem text="Tsadas" icon="./icon.png" /> */}
      <h1>{text}</h1>
    </ContainerListTasks>
  );
}

export default ListTasks;
