import styled from "styled-components";

export const A = styled.div<{ rotation: number; circleSize: number }>`
  display: block;
  position: absolute;
  top: 50%;
  left: 50%;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin: ${-40 / 2 + "px"};
  background-color: pink;

  transform: rotate(${(props) => props.rotation * 1 + "deg"})
    translate(${(props) => props.circleSize / 2 + "px"})
    rotate(${(props) => props.rotation * -1 + "deg"});
`;
