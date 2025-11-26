import type { FC } from "react";
import { timeRangess } from "../../lib/placeHolderData";
import { CircleItem, CircleItemNumber } from "../../styled/styles";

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
    <div className="circle-container">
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
    </div>
  );
};
export default SpiningCircle;
