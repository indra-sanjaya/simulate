import axios from "axios";
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CoinCard from "../components/CoinCard";

export default function HomePage() {
  const [coins, setCoins] = useState([]);

  async function fetchCoins() {
    try {
      const response = await axios.get(
        "https://api.p2.lc2s6.foxhub.space/coins",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setCoins(response.data);
    } catch (error) {
      console.log(error, "Error Fetch Coins");
    }
  }
  useEffect(() => {
    fetchCoins();
  }, []);
  console.log(coins, "<<< ini semua coins");

  return (
    <div>
      <Navbar />
      <div className="container d-flex flex-wrap gap-4 my-5">
        {coins.map((coin) => (
          <CoinCard key={coin.id} coin={coin} />
        ))}
      </div>
    </div>
  );
}
