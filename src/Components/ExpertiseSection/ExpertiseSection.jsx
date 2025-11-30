import React from 'react';
import ExpertImg from './ExpertImages/ExpertImg.png'; 
import ExpertIcon from './ExpertImages/experticon.png';

const ExpertiseSection = () => {
  return (
    <div className="bg-[#1F4B43] m-4 py-12 sm:py-16 px-8 sm:px-6 lg:px-8 font-inter rounded-2xl">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-12 sm:mb-16">
          <div className="relative md:col-span-1 rounded-xl overflow-hidden flex justify-center">
            <img
              src={ExpertImg}
              alt="Real Estate Agents helping clients"
              className="w-full h-auto lg:p-5 md:p-12 md:-mb-12 md:-mt-6 sm:p-10 xl:p-0 -mb-6 object-cover rounded-2xl"
            />
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-lg p-3 sm:p-4  flex items-center space-x-2">
              <img className="w-30 lg:w-34 lg:ml-3 lg:mt-0 sm:ml-14 sm:mt-12 xl:mt-0 xl:ml-0 md:50 sm:w-46 flex-shrink-0" src={ExpertIcon} alt="Clients Icon" />
            </div>
          </div>
          <div className="md:col-span-1 text-white md:ml-10 sm:ml-13">
            <h2 className="text-3xl  xl:w-[85%] sm:text-4xl lg:text-4xl font-bold mb-4 leading-tight">
              Local expertise for luxury homes
            </h2>
            <p className="text-base sm:text-lg opacity-80 mb-6 sm:mb-8 max-w-2xl">
              Pellentesque egestas elementum egestas faucibus sem. Vehit nunc
              egestas ut morbi. Leo diam diam nibh eget fermentum massa pretium.
              Mi mauris nulla ac dictum ut mauris non.
            </p>
            <button className="bg-[#E7C873] text-[#1F4B43] px-3 py-3 sm:px-6 sm:py-3 rounded-lg font-semibold hover:bg-[#D4B060] hover:text-[#1A3A31] transition-colors duration-300 flex items-center space-x-2 shadow-md">
              <span>Learn More</span>
              <svg
                className="w-5 h-5 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                ></path>
              </svg>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-white text-center mt-12 sm:mt-16">
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold mb-1 text-[#E7C873]">$18M</h3>
            <p className="text-sm sm:text-base opacity-80">Owned from properties Transactions</p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold mb-1 text-[#E7C873]">26K</h3>
            <p className="text-sm sm:text-base opacity-80">Properties for Buy</p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold mb-1 text-[#E7C873]">15K</h3>
            <p className="text-sm sm:text-base opacity-80">Properties for Sell</p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold mb-1 text-[#E7C873]">800</h3>
            <p className="text-sm sm:text-base opacity-80">Daily completed transactions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ExpertiseSection;