import styled from "styled-components";

export const A = styled.div<{
  rotation: number;
  bigCircleSize: number;
  size?: number;
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 50%;
  left: 50%;
  width: ${(props) => props.size || 56 + "px"};
  height: ${(props) => props.size || 56 + "px"};
  border-radius: 50%;
  margin: ${(props) => -(props.size || 56) / 2 + "px"};
  background-color: pink;

  transform: rotate(${(props) => props.rotation * 1 + "deg"})
    translate(${(props) => props.bigCircleSize / 2 + "px"})
    rotate(${(props) => props.rotation * -1 + "deg"});
`;
