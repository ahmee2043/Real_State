import React from 'react';

const StateAgent = () => {
  return (
    <div className="bg-[#FFF8F6] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-center md:text-left">
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2 leading-tight">
            Become a Real Estate Agent
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            We only work with the best companies around the globe
          </p>
        </div>

        <div className="flex-shrink-0">
          <button className="bg-[#E7C873] text-gray-900 px-6 py-2 rounded-xl font-semibold text-lg hover:bg-amber-300 transition-colors duration-300 flex items-center justify-center space-x-2 shadow-md">
            <span>Register Now</span>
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
    </div>
  );
};

export default StateAgent;
