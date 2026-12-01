import styled from 'styled-components';
import { theme } from '../../styles/theme';

type ContainerMenuProps = {
  $active: boolean;
};

export const ContainerMenu = styled.button<ContainerMenuProps>`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  background: ${({ $active }) =>
    $active
      ? 'linear-gradient(135deg, #2563EB 0%, transparent 100%)'
      : 'transparent'};
  color: ${({ $active }) =>
    $active ? theme.colors.white : theme.colors.textGray};
  border-radius: 15px;
  height: 45px;
  border: none;
`;

export const Icon = styled.img``;

export const TextItem = styled.p`
  color: ${theme.colors.white};
  font-size: 20px;
`;
