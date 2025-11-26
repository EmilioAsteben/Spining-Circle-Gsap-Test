import styled from "styled-components";

export const CircleContainer = styled.div<{ circleSize: number }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -58%);
  width: ${(props) => (props.circleSize || 530) + "px"};
  height: ${(props) => (props.circleSize || 530) + "px"};
  padding: 0;
  border-radius: 50%;
  border: solid 1px rgba(48, 62, 88, 0.1);
  z-index: 2;
`;

export const CircleItemNumber = styled.div<{ active?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: ${(props) => (props.active ? "100%" : "6px")};
  height: ${(props) => (props.active ? "100%" : "6px")};
  border: ${(props) => (props.active ? "1px solid grey" : "")};
  color: #42567a;
  background-color: ${(props) => (props.active ? "#f4f5f9;" : "#42567a")};
  overflow: hidden;
  border-radius: 50%;
  transition: all 0.4s ease-in-out;
  z-index: 2;
`;

export const CircleItem = styled.div<{
  rotation: number;
  bigCircleSize: number;
  size?: number;
  active?: boolean;
  categoryVisible?: boolean;
}>`
  display: flex;
  z-index: 2;
  justify-content: center;
  align-items: center;
  position: absolute;
  flex-shrink: 0;
  top: 50%;
  left: 50%;
  width: ${(props) => props.size || 56 + "px"};
  height: ${(props) => props.size || 56 + "px"};
  border-radius: 50%;
  margin: ${(props) => -(props.size || 56) / 2 + "px"};
  font-weight: bold;
  font-size: 20px;
  /* border: 1px solid grey; */

  cursor: pointer;
  &:after {
    visibility: ${(props) => (props.categoryVisible ? "visible" : "hidden")};
    opacity: ${(props) => (props.categoryVisible ? 1 : 0)};

    position: absolute;
    top: 12px;
    left: 76px;
    transition: all 0.5s ease-in-out;

    content: attr(data-theme);
  }
  &:hover {
    ${CircleItemNumber} {
      width: 100%;
      height: 100%;
      border: 1px solid grey;
      background-color: #f4f5f9;
      z-index: 100;
    }
  }

  transform: rotate(${(props) => props.rotation * 1 + "deg"})
    translate(${(props) => props.bigCircleSize / 2 + "px"})
    rotate(${(props) => props.rotation * -1 + "deg"});
`;
