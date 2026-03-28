import React from "react";
import BannerImage from "../../assets/banner-main.png";

const Banner = () => {
  return (
    <div>
      <div className="w-11/12 mx-auto bg-linear-to-r from-black to-pink-200 rounded-lg p-4 m-4">
        <div className="flex items-center justify-center">
          <img src={BannerImage} alt="" />
        </div>
        <div className="text-center space-y-6 my-4">
            <h1 className="text-white font-bold text-3xl text-center">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className="text-center text-white/65">Beyond Boundaries Beyond Limits</p>
            <button className="btn text-center">Claim Free Credit</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
