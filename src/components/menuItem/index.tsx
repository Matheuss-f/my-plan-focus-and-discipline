import { ContainerMenu, Icon, TextItem } from './styles';

type MenuItemProps = {
  text: string;
  icon: string;
};

function MenuItem({ text, icon }: MenuItemProps) {
  return (
    <ContainerMenu>
      <Icon alt="menu-icon" src={icon} />
      <TextItem> {text} </TextItem>
    </ContainerMenu>
  );
}

export default MenuItem;
