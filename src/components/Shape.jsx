import React, { useEffect, useState } from "react";

const Shape = ({ readyStyle, setReadyStyle }) => {
  const [circ, setCirc] = useState(false);
  const circular = { borderRadius: "calc(infinity * 1px)" };
  const undoCirc = () => {
    let prevStyle = { ...readyStyle };
    delete prevStyle.borderRadius;
    setReadyStyle(prevStyle);
  };

  const chaaa = (e) => {
    if (circ) {
      setCirc(false);
      undoCirc();
      return;
    }
    if (!circ) {
      setCirc(true);
      setReadyStyle((prev) => {
        return { ...prev, ...circular };
      });
      return;
    }
  };
  //   useEffect(() => {
  //     const undoCirc = () => {
  //       let prevStyle = { ...readyStyle };
  //       delete prevStyle.borderRadius;
  //       setReadyStyle(prevStyle);
  //     };
  //     circ
  //       ? undoCirc()
  //       : setReadyStyle((prev) => {
  //           return { ...prev, ...circular };
  //         });
  //   }, [circ]);
  return (
    <>
      <div className="">
        <label htmlFor="">make this shape a {circ ? "box" : "circle"}</label>
        <input
          type="checkbox"
          name="circlular"
          id="circlular"
          checked={circ}
          onChange={chaaa}
        />
      </div>
      <div
        className="box size-25 border border-black "
        style={readyStyle}
      ></div>
    </>
  );
};

export default Shape;
