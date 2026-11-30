import ListTasks from '../../components/listTasks';
import SideBar from '../../components/sidebar';
import { ContainerBackground, ContainerMyPlan } from './styles';

function Home() {
  return (
    <>
      <ContainerBackground>
        <ContainerMyPlan>
          <SideBar />
          <ListTasks text="ListTasks" />
        </ContainerMyPlan>
      </ContainerBackground>
    </>
  );
}

export default Home;
