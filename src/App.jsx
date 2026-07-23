import { useState } from "react";
import Input from "./components/Input";
import Display from "./components/Display";
import ConvertButton from "./components/ConvertButton";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";

const DEFAULT_FROM = "USD";
const DEFAULT_TO = "INR";

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [from, setFrom] = useState(DEFAULT_FROM);
  const [to, setTo] = useState(DEFAULT_TO);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const convert = () => {
    if (!currencyInfo[to]) return;
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
  };

  const swap = () => {
    const currentFrom = from;
    const currentAmount = amount;

    setFrom(to);
    setTo(currentFrom);

    setAmount(convertedAmount);
    setConvertedAmount(currentAmount);
  };

  const reset = () => {
    setAmount(0);
    setConvertedAmount(0);
    setFrom(DEFAULT_FROM);
    setTo(DEFAULT_TO);
  };

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-[#07153F]
      via-[#0A2C70]
      to-[#07153F]
      px-2
     
    "
    >
      <div
        className="
        w-full
        max-w-2xl
        rounded-xl
        border
        border-white/30
        bg-white/20
        backdrop-blur-sm
        shadow-2xl
        p-6
      "
      >
        <h1 className="text-center text-3xl font-bold text-white mb-6">
          Currency Converter
        </h1>

        <Display
          amount={amount}
          from={from}
          to={to}
          convertedAmount={convertedAmount}
        />

        <div className="mt-5 space-y-4">
          <Input
            text="From"
            amount={amount}
            currencyOptions={options}
            selectCurrency={from}
            onCurrencyChange={setFrom}
            onAmountChange={setAmount}
          />

          <div className="flex justify-center">
            <button
              type="button"
              onClick={swap}
              className="
                -my-2
                rounded-md
                bg-blue-600
                px-5
                py-2
                text-white
                shadow
                transition
                hover:bg-blue-700
              "
            >
              Swap
            </button>
          </div>

          <Input
            text="To"
            amount={convertedAmount}
            currencyOptions={options}
            selectCurrency={to}
            onCurrencyChange={setTo}
          />

          <div className="grid gap-3 md:grid-cols-2">
            <ConvertButton from={from} to={to} onClick={convert} />

            <button
              type="button"
              onClick={reset}
              className="
                rounded-lg
                border
                border-red-500
                py-2
                font-semibold
                text-red-500
                transition
                hover:bg-red-500
                hover:text-white
              "
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
