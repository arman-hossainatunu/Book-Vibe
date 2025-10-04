import React from "react";
import bannerImg from "../assets/BannerBook.png";

const Banner = () => {
  return (
    <div className="bg-gray-100 px-5 py-[60px] rounded-3xl my-5 lg:flex justify-between items-center">
      <div className="text-center">
        <p className="banner py-6 font-bold text-[56px]">
          Books to freshen up your bookshelf
        </p>
        <button className="btn bg-[#23BE0A] text-white">View The List</button>
      </div>
      <img src={bannerImg} className="mx-auto rounded-lg " />
    </div>
  );
};

export default Banner;
