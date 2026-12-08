import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const ContainerModal = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  background: ${theme.colors.white};
  padding: 1.5rem;
  border-radius: 10px;
  outline: none;
`;

export const ContainerTitle = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-bottom: 1.5rem;
`;

export const ModalTitle = styled.p`
  font-size: 20px;
  font-weight: bold;
`;

export const ModalSubtitle = styled.p`
  font-size: 15px;
  color: ${theme.colors.textSecondary};
`;

export const ContainerForm = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
`;

export const ContainerInputTaskName = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
  gap: 0.5rem;
`;

export const ContainerButton = styled.div`
  width: 100%;
  display: flex;
  gap: 1.5rem;
`;
