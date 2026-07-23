import React from "react";

function ConvertButton({ from, to, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        w-full
        rounded-lg
        bg-gradient-to-r
        from-blue-600
        to-blue-500
        py-1
        text-base
        font-semibold
        text-white
        transition
        duration-200
        hover:from-blue-700
        hover:to-blue-600
        active:scale-[0.98]
        focus:outline-none
        focus:ring-2
        focus:ring-blue-300
      "
    >
      Convert {from} to {to}
    </button>
  );
}

export default ConvertButton;