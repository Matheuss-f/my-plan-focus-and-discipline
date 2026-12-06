import styled from 'styled-components';
import backgroundImage from '../../assets/background-image.png';

export const ContainerBackground = styled.div`
  width: 100%;
  height: 100vh;
  background-image: url(${backgroundImage});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center bottom;
`;

export const ContainerMyPlan = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
`;
