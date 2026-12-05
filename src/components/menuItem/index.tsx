import { theme } from '../../styles/theme';
import { ContainerMenu, TextItem } from './styles';
import type { ElementType } from 'react';

type MenuItemProps = {
  text: string;
  icon: ElementType;
  colorIcon?: string;
  isActive: boolean;
  onSelectItem: () => void;
};

function MenuItem({
  text,
  icon: Icon,
  colorIcon,
  isActive,
  onSelectItem,
}: MenuItemProps) {
  return (
    <ContainerMenu $active={isActive} onClick={onSelectItem}>
      <Icon
        sx={{ color: colorIcon ? colorIcon : theme.colors.white, fontSize: 24 }}
      />
      <TextItem>{text}</TextItem>
    </ContainerMenu>
  );
}

export default MenuItem;
