import type { FC } from "react";
import { timeRangess } from "../../lib/placeHolderData";
import {
  CircleContainer,
  CircleItem,
  CircleItemNumber,
} from "./spiningCircleStyled";
import React from "react";

interface SpiningCircleProps {
  timeRange: number;
  swiperAndCategoryVisible: boolean;
  setTimeRange: (number: number) => void;
}

const SpiningCircle: FC<SpiningCircleProps> = ({
  timeRange,
  swiperAndCategoryVisible,
  setTimeRange,
}) => {
  return (
    // <div className="circle-container">
    <CircleContainer
      className="circle-container"
      circleSize={530}
    >
      {timeRangess.map((el, index) => {
        return (
          <CircleItem
            active={index === timeRange - 1}
            categoryVisible={
              index === timeRange - 1 && swiperAndCategoryVisible
            }
            data-theme={el.category}
            className="element"
            onClick={() => {
              setTimeRange(index + 1);
            }}
            // style={{
            //   backgroundColor: index === timeRange - 1 ? "red" : "pink",
            // }}
            rotation={(360 / timeRangess.length) * index - 60}
            bigCircleSize={530}
          >
            <CircleItemNumber active={index === timeRange - 1}>
              {index + 1}
            </CircleItemNumber>
          </CircleItem>
        );
      })}
    </CircleContainer>
  );
};
export default React.memo(SpiningCircle);
