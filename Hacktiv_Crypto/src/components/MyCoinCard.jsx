import React from "react";
import { Link } from "react-router";

export default function MyCoinCard({ coin, onDelete }) {
  return (
    <div className="card bg-secondary-subtle" style={{ width: "18rem" }}>
      <img src={coin.Coin.logo} className="card-img-top" alt="coin" />
      <div className="card-body">
        <p className="text-center text-success">{coin.Coin.symbol}</p>
        <h5 className="card-title text-center">{coin.Coin.name}</h5>
        <p className="card-text">{coin.quantity}</p>
        <Link
          to={`/update-my-coin${coin.id}`}
          className="btn btn-warning m-2 w-50 mx-auto"
        >
          Update
        </Link>
        <button
          onClick={() => onDelete(coin.id)}
          className="btn btn-warning m-2 w-50 mx-auto"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
