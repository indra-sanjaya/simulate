import axios from "axios";
import React, { useEffect, useState } from "react";
import MyCoinCard from "../components/MyCoinCard";

export default function MyCoinsPage() {
  const [myCoins, setMyCoins] = useState([]);

  async function fetchCoins() {
    try {
      const response = await axios.get(
        "https://api.p2.lc2s6.foxhub.space/usercoins",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setMyCoins(response.data);
    } catch (error) {
      console.log(error, "error fetch my coin");
    }
  }

  useEffect(() => {
    fetchCoins();
  }, []);
  console.log(myCoins, "ini my coins");

  const handleDelete = async (id) => {
    await axios.delete(`https://api.p2.lc2s6.foxhub.space/login${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  };

  return (
    <div>
      <Navbar />
      <div className="container d-flex flex-wrap gap-4 my-5">
        {myCoins.map((coin) => (
          <MyCoinCard key={coin.Coin.id} coin={coin} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
