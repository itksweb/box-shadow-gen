export const BoxShadowInputs = ({ boxShadowData, updateBoxShadows }) => {
  const { xOffset, yOffset, shadowColor, spread, blur, inset } = boxShadowData;

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    updateBoxShadows({ [id]: id === "inset" ? !inset : value });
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
      <div className="w-full grid grid-cols-2">
        <label htmlFor="shadowColor">Shadow color</label>
        <input
          type="color"
          name="shadowColor"
          id="shadowColor"
          value={shadowColor}
          onChange={handleInputChange}
        />
      </div>
      <div className="w-full grid grid-cols-2">
        <label htmlFor="inset">Inset or outset</label>
        <input
          type="checkbox"
          name="inset"
          id="inset"
          checked={inset}
          onChange={handleInputChange}
        />
      </div>
    </>
  );
};
