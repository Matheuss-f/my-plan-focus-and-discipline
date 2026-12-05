import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const ContainerSidebar = styled.div`
  width: 15vw;
  height: 80vh;
  border-radius: 15px 15px 0 0;
  background-color: ${theme.colors.secondary};
  opacity: 97%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.2rem;
`;

export const ContainerTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ContainerSidebarItens = styled.div`
  width: 100%;
  margin-top: 2rem;
`;

export const IconMounatin = styled.img`
  width: 90px;
`;

export const TitleSidebar = styled.p`
  color: ${theme.colors.white};
  font-size: 25px;
  font-weight: bold;
`;

export const SubtitleSidebar = styled.p`
  color: ${theme.colors.white};
  font-size: 15px;
`;
