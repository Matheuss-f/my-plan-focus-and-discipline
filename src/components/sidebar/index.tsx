import { ContainerMenu } from './styles';

type SidebarProps = {
  text: string;
};

function Sidebar({ text }: SidebarProps) {
  return (
    <>
      <ContainerMenu>
        <h1>{text}</h1>
      </ContainerMenu>
    </>
  );
}

export default Sidebar;
