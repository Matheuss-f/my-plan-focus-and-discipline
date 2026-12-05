import MenuItem from '../menuItem';
import {
  ContainerSidebar,
  ContainerSidebarItens,
  ContainerTitle,
  IconMounatin,
  SubtitleSidebar,
  TitleSidebar,
} from './styles';
import MountainIcon from '../../assets/moutain-icon.png';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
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
          icon={AssignmentOutlinedIcon}
          text="Tarefas"
          isActive={isActive}
          onSelectItem={selectItem}
        />
      </ContainerSidebarItens>
    </ContainerSidebar>
  );
}

export default Sidebar;
