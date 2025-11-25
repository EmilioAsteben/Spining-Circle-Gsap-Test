import styled from "styled-components";

interface CircleButtonContainerProps {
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

export const CircleButtonContainer = styled.div<CircleButtonContainerProps>`
  display: flex;
  flex-shrink: 0;
  margin-left: ${(props) => props.marginLeft + "px" || ""};
  margin-right: ${(props) => props.marginRight + "px" || ""};
  align-items: center;
  border: ${(props) => (props.border ? "1px solid" : "")};
  border-color: ${(props) => props.borderColor || ""};
  justify-content: center;
  border-radius: 50px;
  width: ${(props) => props.size + "px" || "20px"};
  height: ${(props) => props.size + "px" || "20px"};
  background-color: ${(props) => props.backgroundColor || ""};
  transition: background-color 0.4s ease-in-out;
  cursor: pointer;
  box-shadow: ${(props) =>
    props.boxShadow ? "0px 1px 10px 0px rgba(34, 60, 80, 0.2)" : ""};
  &:hover {
    background-color: ${(props) => props.hoverBackgroundColor || ""};
  }

  & > svg {
    transform: ${(props) => (props.rotateLeft ? "scale(-1, 1)" : "")};
    width: ${(props) => props.arrowSize + "px" || "12px"};
    height: ${(props) => props.arrowSize + "px" || "12px"};

    & > path {
      stroke: ${(props) => props.arrowColor || ""};
    }

    &.prevButton .swiper-button-disabled {
      display: none !important;
    }
  }
`;
