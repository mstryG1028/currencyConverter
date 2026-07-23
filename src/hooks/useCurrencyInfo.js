
import { useEffect, useState } from "react";
import axios from "axios";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://open.er-api.com/v6/latest/${currency}`,
        );

        setData(res.data.rates);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
