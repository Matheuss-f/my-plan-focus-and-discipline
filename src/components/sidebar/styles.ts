import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const ContainerSidebar = styled.div`
  width: 20vw;
  height: 80vh;
  border-radius: 15px 15px 0 0;
  background-color: ${theme.colors.secondary};
  opacity: 97%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
`;

export const ContainerTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ContainerSidebarItens = styled.div`
  width: 100%;
`;
