import styled from "styled-components";

export const YearCounterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 725px;
  height: 160px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -80%);
`;

export const ColoredYearNumber = styled.div<{ color?: string }>`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 140px;
  font-weight: bold;
  color: ${(props) => props.color || ""};
`;
