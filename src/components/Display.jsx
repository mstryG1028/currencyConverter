import React from "react";

function Display({ from, amount, to, convertedAmount }) {
  return (
    <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-md">
      <div className="text-center">
        <h2 className="mt-2 text-4xl font-bold text-blue-600">
          {Number(convertedAmount).toFixed(2)}
        </h2>

        <div className="mt-4 h-px bg-slate-300"></div>

        <p className="mt-4 text-lg text-gray-700">
          <span className="font-semibold">{amount}</span>{" "}
          <span className="font-medium">{from}</span>
          <span className="mx-2 text-gray-400">→</span>
          <span className="font-semibold text-blue-600">
            {Number(convertedAmount).toFixed(2)}
          </span>{" "}
          <span className="font-medium">{to}</span>
        </p>
      </div>
    </div>
  );
}

export default Display;
