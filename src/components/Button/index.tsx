import { ContainerButton, TextButton } from './styles';
import type { ElementType } from 'react';

type ButtonSize = 'small' | 'medium' | 'large';

type ButtonProps = {
  icon?: ElementType;
  textButton: string;
  size?: ButtonSize;
  disable?: boolean;
  active?: boolean;
  animationIcon?: boolean;
  onClickButton: () => void;
};

function Button({
  icon: Icon,
  textButton,
  size = 'medium',
  disable = false,
  active = true,
  animationIcon = false,
  onClickButton,
}: ButtonProps) {
  return (
    <ContainerButton
      $size={size}
      disabled={disable}
      $active={active}
      $animationIcon={animationIcon}
      onClick={onClickButton}
    >
      {Icon && <Icon />}
      <TextButton>{textButton}</TextButton>
    </ContainerButton>
  );
}

export default Button;
