import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const ContainerListTasks = styled.div`
  width: 55vw;
  height: 70vh;
  background-color: ${theme.colors.white};
  opacity: 95%;
  margin-top: 3.6rem;
  border-radius: 15px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const ContainerAddNewTask = styled.div`
  width: 100%;
`;

export const ContainerFilters = styled.div`
  width: 100%;
  display: flex;
  gap: 0.5rem;
`;

export const ContainerTableListTasks = styled.div`
  width: 100%;
`;

export const ContainerProgressingTasks = styled.div`
  width: 100%;
  background-color: ${theme.colors.textGray};
  border-radius: 10px;
  display: flex;
  align-items: center;
`;

export const ContainerTrophy = styled.div`
  width: 10%;
  height: 3rem;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const TrophyIcon = styled.img`
  width: 2.5rem;
  height: 2.2rem;
`;
