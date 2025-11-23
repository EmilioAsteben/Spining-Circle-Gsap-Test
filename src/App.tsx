import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./styyles.scss";
import gsap from "gsap";
import { timeRanges } from "./lib/placeHolderData";

function App() {
  const [page, setPage] = useState(0);
  const currentRotation = useRef(0);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--numberOfElements",
      timeRanges.length
    );
  }, []);

  // const rotateSomething = (deg: number) => {
  //   const numberOfElements = timeRanges.length;

  //   const spinDirection: "left" | "right" =
  //     Math.abs(
  //       currentRotation.current - (deg - 1) * (360 / numberOfElements)
  //     ) >= 180
  //       ? "left"
  //       : "right";
  //   const rotateLeft: number =
  //     (deg - numberOfElements - 1) * (360 / numberOfElements) === -360
  //       ? 360
  //       : (deg - numberOfElements - 1) * (360 / numberOfElements);
  //   const rotateRight: number = (deg - 1) * (360 / numberOfElements);
  //   const rotationDegrees: number =
  //     spinDirection === "left"
  //       ? (deg - numberOfElements - 1) * (360 / numberOfElements)
  //       : rotateRight;
  //   console.log((deg - numberOfElements - 1) * (360 / numberOfElements), "1");
  //   console.log((deg - 1) * (360 / numberOfElements), "2");
  //   console.log(currentRotation.current, "current");
  //   gsap.to(".circle-container", {
  //     // rotation: (deg - numberOfElements - 1) * (360 / numberOfElements),
  //     rotation: rotationDegrees,
  //     // rotation: (deg - 1) * (360 / numberOfElements),
  //     duration: 1,
  //     ease: "sine.in",
  //   });
  //   currentRotation.current = rotationDegrees;

  //   // gsap.to(".circle-container", {
  //   //   rotation: deg,
  //   //   duration: 1,
  //   //   ease: "sine.in",
  //   // });
  // };

  const rotateSomething = (number: number) => {
    const numberOfElements = timeRanges.length;

    const step: number = 360 / timeRanges.length; //120 for 3 elements
    const left =
      (number - numberOfElements - 1) * step === -360
        ? 360
        : (number - numberOfElements - 1) * step;
    const right = (number - 1) * step;
    const a = currentRotation.current;
    console.log(left, "left");
    console.log(right, "right");
    console.log(a, "current");
    console.log(Math.abs(currentRotation.current - left), "left abs");
    console.log(Math.abs(currentRotation.current - right), "right abs");
    const position: number =
      currentRotation.current === 0 ? 1 : currentRotation.current / step;

    const half: number = timeRanges.length / 2;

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
    });
    currentRotation.current = spinDirection === "left" ? left : right;
  };
  const customStyles = {
    "--variablee": "6",
  };
  return (
    <>
      <div
        style={customStyles as React.CSSProperties}
        className="circle-container"
      >
        {timeRanges.map((el) => {
          return (
            <div
              data-integer={el}
              className="element"
              onClick={() => {
                rotateSomething(el);
              }}
            >
              {el}
            </div>
          );
        })}
      </div>

      <div className="pages">
        <div
          className="page"
          onClick={() => {
            setPage(1);
          }}
        >
          1
        </div>
        <div
          className="page"
          onClick={() => {
            setPage(2);
          }}
        >
          2
        </div>
        <div
          className="page"
          onClick={() => {
            setPage(3);
          }}
        >
          3
        </div>
        <div
          className="page"
          onClick={() => {
            setPage(4);
          }}
        >
          4
        </div>
        <div
          className="page"
          onClick={() => {
            setPage(5);
          }}
        >
          5
        </div>
        <div
          className="page"
          onClick={() => {
            setPage(6);
          }}
        >
          6
        </div>
      </div>
    </>
  );
}

export default App;

{
  /* <div
          onClick={() => {
            currentRotation.current <= 0
              ? rotateSomething(-60)
              : rotateSomething(300);
            currentRotation.current =
              currentRotation.current <= 0
                ? -60
                : (currentRotation.current = 300);
          }}
          className="element"
          style={{ backgroundColor: "red" }}
        >
          1
        </div>
        <div
          onClick={() => {
            currentRotation.current <= 0
              ? rotateSomething(-120)
              : rotateSomething(240);
            currentRotation.current =
              currentRotation.current <= 0
                ? -60
                : (currentRotation.current = 300);
          }}
          className="element"
          style={{ backgroundColor: "pink" }}
        >
          2
        </div>
        <div
          onClick={() => {
            currentRotation.current <= 0
              ? rotateSomething(-180)
              : rotateSomething(180);
            currentRotation.current =
              currentRotation.current <= 0
                ? -180
                : (currentRotation.current = 180);
          }}
          className="element"
          style={{ backgroundColor: "blue" }}
        >
          3
        </div>
        <div
          onClick={() => {
            currentRotation.current <= 0
              ? rotateSomething(-240)
              : rotateSomething(120);
            currentRotation.current =
              currentRotation.current <= 0
                ? -240
                : (currentRotation.current = 120);
          }}
          className="element"
          style={{ backgroundColor: "purple" }}
        >
          4
        </div>
        <div
          onClick={() => {
            currentRotation.current <= 0
              ? rotateSomething(60)
              : rotateSomething(-300);
            currentRotation.current =
              currentRotation.current <= 0
                ? -300
                : (currentRotation.current = 60);
          }}
          className="element"
          style={{ backgroundColor: "coral" }}
        >
          5
        </div>
        <div
          onClick={() => {
            currentRotation.current <= 0
              ? rotateSomething(0)
              : rotateSomething(0);
            currentRotation.current = 0;
          }}
          className="element"
          style={{ backgroundColor: "yellow" }}
        >
          6
        </div> */
}
