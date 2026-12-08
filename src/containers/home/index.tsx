import AddTaskModal from '../../components/addTaskModal';
import ListTasks from '../../components/listTasks';
import SideBar from '../../components/sidebar';
import { ContainerBackground, ContainerMyPlan } from './styles';

function Home() {
  return (
    <ContainerBackground>
      <ContainerMyPlan>
        <AddTaskModal />
        <SideBar />
        <ListTasks />
      </ContainerMyPlan>
    </ContainerBackground>
  );
}

export default Home;
