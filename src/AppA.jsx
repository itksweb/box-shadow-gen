import { useEffect, useState } from "react";

export const ShadowControl = ({
  label,
  type,
  id,
  value,
  setBoxShadowData,
  cls,
  min,
  max,
}) => {
  const [inputValue, setInputValue] = useState("" || false);

  useEffect(() => setInputValue(value), []);
  const handleInputChange = (e) => {
    setInputValue(e.target.type === "checkbox" ? !inputValue : e.target.value);
  };

  useEffect(() => {
    if (
      inputValue !== undefined ||
      inputValue !== null ||
      inputValue !== value
    ) {
      setBoxShadowData({ [id]: inputValue });
    }
  }, [inputValue]);

  return (
    <div className="w-full grid grid-cols-2">
      <label htmlFor={id}>{label}</label>
      <input
        className={`${cls ? cls : ""}`}
        type={type}
        name={id}
        id={id}
        value={value}
        onChange={handleInputChange}
        min={min ? min : undefined}
        max={max ? max : undefined}
      />
    </div>
  );
};

const BoxShadowInputs = ({ boxShadowData, setBoxShadowData }) => {
  const { xOffset, yOffset, shadowColor, spread, blur, inset } = boxShadowData;

  const handleInputChange = (e) => {
    const { id, value, type } = e.target;
    setBoxShadowData((prev) => {
      if (type === "checkbox") {
        return { ...prev, inset: !value };
      }
      return { ...prev, [id]: value };
    });
  };

  return (
    <>
      <div className="w-full grid grid-cols-2">
        <label htmlFor="xOffset" className="">
          Horizontal shadow
        </label>
        <input
          className=""
          type="range"
          name="xOffset"
          id="xOffset"
          min="-50"
          max="50"
          value={xOffset}
          onChange={handleInputChange}
        />
      </div>
      <div className="w-full grid grid-cols-2">
        <label htmlFor="yOffset" className="">
          Vertical shadow
        </label>
        <input
          className=""
          type="range"
          name="yOffset"
          id="yOffset"
          min="-50"
          max="50"
          value={yOffset}
          onChange={handleInputChange}
        />
      </div>
      <div className="w-full grid grid-cols-2">
        <label htmlFor="blur">Blur</label>
        <input
          type="range"
          name="blur"
          id="blur"
          min="0"
          max="50"
          value={blur}
          onChange={handleInputChange}
        />
      </div>
      <div className="w-full grid grid-cols-2">
        <label htmlFor="spread">Spread</label>
        <input
          type="range"
          name="spread"
          id="spread"
          min="0"
          max="20"
          value={spread}
          onChange={handleInputChange}
        />
      </div>

      <ShadowControl
        label="Shadow color"
        id="shadowColor"
        value={shadowColor}
        type="color"
        setBoxShadowData={setBoxShadowData}
      />
      <ShadowControl
        label="inset or outset"
        id="inset"
        value={inset}
        type="checkbox"
        setBoxShadowData={setBoxShadowData}
      />
    </>
  );
};

const App = () => {
  const [multi, setMulti] = useState(false);
  const [copied, setCopied] = useState("");
  const [shadows, setShadows] = useState([]);
  const [boxShadowData, setBoxShadowData] = useState({
    xOffset: "0",
    yOffset: "0",
    shadowColor: "#000000",
    spread: "0",
    blur: "0",
    inset: false,
  });

  useEffect(() => {}, [boxShadowData]);

  const handleCopy = () => {
    setCopied(shadowStyle.boxShadow);
    navigator.clipboard.writeText(shadowStyle.boxShadow);
    setTimeout(() => setCopied(""), 3000);
  };

  // const updateBoxShadows = (index) => {};

  const { xOffset, yOffset, shadowColor, spread, blur, inset } = boxShadowData;

  const shadowStyle = {
    boxShadow: `${
      inset ? "inset " : ""
    }${xOffset}px ${yOffset}px ${blur}px ${spread}px ${shadowColor}`,
  };

  return (
    <div className="bg-white min-h-[500px] w-[400px] rounded-lg cont flex justify-center items-center flex-col gap-y-10 py-10 ">
      <div
        className="box size-25 border-2 border-black "
        style={shadowStyle}
      ></div>
      <div className="flex justify-center items-center flex-col gap-y-1 w-[330px]  ">
        <BoxShadowInputs
          boxShadowData={boxShadowData}
          setBoxShadowData={setBoxShadowData}
        />

        <textarea
          className="border p-2 w-full rounded-xs "
          name="codeHoloder"
          id="codeHoloder"
          readOnly
          value={shadowStyle.boxShadow}
        />
        <button
          type="button"
          className="w-full bg-amber-700 p-2"
          onClick={handleCopy}
        >
          {copied ? "copied" : "copy"}
        </button>
      </div>
    </div>
  );
};

export default App;
