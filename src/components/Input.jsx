import React from "react";

function Input({
  text,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency,
}) {
  return (
    <div className="w-full rounded-xl bg-slate-50 border border-slate-200 shadow-md p-5 transition duration-300 hover:shadow-lg">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{text}</span>

        <span className="text-sm font-medium text-gray-500">Currency Type</span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 md:flex-row">
        {/* Amount */}
        <input
          type="number"
          value={amount}
          onChange={(e) => onAmountChange?.(Number(e.target.value))}
          placeholder="0.0"
          className="
            flex-1
            rounded-lg
            border
            border-slate-300
            bg-white
            px-2
            py-1
            text-2xl
            font-semibold
            text-gray-700
            placeholder:text-gray-400
            outline-none
            transition
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-200
          "
        />

        {/* Currency */}
        <select
          value={selectCurrency}
          onChange={(e) => onCurrencyChange?.(e.target.value)}
          className="
            w-full
            md:w-40
            rounded-lg
            border
            border-slate-300
            bg-white
            px-2
            py-1
            text-gray-700
            font-medium
            outline-none
            transition
            cursor-pointer
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-200
          "
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Input;
