import {
  IconMounatin,
  SubtitleSidebar,
  TitleSidebar,
} from '../listTasks/styles';
import MenuItem from '../menuItem';
import { ContainerMenu, ContainerMenuItens, ContainerTitle } from './styles';

type SidebarProps = {
  text: string;
};

function Sidebar() {
  return (
    <ContainerMenu>
      <ContainerTitle>
        <IconMounatin alt="icon-mountain" />
        <TitleSidebar>Meu Plano</TitleSidebar>
        <SubtitleSidebar>Organize sua vida</SubtitleSidebar>
      </ContainerTitle>
      <ContainerMenuItens>
        <MenuItem icon="teste" text="Tarefas" />
      </ContainerMenuItens>
    </ContainerMenu>
  );
}

export default Sidebar;
