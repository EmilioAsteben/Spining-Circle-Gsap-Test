import { FC } from "react";
import { CircleButtonContainer } from "./circleButtonStyled";
import ReactComponent from "../../assets/Vector 2.svg?react";

interface CircleButtonWithArrowProps {
  onClick?: () => void;
  className?: string;
  size?: number;
  marginRight?: number;
  marginLeft?: number;
  border?: boolean;
  borderColor?: string;
  backgroundColor?: string;
  hoverBackgroundColor?: string;
  boxShadow?: boolean;
  rotateLeft?: boolean;
  arrowSize?: number;
  arrowColor?: string;
}

const CircleButtonWithArrow: FC<CircleButtonWithArrowProps> = ({
  onClick,
  className,
  size,
  marginRight,
  marginLeft,
  border,
  borderColor,
  backgroundColor,
  hoverBackgroundColor,
  boxShadow,
  rotateLeft,
  arrowSize,
  arrowColor,
}) => {
  return (
    <CircleButtonContainer
      onClick={onClick}
      className={className}
      border={border}
      borderColor={borderColor}
      backgroundColor={backgroundColor}
      hoverBackgroundColor={hoverBackgroundColor}
      boxShadow={boxShadow}
      rotateLeft={rotateLeft}
      arrowSize={arrowSize}
      arrowColor={arrowColor}
      size={size}
      marginRight={marginRight}
      marginLeft={marginLeft}
    >
      <ReactComponent></ReactComponent>
    </CircleButtonContainer>
  );
};
export default CircleButtonWithArrow;
