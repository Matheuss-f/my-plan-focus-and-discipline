import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';

export const ProgressBarContainer = styled.div`
  width: 70%;
`;

export const ProgressTextQuantity = styled.p`
  font-size: 12px;
  font-weight: bold;
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 0.5rem;
  background-color: #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
`;

const shimmer = keyframes`
  0% {
    transform: translateX(-150%);
    opacity: 0;
  }

  5% {
    opacity: 1;
  }

  20% {
    transform: translateX(350%);
    opacity: 0;
  }

  100% {
    transform: translateX(350%);
    opacity: 0;
  }
`;
export const ProgressBarFill = styled.div`
  position: relative;
  overflow: hidden;

  width: 50%;
  height: 100%;
  background-color: ${theme.colors.success};
  border-radius: 10px;
  transition: width 0.6s ease-in-out;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 35%;
    height: 100%;

    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.65),
      transparent
    );

    animation: ${shimmer} 7s ease-in-out infinite;
  }
`;
