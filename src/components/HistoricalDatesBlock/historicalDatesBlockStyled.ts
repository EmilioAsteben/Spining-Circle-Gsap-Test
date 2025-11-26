import styled from "styled-components";

export const HistoricalDatesBlockContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: end;
  height: 1080px;

  border-left: 1px solid rgba(48, 62, 88, 0.1);
  border-right: 1px solid rgba(48, 62, 88, 0.1);
`;

export const VerticalLine = styled.div`
  position: absolute;
  left: 50%;
  width: 1px;
  height: 100%;
  background-color: rgba(48, 62, 88, 0.1);
`;

export const HorizontalLine = styled.div`
  position: absolute;
  top: 45.8%;
  width: 100%;
  height: 1px;
  background-color: rgba(48, 62, 88, 0.1);
`;
