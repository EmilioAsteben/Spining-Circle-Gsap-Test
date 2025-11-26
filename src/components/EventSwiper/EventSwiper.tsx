import { type FC, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination, Navigation } from "swiper/modules";

import { timeRangess } from "../../lib/placeHolderData";
import EventCard from "../EventCard/EventCard";
import CircleButtonWithArrow from "../CircleButtonWithArrow/CircleButtonWithArrow";
import SwitchSwiperPanel from "../SwitchSwiperPanel/SwitchSwiperPanel";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { EventSwiperContainer } from "./eventSwiperStyled";
import React from "react";

interface EventSwiperProps {
  swiperAndCategoryVisible: boolean;
  timeRange: number;
  switchSwiperPage: (prevOrNext: "prev" | "next") => void;
}

const EventSwiper: FC<EventSwiperProps> = ({
  swiperAndCategoryVisible,
  timeRange,
  switchSwiperPage,
}) => {
  const [events, setEvents] = useState(timeRangess[timeRange - 1].events);

  useEffect(() => {
    setTimeout(() => {
      setEvents(timeRangess[timeRange - 1].events);
    }, 500);
  }, [timeRange]);
  return (
    <EventSwiperContainer>
      <SwitchSwiperPanel
        pagesCounter={`${timeRange}/ ${timeRangess.length}`}
        SwitchSwiperPage={switchSwiperPage}
      ></SwitchSwiperPanel>
      <div style={{ display: "flex", width: "100%", alignItems: "center" }}>
        <div style={{}}>
          <CircleButtonWithArrow
            className="prevButton"
            size={40}
            marginRight={15}
            arrowSize={15}
            arrowColor="grey"
            borderColor="gray"
            rotateLeft
            boxShadow
          ></CircleButtonWithArrow>
        </div>
        <div
          style={{
            width: "100%",
            opacity: swiperAndCategoryVisible ? 1 : 0,
            transition: "opacity 0.5s ease-in-out",
          }}
        >
          <Swiper
            slidesOffsetAfter={50}
            spaceBetween={200}
            freeMode={true}
            navigation={{ prevEl: ".prevButton", nextEl: ".nextButton" }}
            slidesPerView={3.5}
            centeredSlidesBounds={true}
            modules={[FreeMode, Pagination, Navigation]}
          >
            {events.map((el) => {
              return (
                <SwiperSlide>
                  <div>
                    <EventCard
                      year={el.year}
                      event={el.event}
                    ></EventCard>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        <div style={{}}>
          <CircleButtonWithArrow
            marginLeft={15}
            className="nextButton"
            size={40}
            arrowSize={15}
            arrowColor="grey"
            borderColor="grey"
            boxShadow
          ></CircleButtonWithArrow>
        </div>
      </div>
    </EventSwiperContainer>
  );
};
export default React.memo(EventSwiper);
