import axios from "axios";
import React from "react";
import { useNavigate } from "react-router";

export default function CoinCard({ coin }) {
  const navigate = useNavigate();
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `https://api.p2.lc2s6.foxhub.space/usercoins/${coin.id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      navigate("/my-coin");
    } catch (error) {
      console.log(error, "Error Add Coin");
    }
  };

  return (
    <div className="card bg-secondary-subtle" style={{ width: "18rem" }}>
      <img src={coin.logo} className="card-img-top" alt="coin" />
      <div className="card-body">
        <p className="text-center text-success">{coin.symbol}</p>
        <h5 className="card-title text-center">{coin.name}</h5>
        <p className="card-text">{coin.description}</p>
      </div>
      <button onClick={handleAdd} className="btn btn-primary m-2 w-50 mx-auto">
        Add
      </button>
    </div>
  );
}
