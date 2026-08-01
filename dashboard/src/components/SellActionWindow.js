 import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./SellActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [holdings, setHoldings] = useState([]);

  const { closeSellWindow } = useContext(GeneralContext);

  // Fetch holdings from backend
  useEffect(() => {
    axios
      .get("http://localhost:3002/holdings")
      .then((res) => setHoldings(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSellClick = async () => {
    // find stock in holdings
    const stock = holdings.find((item) => item.name === uid);

    // validation checks
    if (!stock) {
      alert("You don't own this stock!");
      return;
    }

    if (stockQuantity > stock.qty) {
      alert("Not enough stock to sell!");
      return;
    }

    if (stockQuantity <= 0 || stockPrice <= 0) {
      alert("Invalid input!");
      return;
    }

    try {
      await axios.post("http://localhost:3002/newOrder", {
        name: uid,
        qty: stockQuantity,
        price: stockPrice,
        mode: "SELL",
      });

      alert("Sell order placed!");
      closeSellWindow();
    } catch (error) {
      console.error(error);
      alert("Sell failed!");
    }
  };

  return (
    <div className="container" id="sell-window">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(Number(e.target.value))}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              step="0.05"
              value={stockPrice}
              onChange={(e) => setStockPrice(Number(e.target.value))}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>
          Margin required ₹{(stockQuantity * stockPrice).toFixed(2)}
        </span>

        <div>
          <button className="btn btn-red" onClick={handleSellClick}>
            Sell
          </button>

          <button className="btn btn-grey" onClick={closeSellWindow}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;