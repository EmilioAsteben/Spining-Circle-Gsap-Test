import styled from "styled-components";

export const HistoricalDatesBlockContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: end;
  height: 1080px;

  border-left: 1px solid grey;
  border-right: 1px solid grey;
`;

export const VerticalLine = styled.div`
  position: absolute;
  left: 50%;
  width: 1px;
  height: 100%;
  background-color: black;
`;

export const HorizontalLine = styled.div`
  position: absolute;
  top: 45.8%;
  width: 100%;
  height: 1px;
  background-color: black;
`;
