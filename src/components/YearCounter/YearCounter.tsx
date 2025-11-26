import type { FC } from "react";
import { ColoredYearNumber, YearCounterContainer } from "./YearCounterStyled";

interface YearCounterProps {
  startYear: number;
  endYear: number;
}

const YearCounter: FC<YearCounterProps> = ({ startYear, endYear }) => {
  return (
    <YearCounterContainer>
      <ColoredYearNumber color="#5D5FEF">{startYear}</ColoredYearNumber>
      <ColoredYearNumber color="#EF5DA8">{endYear}</ColoredYearNumber>
    </YearCounterContainer>
  );
};
export default YearCounter;
