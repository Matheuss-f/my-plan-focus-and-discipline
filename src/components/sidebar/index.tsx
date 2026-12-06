import MenuItem from '../menuItem';
import {
  ContainerSidebar,
  ContainerSidebarItens,
  ContainerTitle,
  IconMounatin,
  SubtitleSidebar,
  TitleSidebar,
  DisciplineImage,
  ContainerDisciplineImg,
} from './styles';
import MountainIcon from '../../assets/moutain-icon.png';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { useEffect, useState } from 'react';
import DisciplineIcon from '../../assets/discipline_icon.png';

export type SidbarItensProps = 'tarefas' | 'rotina';

function Sidebar() {
  const [itemSelected, setItemSelected] = useState<SidbarItensProps>('tarefas');

  const selectItem = (menuItemSelected: SidbarItensProps) => {
    if (menuItemSelected === 'tarefas') setItemSelected('tarefas');
    if (menuItemSelected === 'rotina') setItemSelected('rotina');
  };

  useEffect(() => {
    setItemSelected('tarefas');
  }, []);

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
          isActive={itemSelected === 'tarefas'}
          onSelectItem={() => selectItem('tarefas')}
        />
        <MenuItem
          icon={CalendarMonthOutlinedIcon}
          text="Rotina"
          isActive={itemSelected === 'rotina'}
          onSelectItem={() => selectItem('rotina')}
        />
      </ContainerSidebarItens>
      <ContainerDisciplineImg>
        <DisciplineImage src={DisciplineIcon} />
      </ContainerDisciplineImg>
    </ContainerSidebar>
  );
}

export default Sidebar;
