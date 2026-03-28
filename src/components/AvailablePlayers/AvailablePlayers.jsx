import React from "react";
import UserImage from "../../assets/user 1.png";
import { FaFlag } from "react-icons/fa";

const AvailablePlayers = ({ Players }) => {
  console.log(Players, "Playesr");
  return (
    <div className="w-11/12 mx-auto grid sm:grid-cols-1 lg:grid-cols-3 gap-4">
      {Players.map((player) => {
        console.log(player, "Bappy");
        return (
          <div className="card bg-base-100 shadow-sm">
            <figure>
              <img
                src={player.image}
                alt="Shoes"
              />
            </figure>
            <div className="card-body">
              <div className="flex gap-6 items-center">
                <img className="w-7 h-7" src={UserImage} alt="" />
                <h2 className="card-title">{player.name}</h2>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FaFlag />
                  <p>{player.country}</p>
                </div>
                <div>
                  <button className="btn btn-ghost">{player.role}</button>
                </div>
              </div>

              <div className="divider"></div>
              <div>
                <h2 className="font-semibold">{player.overallRating}</h2>
              </div>
              <div className="flex justify-between items-center">
                <p className="font-semibold">{player.battingStyle}</p>
                <p className="font-semibold text-right">{player.bowlingStyle}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="font-semibold">$ {player.price}</p>
                <button className="btn btn-ghost">Choose Player</button>
              </div>
            </div>
          </div>
        );
      })}
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <div className="flex gap-6 items-center">
            <img className="w-7 h-7" src={UserImage} alt="" />
            <h2 className="card-title">Card Title</h2>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <FaFlag />
              <p>Country</p>
            </div>
            <div>
              <button className="btn btn-ghost">All Rounder</button>
            </div>
          </div>

          <div className="divider"></div>
          <div>
            <h2 className="font-semibold">Ratings</h2>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-semibold">Left handed bat</p>
            <p className="font-semibold">Left hnaded Bowl</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-semibold">$ Price</p>
            <button className="btn btn-ghost">Choose Player</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayers;
