import ListTasks from '../../components/ListTasks';
import SideBar from '../../components/sidebar';
import { ContainerBackground, ContainerMyPlan } from './styles';

function Home() {
  return (
    <>
      <ContainerBackground>
        <ContainerMyPlan>
          <SideBar text="Sidebar" />
          <ListTasks text="ListTasks" />
        </ContainerMyPlan>
      </ContainerBackground>
    </>
  );
}

export default Home;
