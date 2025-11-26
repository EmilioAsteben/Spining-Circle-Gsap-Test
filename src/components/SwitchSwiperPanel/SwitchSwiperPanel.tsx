import type { FC } from "react";
import {
  PageCounterHeader,
  SwitchSwiperButtonsContainer,
  SwitchSwiperPanelConttainer,
} from "./switchSwiperPanelStyled";
import CircleButtonWithArrow from "../CircleButtonWithArrow/CircleButtonWithArrow";

interface SwitchSwiperPanelProps {
  pagesCounter: string;
  SwitchSwiperPage: (prevOrNext: "prev" | "next") => void;
}

const SwitchSwiperPanel: FC<SwitchSwiperPanelProps> = ({
  pagesCounter,
  SwitchSwiperPage,
}) => {
  return (
    <SwitchSwiperPanelConttainer>
      <PageCounterHeader>{pagesCounter}</PageCounterHeader>
      <SwitchSwiperButtonsContainer>
        <CircleButtonWithArrow
          onClick={() => {
            SwitchSwiperPage("prev");
          }}
          border
          borderColor="#42567A"
          size={50}
          arrowSize={15}
          arrowColor="#42567A"
          rotateLeft
          hoverBackgroundColor="white"
        ></CircleButtonWithArrow>
        <CircleButtonWithArrow
          onClick={() => {
            SwitchSwiperPage("next");
          }}
          border
          borderColor="#42567A"
          size={50}
          arrowSize={15}
          arrowColor="#42567A"
          hoverBackgroundColor="white"
        ></CircleButtonWithArrow>
      </SwitchSwiperButtonsContainer>
    </SwitchSwiperPanelConttainer>
  );
};
export default SwitchSwiperPanel;
