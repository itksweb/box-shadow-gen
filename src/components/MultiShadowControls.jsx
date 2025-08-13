import React from "react";

const MultiShadowControls = ({
  boxShadows,
  addBoxShadow,
  setIndex,
  removeBoxShadow,
  index,
}) => {
  return (
    <div className="mt-3 w-full flex flex-wrap gap-1">
      <button
        disabled={boxShadows > 3}
        type="button"
        className="text-[#8c0d0d] text-2xl not-disabled:cursor-pointer"
        onClick={addBoxShadow}
      >
        +
      </button>
      {boxShadows.map((item, i) => (
        <div
          key={i}
          className={`${
            i === index ? "bg-red-200" : "bg-red-50"
          } text-[11px] font-medium flex items-center gap-3 h-6 rounded-sm  px-1`}
        >
          <button
            type="button"
            className="cursor-pointer"
            onClick={() => setIndex(i)}
          >
            {`shad ${i + 1}`}
          </button>
          <button
            disabled={boxShadows.length < 2}
            type="button"
            className="not-disabled:cursor-pointer rounded-full size-4 not-disabled:hover:bg-red-900 not-disabled:hover:text-red-100 bg-red-100"
            onClick={() => removeBoxShadow(i)}
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
};

export default MultiShadowControls;
