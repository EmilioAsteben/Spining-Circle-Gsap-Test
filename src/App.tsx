import { use, useEffect, useRef, useState } from "react";
import "./App.css";
import "./styyles.scss";
import gsap from "gsap";
import { timeRanges, timeRangess } from "./lib/placeHolderData";
import { A, ANumber } from "./styled/styles";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { FreeMode, Navigation, Pagination, Scrollbar } from "swiper/modules";
import EventCard from "./components/eventCard/EventCard";
import CircleButtonWithArrow from "./components/CircleButtonWithArrow/CircleButtonWithArrow";
import SwitchSwiperPanel from "./components/SwitchSwiperPanel/SwitchSwiperPanel";

function App() {
  const firstRender = useRef(true);
  const [timeRange, setTimeRange] = useState(1);
  const [timetRangeCounter, setTimeRangeCounter] = useState({
    firstDate: timeRangess[0].startYear,
    secondDate: timeRangess[0].endYear,
  });
  const [swiperAndCategoryVisible, setSwiperAndCategoryVisible] =
    useState(true);

  const currentRotation = useRef(0);
  const previousTimeRange = useRef(0);

  useEffect(() => {
    const rotateSomething = (number: number) => {
      setSwiperAndCategoryVisible(false);
      const numberOfElements = timeRangess.length;

      const step: number = 360 / numberOfElements; //120 for 3 elements
      const left =
        (number - numberOfElements - 1) * step === -360
          ? 360
          : -(number - numberOfElements - 1) * step;
      const right = -(number - 1) * step;

      const spinDirection =
        Math.abs(currentRotation.current - left) <=
        Math.abs(currentRotation.current - right)
          ? "left"
          : "right";

      gsap.to(".circle-container", {
        // rotation: (number - 1) * step,
        rotation: spinDirection === "left" ? left : right,
        duration: 1,
        ease: "sine.in",

        onComplete: () => {
          setSwiperAndCategoryVisible(true);
        },
      });
      gsap.to(".element", {
        // rotation: (number - 1) * step,
        rotation: spinDirection === "left" ? -left : -right,
        duration: 1,
        ease: "sine.in",
      });
      currentRotation.current = spinDirection === "left" ? left : right;
    };

    if (!firstRender.current) {
      rotateSomething(timeRange);
    }

    previousTimeRange.current = timeRange;

    setTimeout(() => {
      if (firstRender.current) {
        firstRender.current = false;
      }
    }, 0);
  }, [timeRange]);

  useEffect(() => {
    const timeRangeCounterStateToCompare = {
      startYear: timeRangess[timeRange - 1].startYear,
      endYear: timeRangess[timeRange - 1].endYear,
    };

    const timeRangeCounterStateSame =
      timetRangeCounter.firstDate ===
        timeRangeCounterStateToCompare.startYear &&
      timetRangeCounter.secondDate === timeRangeCounterStateToCompare.endYear;

    if (!timeRangeCounterStateSame) {
      const intervalId = setInterval(() => {
        const timeRangeCounterChangeStepStartDate: number =
          timetRangeCounter.firstDate < timeRangeCounterStateToCompare.startYear
            ? 1
            : timetRangeCounter.firstDate ===
              timeRangeCounterStateToCompare.startYear
            ? 0
            : -1;
        const timeRangeCounterChangeStepSecondDate =
          timetRangeCounter.secondDate < timeRangeCounterStateToCompare.endYear
            ? 1
            : timetRangeCounter.secondDate ===
              timeRangeCounterStateToCompare.endYear
            ? 0
            : -1;
        setTimeRangeCounter((prev) => {
          return {
            firstDate:
              prev.firstDate !== timeRangeCounterStateToCompare.startYear
                ? prev.firstDate + timeRangeCounterChangeStepStartDate
                : prev.firstDate,
            secondDate:
              prev.secondDate !== timeRangeCounterStateToCompare.endYear
                ? prev.secondDate + timeRangeCounterChangeStepSecondDate
                : prev.secondDate,
          };
        });
      }, 50);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [timeRange, timetRangeCounter]);

  const switchSwiperPage = (prevOrNext: "prev" | "next") => {
    if (prevOrNext === "prev") {
      setTimeRange((prev: number) => {
        return prev - 1 !== 0 ? prev - 1 : prev;
      });
    }
    if (prevOrNext === "next") {
      setTimeRange((prev: number) => {
        return prev + 1 !== timeRangess.length + 1 ? prev + 1 : prev;
      });
    }
  };

  return (
    <>
      <div>
        <div>{timetRangeCounter.firstDate}</div>
        <div>{timetRangeCounter.secondDate}</div>
      </div>
      <div className="circle-container">
        {timeRangess.map((el, index) => {
          return (
            <div style={{ display: "flex" }}>
              <A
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
                <ANumber active={index === timeRange - 1}>{index + 1}</ANumber>
              </A>
            </div>
          );
        })}
      </div>
      <div style={{ color: "purple", fontSize: 40 }}>
        {swiperAndCategoryVisible ? "True" : "False"}
      </div>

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
            {timeRangess[timeRange - 1].events.map((el) => {
              return (
                <SwiperSlide>
                  <div style={{ width: "100%" }}>
                    {/* <div>{el.year}</div>
                <div>{el.event}</div> */}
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
    </>
  );
}

export default App;
