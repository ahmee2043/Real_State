import React from 'react';


import Amazon from './LogoImage/Amazon.png';
import AMD from './LogoImage/AMD.png';
import Cisco from './LogoImage/cisco.png';
import DropCam from './LogoImage/DropCam.png';
import Logitech from './LogoImage/Logitech.png';
import Spotify from './LogoImage/Spotify.png';

const LogoSection = () => {
  const logos = [
    { src: Amazon, alt: "Amazon logo" },
    { src: AMD, alt: "AMD logo" },
    { src: Cisco, alt: "Cisco logo" },
    { src: DropCam, alt: "Dropcam logo" },
    { src: Logitech, alt: "Logitech logo" },
    { src: Spotify, alt: "Spotify logo" },
  ];

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-md sm:text-xl font-normal text-gray-800 mb-12">
          Thousands of world's leading companies trust Space
        </h2>

        <div className="relative w-full whitespace-nowrap group">
          <style>
            {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-100%); }
            }
            .animate-scroll {
              animation: scroll 30s linear infinite;
            }
            .group:hover .animate-scroll {
              animation-play-state: paused; 
            }
            `}
          </style>

          <div className="inline-block animate-scroll min-w-max">
            {[...logos, ...logos].map((logo, index) => ( 
              <img
                key={index} 
                src={logo.src}
                alt={logo.alt}
                className="h-5 sm:h-7 filter grayscale brightness-0 opacity-70 inline-block mx-8 lg:mx-12"
              />
            ))}
          </div>
          <div className="inline-block animate-scroll min-w-max">
            {[...logos, ...logos].map((logo, index) => ( 
              <img
                key={index} 
                src={logo.src}
                alt={logo.alt}
                className="h-5 sm:h-7 filter grayscale brightness-0 opacity-70 inline-block mx-8 lg:mx-12"
              />
            ))}
          </div>
          <div className="inline-block animate-scroll min-w-max">
            {[...logos, ...logos].map((logo, index) => ( 
              <img
                key={index} 
                src={logo.src}
                alt={logo.alt}
                className="h-5 sm:h-7 filter grayscale brightness-0 opacity-70 inline-block mx-8 lg:mx-12"
              />
            ))}
          </div>
          <div className="inline-block animate-scroll min-w-max">
            {[...logos, ...logos].map((logo, index) => ( 
              <img
                key={index} 
                src={logo.src}
                alt={logo.alt}
                className="h-5 sm:h-7 filter grayscale brightness-0 opacity-70 inline-block mx-8 lg:mx-12"
              />
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default LogoSection;
