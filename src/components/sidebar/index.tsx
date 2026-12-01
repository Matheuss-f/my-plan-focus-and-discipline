import {
  IconMounatin,
  SubtitleSidebar,
  TitleSidebar,
} from '../listTasks/styles';
import MenuItem from '../menuItem';
import {
  ContainerSidebar,
  ContainerSidebarItens,
  ContainerTitle,
} from './styles';
import MountainIcon from '../../assets/moutain-icon.png';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { useState } from 'react';

type SidebarProps = {
  text: string;
};

function Sidebar() {
  const [isActive, setIsActive] = useState<boolean>(false);

  const selectItem = () => {
    setIsActive(!isActive);
  };

  return (
    <ContainerSidebar>
      <ContainerTitle>
        <IconMounatin alt="icon-mountain" src={MountainIcon} />
        <TitleSidebar>Meu Plano</TitleSidebar>
        <SubtitleSidebar>Organize sua vida</SubtitleSidebar>
      </ContainerTitle>
      <ContainerSidebarItens>
        <MenuItem
          icon={CheckBoxIcon}
          text="Tarefas"
          isActive={isActive}
          onSelectItem={selectItem}
        />
      </ContainerSidebarItens>
    </ContainerSidebar>
  );
}

export default Sidebar;
