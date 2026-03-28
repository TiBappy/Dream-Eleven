import React, { use } from "react";
import AvailablePlayers from "../../components/AvailablePlayers/AvailablePlayers";

const Players = ({ playersPromise }) => {
  console.log(playersPromise);
  const Players = use(playersPromise);
  console.log(Players);
  return <div>Players{Players.length}
       <AvailablePlayers Players = {Players}></AvailablePlayers>
  </div>;
 
};

export default Players;
