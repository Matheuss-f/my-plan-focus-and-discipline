import styled from 'styled-components';
import { theme } from '../../styles/theme';

type ButtonStyleProps = {
  $size: 'small' | 'medium' | 'large';
  $animationIcon: boolean;
  disabled: boolean;
  $active: boolean;
};

const sizes = {
  small: '10rem',
  medium: '15rem',
  large: '20rem',
};

export const ContainerButton = styled.button<ButtonStyleProps>`
  background-color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.textGray};
  color: ${({ $active }) =>
    $active ? theme.colors.white : theme.colors.secondary};
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  height: 40px;
  width: ${({ $size }) => sizes[$size]};
  border-radius: 20px;
  padding: 0.5rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);

  svg {
    transition: ${({ $animationIcon }) =>
      $animationIcon ? 'transform 0.4s ease' : 'none'};
  }

  &:hover svg {
    ${({ $animationIcon }) => $animationIcon && 'transform: rotate(180deg);'}
  }

  &:hover {
    background-color: ${({ disabled }) =>
      disabled && theme.colors.opacityButton};
    cursor: pointer;
    transition-duration: 0.5s;
  }
`;

export const TextButton = styled.p`
  font-size: 0.9rem;
`;
