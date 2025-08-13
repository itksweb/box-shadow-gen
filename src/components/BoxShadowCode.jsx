import React, { useState } from "react";

const BoxShadowCode = ({ readyStyle }) => {
  const [copied, setCopied] = useState("");
  const handleCopy = () => {
    setCopied(readyStyle.boxShadow);
    navigator.clipboard.writeText(readyStyle.boxShadow);
    setTimeout(() => setCopied(""), 3000);
  };
  return (
    <>
      <textarea
        className="border p-2 w-full mt-3.5 rounded-sm "
        name="codeHoloder"
        id="codeHoloder"
        readOnly
        value={readyStyle.boxShadow}
      />
      <button
        type="button"
        className="w-full bg-[#8c0d0d] text-white p-2 rounded-sm cursor-pointer"
        onClick={handleCopy}
      >
        {copied ? "copied" : "copy"}
      </button>
    </>
  );
};

export default BoxShadowCode;
