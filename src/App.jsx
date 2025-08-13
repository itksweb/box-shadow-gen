import { useEffect, useState } from "react";
import { BoxShadowInputs } from "./components/BoxShadowControls";
import BoxShadowCode from "./components/BoxShadowCode";
import MultiShadowControls from "./components/MultiShadowControls";
import Shape from "./components/Shape";

const App = () => {
  const [index, setIndex] = useState(0);

  const [readyStyle, setReadyStyle] = useState({ boxShadow: "" });
  const [boxShadows, setBoxShadows] = useState([
    {
      xOffset: 0,
      yOffset: 0,
      shadowColor: "#30e855",
      spread: 2,
      blur: 8,
      inset: false,
    },
  ]);

  const addBoxShadow = () => {
    if (boxShadows.length < 4) {
      const ind = boxShadows.length;
      setBoxShadows((prev) => [
        ...prev,
        {
          xOffset: 0,
          yOffset: 0,
          shadowColor: "#3046e8",
          spread: 2,
          blur: 8,
          inset: false,
        },
      ]);
      setIndex(ind);
    }
  };

  const removeBoxShadow = (ind) => {
    setBoxShadows((prev) => prev.filter((item, i) => i !== ind));
    setIndex(0);
  };

  const updateBoxShadows = (obj) => {
    setBoxShadows((prev) => {
      let arr = [...prev];
      arr[index] = { ...arr[index], ...obj };
      return arr;
    });
  };
  // generate the boxShadow CSS code from my boxShadows array
  useEffect(() => {
    if (boxShadows.length) {
      let tt = boxShadows
        .map((it) => {
          const { xOffset, yOffset, shadowColor, spread, blur, inset } = it;
          const str = `${
            inset ? "inset " : ""
          }${xOffset}px ${yOffset}px ${blur}px ${spread}px ${shadowColor}`;
          return str;
        })
        .join(", ");
      setReadyStyle((prev) => {
        return { ...prev, boxShadow: tt };
      });
    }
  }, [boxShadows]);

  return (
    <div className="bg-white min-h-[500px] w-[400px] rounded-lg cont flex justify-center items-center flex-col gap-y-10 py-10 ">
      <Shape readyStyle={readyStyle} setReadyStyle={setReadyStyle} />
      <div className="flex justify-center items-center flex-col gap-y-1 w-[330px]  ">
        {boxShadows[index] ? (
          <BoxShadowInputs
            boxShadowData={boxShadows[index]}
            updateBoxShadows={updateBoxShadows}
          />
        ) : (
          <></>
        )}
        <MultiShadowControls
          boxShadows={boxShadows}
          addBoxShadow={addBoxShadow}
          index={index}
          setIndex={setIndex}
          removeBoxShadow={removeBoxShadow}
        />
        <BoxShadowCode readyStyle={readyStyle} />
      </div>
    </div>
  );
};

export default App;
