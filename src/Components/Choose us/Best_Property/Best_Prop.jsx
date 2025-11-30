import React, { useState } from 'react';

import livingRoomImage from './Best_Prop_image/livingRoom.jpg';
import BigImage from './Best_Prop_image/Villa.jpg'; 
import sliderImage1 from './Best_Prop_image/Best_prop1.jpg';
import sliderImage2 from './Best_Prop_image/livingRoom.jpg'; 


const cardData = [
  {
    id: 'top-left-media-card',
    type: 'top-media',
    images: [
      sliderImage1,
      sliderImage2,
      BigImage,
    ],
  },
  {
    id: 'property-1',
    type: 'detailed',
    title: 'Villa One Hyde Park',
    address: '2050 Bloomingdale Ave',
    price: '$120,000',
    beds: 4,
    baths: 2,
    sqft: 350,
    forSale: true,
    featured: true,
    image: BigImage ,   },
  {
    id: 'stats-card',
    type: 'stats',
    count: '280+',
    label: 'Properties',
    description: 'Explore our wide variety of properties to find your dream home today',
  },
  {
    id: 'media-card',
    type: 'media',
    image: livingRoomImage,
  },
];

const Best_Prop = () => {
  const topLeftMediaCard = cardData.find(card => card.id === 'top-left-media-card');
  const villaHydeParkCard = cardData.find(card => card.id === 'property-1');
  const statsCard = cardData.find(card => card.id === 'stats-card');
  const mediaCard = cardData.find(card => card.id === 'media-card');

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      (prevIndex + 1) % (topLeftMediaCard?.images.length || 1)
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      (prevIndex - 1 + (topLeftMediaCard?.images.length || 1)) % (topLeftMediaCard?.images.length || 1)
    );
  };

  return (
    <div className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Best Properties</h2>
        <p className="mt-2 text-base sm:text-lg text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {topLeftMediaCard && (
          <div
            key={topLeftMediaCard.id}
            className="relative h-64 sm:h-80 md:h-[400px] rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={topLeftMediaCard.images[currentImageIndex]}
              alt={`Luxury Interior ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-opacity duration-500 ease-in-out"
            />
            <button
              onClick={prevImage}
              className="absolute cursor-pointer left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-gray-200 p-2 sm:p-3 rounded-full shadow-md hover:bg-gray-300 focus:outline-none z-30 opacity-70 hover:opacity-100 transition-opacity"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                ></path>
              </svg>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 cursor-pointer sm:right-4 top-1/2 -translate-y-1/2 bg-gray-200 p-2 sm:p-3 rounded-full shadow-md hover:bg-gray-300 focus:outline-none z-30 opacity-70 hover:opacity-100 transition-opacity"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          </div>
        )}

        {villaHydeParkCard && (
          <div
            key={villaHydeParkCard.id}
            className="rounded-xl flex flex-col justify-end relative shadow-lg overflow-hidden md:col-span-1 md:row-span-2 min-h-[400px] md:min-h-0"
          >
            <img
              src={villaHydeParkCard.image}
              alt={villaHydeParkCard.title || 'Property Image'}
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl z-20 hover:bg-black/50 transition-colors duration-300"></div>

            <div className="absolute top-4 left-4 sm:top-8 sm:left-8 flex space-x-2 z-30">
              {villaHydeParkCard.forSale && (
                <span className="bg-green-600 text-white text-xs sm:text-sm font-semibold px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                  FOR SALE
                </span>
              )}
              {villaHydeParkCard.featured && (
                <span className="bg-yellow-500 text-gray-900 text-xs sm:text-sm font-semibold px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                  FEATURED
                </span>
              )}
            </div>

            <div className="flex flex-col z-30 p-4 sm:p-5">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {villaHydeParkCard.title}
              </h3>

              <p className="text-gray-300 flex items-center text-base sm:text-lg mb-2">
               <svg className='text-white mr-2' width="20" height="21" viewBox="0 0 20 21" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_2_29)">
                <path d="M16.1333 3.39332C15.2889 2.59332 14.3444 1.9711 13.3 1.52665C12.2555 1.08221 11.1555 0.859983 9.99998 0.859983C8.84442 0.859983 7.73331 1.08221 6.66665 1.52665C5.59998 1.9711 4.66665 2.59332 3.86665 3.39332C3.06665 4.19332 2.44442 5.12665 1.99998 6.19332C1.55554 7.25998 1.33331 8.3711 1.33331 9.52665C1.33331 10.6822 1.55554 11.7822 1.99998 12.8267C2.44442 13.8711 3.06665 14.8155 3.86665 15.66L8.46665 20.26C8.86665 20.66 9.36665 20.86 9.96665 20.86C10.5666 20.86 11.0889 20.66 11.5333 20.26L16.1333 15.66C16.9333 14.8155 17.5555 13.8711 18 12.8267C18.4444 11.7822 18.6666 10.6822 18.6666 9.52665C18.6666 8.3711 18.4444 7.25998 18 6.19332C17.5555 5.12665 16.9333 4.19332 16.1333 3.39332ZM15.2666 14.7933L10.6666 19.3933C10.4889 19.5711 10.2666 19.66 9.99998 19.66C9.73331 19.66 9.48887 19.5711 9.26665 19.3933L4.66665 14.7933C3.95554 14.0822 3.4222 13.2711 3.06665 12.36C2.71109 11.4489 2.53331 10.4933 2.53331 9.49332C2.53331 8.49332 2.71109 7.53776 3.06665 6.62665C3.4222 5.71554 3.95554 4.91554 4.66665 4.22665C5.37776 3.53776 6.18887 3.00443 7.09998 2.62665C8.01109 2.24887 8.96665 2.05998 9.96665 2.05998C10.9666 2.05998 11.9222 2.24887 12.8333 2.62665C13.7444 3.00443 14.5555 3.52665 15.2666 4.19332C16.2444 5.1711 16.9 6.30443 17.2333 7.59332C17.5666 8.88221 17.5666 10.1711 17.2333 11.46C16.9 12.7489 16.2444 13.86 15.2666 14.7933ZM9.99998 6.39332C9.15554 6.39332 8.4222 6.70443 7.79998 7.32665C7.17776 7.94887 6.86665 8.68221 6.86665 9.52665C6.86665 10.3711 7.17776 11.0933 7.79998 11.6933C8.4222 12.2933 9.15554 12.5933 9.99998 12.5933C10.8444 12.5933 11.5666 12.2933 12.1666 11.6933C12.7666 11.0933 13.0666 10.3711 13.0666 9.52665C13.0666 8.68221 12.7666 7.94887 12.1666 7.32665C11.5666 6.70443 10.8444 6.39332 9.99998 6.39332ZM9.99998 11.46C9.46665 11.46 9.01109 11.2711 8.63331 10.8933C8.25554 10.5155 8.06665 10.06 8.06665 9.52665C8.06665 8.99332 8.25554 8.53776 8.63331 8.15998C9.01109 7.78221 9.46665 7.59332 9.99998 7.59332C10.5333 7.59332 10.9889 7.78221 11.3666 8.15998C11.7444 8.53776 11.9333 8.99332 11.9333 9.52665C11.9333 10.06 11.7444 10.5155 11.3666 10.8933C10.9889 11.2711 10.5333 11.46 9.99998 11.46Z" />
              </g>
              <defs>
                <clipPath id="clip0_2_29">
                  <rect width="20" height="20" fill="white" transform="matrix(1 0 0 -1 0 20.86)"/>
                </clipPath>
              </defs>
            </svg>

                {villaHydeParkCard.address}
              </p>

              <div className="flex flex-wrap items-center text-white mt-2 -ml-2">
                <span className="text-2xl sm:text-3xl font-bold pl-2 pr-4 sm:pr-6 mb-2">
                  {villaHydeParkCard.price}
                </span>

                <div className="flex items-center text-gray-300 pl-1 mr-3 pr-2 sm:pr-4 mb-2 border-r-1 ">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 21"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_2_33)">
                      <path
                        d="M17.5333 7.24668H8.73333C8.28889 7.24668 7.86667 7.38001 7.46667 7.64668C7.37778 6.98001 7.1 6.43557 6.63333 6.01335C6.16667 5.59112 5.62222 5.38001 5 5.38001C4.51111 5.38001 4.06667 5.49112 3.66667 5.71335V4.71335C3.66667 4.53557 3.61111 4.39112 3.5 4.28001C3.38889 4.1689 3.24444 4.11335 3.06667 4.11335H0.6C0.422222 4.11335 0.277778 4.1689 0.166667 4.28001C0.0555556 4.39112 0 4.53557 0 4.71335V17.2467C0 17.4245 0.0555556 17.5689 0.166667 17.68C0.277778 17.7911 0.422222 17.8467 0.6 17.8467H3.06667C3.24444 17.8467 3.38889 17.7911 3.5 17.68C3.61111 17.5689 3.66667 17.4245 3.66667 17.2467V15.3133H16.3333V17.2467C16.3333 17.4245 16.3889 17.5689 16.5 17.68C16.6111 17.7911 16.7556 17.8467 16.9333 17.8467H19.4C19.5778 17.8467 19.7222 17.7911 19.8333 17.68C19.9444 17.5689 20 17.4245 20 17.2467V9.71335C20 9.04668 19.7556 8.4689 19.2667 7.98001C18.7778 7.49112 18.2 7.24668 17.5333 7.24668ZM5 6.51335C5.35556 6.51335 5.65556 6.64668 5.9 6.91335C6.14444 7.18001 6.26667 7.49112 6.26667 7.84668C6.26667 8.20224 6.14444 8.50223 5.9 8.74668C5.65556 8.99112 5.35556 9.11335 5 9.11335C4.64444 9.11335 4.33333 8.99112 4.06667 8.74668C3.8 8.50223 3.66667 8.20224 3.66667 7.84668C3.66667 7.49112 3.8 7.18001 4.06667 6.91335C4.33333 6.64668 4.64444 6.51335 5 6.51335ZM3.66667 9.91335C4.06667 10.18 4.5 10.3133 4.96667 10.3133C5.43333 10.3133 5.86667 10.18 6.26667 9.91335V11.6467H3.66667V9.91335ZM18.8 16.6467H17.4667V14.7133C17.4667 14.58 17.4111 14.4578 17.3 14.3467C17.1889 14.2356 17.0667 14.18 16.9333 14.18H3.06667C2.93333 14.18 2.81111 14.2356 2.7 14.3467C2.58889 14.4578 2.53333 14.58 2.53333 14.7133V16.6467H1.2V5.31335H2.53333V12.2467C2.53333 12.38 2.58889 12.5133 2.7 12.6467C2.81111 12.78 2.93333 12.8467 3.06667 12.8467H18.8V16.6467ZM18.8 11.6467H7.46667V9.71335C7.46667 9.35779 7.58889 9.05779 7.83333 8.81335C8.07778 8.5689 8.37778 8.44668 8.73333 8.44668H17.5333C17.8889 8.44668 18.1889 8.5689 18.4333 8.81335C18.6778 9.05779 18.8 9.35779 18.8 9.71335V11.6467Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_2_33">
                        <rect
                          width="20"
                          height="20"
                          fill="none"
                          transform="matrix(1 0 0 -1 0 20.98)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                  {villaHydeParkCard.beds}
                </div>
                <div className="flex items-center text-gray-300 pl-2 mr-3 pr-2 sm:pr-4 mb-2 border-r-1">
                  <svg className='text-white mr-2 w-3 h-3 sm:w-4 sm:h-4'  viewBox="0 0 21 21" fill="currentColor"  xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_2_37)">
                    <path fill="white" d="M20.64 11.1133C20.64 10.6244 20.4733 10.2133 20.14 9.87998C19.8067 9.54664 19.3956 9.37998 18.9067 9.37998H3.77335V3.97998C3.77335 3.53553 3.9289 3.15775 4.24001 2.84664C4.46224 2.62442 4.71779 2.49109 5.00668 2.44664C5.29557 2.4022 5.59557 2.42442 5.90668 2.51331C5.50668 3.13553 5.35113 3.82442 5.44001 4.57998C5.5289 5.33553 5.84001 5.97998 6.37335 6.51331L6.50668 6.71331C6.64002 6.8022 6.78446 6.84664 6.94001 6.84664C7.09557 6.84664 7.21779 6.8022 7.30668 6.71331L11.1067 2.91331C11.24 2.77998 11.3067 2.63553 11.3067 2.47998C11.3067 2.32442 11.24 2.17998 11.1067 2.04664L10.9733 1.91331C10.3956 1.33553 9.69557 1.02442 8.87335 0.979977C8.05113 0.935534 7.3289 1.15775 6.70668 1.64664C6.17335 1.33553 5.59557 1.21331 4.97335 1.27998C4.35113 1.34664 3.81779 1.6022 3.37335 2.04664C2.84001 2.57998 2.57335 3.22442 2.57335 3.97998V9.37998H2.37335C1.88446 9.37998 1.47335 9.54664 1.14001 9.87998C0.806681 10.2133 0.640015 10.6244 0.640015 11.1133C0.640015 11.5133 0.751126 11.8578 0.973348 12.1466C1.19557 12.4355 1.46224 12.6466 1.77335 12.78V14.0466C1.77335 15.1133 2.06224 16.0911 2.64001 16.98C3.21779 17.8689 3.95113 18.5578 4.84001 19.0466L4.30668 20.1133C4.21779 20.2911 4.20668 20.4466 4.27335 20.58C4.34001 20.7133 4.44001 20.8244 4.57335 20.9133C4.70668 21.0022 4.85113 21.0133 5.00668 20.9466C5.16224 20.88 5.28446 20.78 5.37335 20.6466L5.97335 19.4466C6.41779 19.5355 6.88446 19.58 7.37335 19.58H13.9067C14.3956 19.58 14.8622 19.5355 15.3067 19.4466L15.9067 20.6466C15.9956 20.78 16.1178 20.88 16.2733 20.9466C16.4289 21.0133 16.5733 21.0022 16.7067 20.9133C16.84 20.8244 16.94 20.7133 17.0067 20.58C17.0733 20.4466 17.0622 20.2911 16.9733 20.1133L16.44 19.0466C17.3289 18.5578 18.0622 17.8689 18.64 16.98C19.2178 16.0911 19.5067 15.1133 19.5067 14.0466V12.78C19.8178 12.6466 20.0845 12.4355 20.3067 12.1466C20.5289 11.8578 20.64 11.5133 20.64 11.1133ZM9.84002 2.51331L6.97335 5.44664C6.66224 5.0022 6.5289 4.53553 6.57335 4.04664C6.61779 3.55775 6.81779 3.13553 7.17335 2.77998C7.5289 2.42442 7.96224 2.22442 8.47335 2.17998C8.98446 2.13553 9.44001 2.24664 9.84002 2.51331ZM2.37335 10.58H18.9067C19.04 10.58 19.1622 10.6355 19.2733 10.7466C19.3845 10.8578 19.44 10.9911 19.44 11.1466C19.44 11.3022 19.3845 11.4355 19.2733 11.5466C19.1622 11.6578 19.04 11.7133 18.9067 11.7133H2.37335C2.24001 11.7133 2.11779 11.6578 2.00668 11.5466C1.89557 11.4355 1.84001 11.3022 1.84001 11.1466C1.84001 10.9911 1.89557 10.8578 2.00668 10.7466C2.11779 10.6355 2.24001 10.58 2.37335 10.58ZM18.3067 14.0466C18.3067 14.8466 18.1067 15.58 17.7067 16.2466C17.3067 16.9133 16.7733 17.4466 16.1067 17.8466C15.44 18.2466 14.7067 18.4466 13.9067 18.4466H7.37335C6.57335 18.4466 5.84001 18.2466 5.17335 17.8466C4.50668 17.4466 3.97335 16.9133 3.57335 16.2466C3.17335 15.58 2.97335 14.8466 2.97335 14.0466V12.9133H18.3067V14.0466ZM9.10668 6.91331C9.10668 7.09109 9.16224 7.23553 9.27335 7.34664C9.38446 7.45776 9.51779 7.51331 9.67335 7.51331C9.8289 7.51331 9.96224 7.45776 10.0733 7.34664C10.1845 7.23553 10.24 7.09109 10.24 6.91331C10.24 6.73553 10.1845 6.59109 10.0733 6.47998C9.96224 6.36887 9.8289 6.31331 9.67335 6.31331C9.51779 6.31331 9.38446 6.36887 9.27335 6.47998C9.16224 6.59109 9.10668 6.73553 9.10668 6.91331ZM10.7733 5.24664C10.7733 5.42442 10.8289 5.56887 10.94 5.67998C11.0511 5.79109 11.1845 5.84664 11.34 5.84664C11.4956 5.84664 11.6289 5.79109 11.74 5.67998C11.8511 5.56887 11.9067 5.42442 11.9067 5.24664C11.9067 5.06887 11.8511 4.92442 11.74 4.81331C11.6289 4.7022 11.4956 4.64664 11.34 4.64664C11.1845 4.64664 11.0511 4.7022 10.94 4.81331C10.8289 4.92442 10.7733 5.06887 10.7733 5.24664ZM11.1733 7.31331C11.1733 7.44664 11.2289 7.57998 11.34 7.71331C11.4511 7.84664 11.5845 7.91331 11.74 7.91331C11.8956 7.91331 12.0289 7.84664 12.14 7.71331C12.2511 7.57998 12.3067 7.43553 12.3067 7.27998C12.3067 7.12442 12.2511 6.99109 12.14 6.87998C12.0289 6.76887 11.8956 6.71331 11.74 6.71331C11.5845 6.71331 11.4511 6.76887 11.34 6.87998C11.2289 6.99109 11.1733 7.13553 11.1733 7.31331Z"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_2_37">
                      <rect width="20" height="20" fill="white" transform="matrix(1 0 0 -1 0.640015 20.98)"/>
                    </clipPath>
                  </defs>
                </svg>
                  {villaHydeParkCard.baths}
                </div>
                <div className="flex items-center text-gray-300 pl-2 pr-4 sm:pr-6 mb-2">
                 
                  <svg className='text-white mr-2 w-3 h-3 sm:w-4 sm:h-4'  viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_2_40)">
                      <path d="M16.3867 19.78H13.9867C13.8534 19.78 13.72 19.8466 13.5867 19.98C13.4534 20.1133 13.3867 20.2578 13.3867 20.4133C13.3867 20.5689 13.4534 20.7022 13.5867 20.8133C13.72 20.9244 13.8534 20.98 13.9867 20.98H16.3867C16.5645 20.98 16.7089 20.9244 16.82 20.8133C16.9311 20.7022 16.9867 20.5689 16.9867 20.4133C16.9867 20.2578 16.9311 20.1133 16.82 19.98C16.7089 19.8466 16.5645 19.78 16.3867 19.78ZM11.6534 19.78H9.32002C9.14224 19.78 8.9978 19.8466 8.88669 19.98C8.77558 20.1133 8.72002 20.2578 8.72002 20.4133C8.72002 20.5689 8.77558 20.7022 8.88669 20.8133C8.9978 20.9244 9.14224 20.98 9.32002 20.98H11.6534C11.8311 20.98 11.9756 20.9244 12.0867 20.8133C12.1978 20.7022 12.2534 20.5689 12.2534 20.4133C12.2534 20.2578 12.1978 20.1133 12.0867 19.98C11.9756 19.8466 11.8311 19.78 11.6534 19.78ZM19.92 9.17998C19.7867 9.17998 19.6534 9.23554 19.52 9.34665C19.3867 9.45776 19.32 9.6022 19.32 9.77998V12.1133C19.32 12.2911 19.3867 12.4355 19.52 12.5466C19.6534 12.6578 19.7978 12.7133 19.9534 12.7133C20.1089 12.7133 20.2422 12.6578 20.3534 12.5466C20.4645 12.4355 20.52 12.2911 20.52 12.1133V9.77998C20.52 9.6022 20.4645 9.45776 20.3534 9.34665C20.2422 9.23554 20.0978 9.17998 19.92 9.17998ZM19.92 13.8466C19.7867 13.8466 19.6534 13.9133 19.52 14.0466C19.3867 14.18 19.32 14.3133 19.32 14.4466V16.78C19.32 16.9578 19.3867 17.1022 19.52 17.2133C19.6534 17.3244 19.7978 17.38 19.9534 17.38C20.1089 17.38 20.2422 17.3244 20.3534 17.2133C20.4645 17.1022 20.52 16.9578 20.52 16.78V14.4466C20.52 14.3133 20.4645 14.18 20.3534 14.0466C20.2422 13.9133 20.0978 13.8466 19.92 13.8466ZM6.98669 19.78H6.38669V19.2466C6.38669 19.0689 6.33113 18.9244 6.22002 18.8133C6.10891 18.7022 5.96446 18.6466 5.78669 18.6466C5.60891 18.6466 5.46446 18.7022 5.35335 18.8133C5.24224 18.9244 5.18669 19.0689 5.18669 19.2466V20.38C5.18669 20.5578 5.24224 20.7022 5.35335 20.8133C5.46446 20.9244 5.60891 20.98 5.78669 20.98H6.98669C7.12002 20.98 7.24224 20.9244 7.35335 20.8133C7.46446 20.7022 7.52002 20.5689 7.52002 20.4133C7.52002 20.2578 7.46446 20.1133 7.35335 19.98C7.24224 19.8466 7.12002 19.78 6.98669 19.78ZM19.92 5.64665H18.7867C18.6089 5.64665 18.4645 5.7022 18.3534 5.81331C18.2422 5.92442 18.1867 6.06887 18.1867 6.24665C18.1867 6.42442 18.2422 6.56887 18.3534 6.67998C18.4645 6.79109 18.6089 6.84665 18.7867 6.84665H19.32V7.44665C19.32 7.57998 19.3867 7.7022 19.52 7.81331C19.6534 7.92442 19.7978 7.97998 19.9534 7.97998C20.1089 7.97998 20.2422 7.92442 20.3534 7.81331C20.4645 7.7022 20.52 7.57998 20.52 7.44665V6.24665C20.52 6.06887 20.4645 5.92442 20.3534 5.81331C20.2422 5.7022 20.0978 5.64665 19.92 5.64665ZM19.92 18.6466C19.7867 18.6466 19.6534 18.7022 19.52 18.8133C19.3867 18.9244 19.32 19.0689 19.32 19.2466V19.78H18.7867C18.6089 19.78 18.4645 19.8466 18.3534 19.98C18.2422 20.1133 18.1867 20.2578 18.1867 20.4133C18.1867 20.5689 18.2422 20.7022 18.3534 20.8133C18.4645 20.9244 18.6089 20.98 18.7867 20.98H19.92C20.0978 20.98 20.2422 20.9244 20.3534 20.8133C20.4645 20.7022 20.52 20.5578 20.52 20.38V19.2466C20.52 19.0689 20.4645 18.9244 20.3534 18.8133C20.2422 18.7022 20.0978 18.6466 19.92 18.6466ZM16.3867 5.64665H15.7867V1.57998C15.7867 1.4022 15.72 1.25776 15.5867 1.14665C15.4534 1.03554 15.32 0.979979 15.1867 0.979979H1.12002C0.942242 0.979979 0.797797 1.03554 0.686686 1.14665C0.575575 1.25776 0.52002 1.4022 0.52002 1.57998V15.6466C0.52002 15.78 0.575575 15.9133 0.686686 16.0466C0.797797 16.18 0.942242 16.2466 1.12002 16.2466H5.18669V16.78C5.18669 16.9578 5.24224 17.1022 5.35335 17.2133C5.46446 17.3244 5.60891 17.38 5.78669 17.38C5.96446 17.38 6.10891 17.3244 6.22002 17.2133C6.33113 17.1022 6.38669 16.9578 6.38669 16.78V6.84665H16.3867C16.5645 6.84665 16.7089 6.79109 16.82 6.67998C16.9311 6.56887 16.9867 6.42442 16.9867 6.24665C16.9867 6.06887 16.9311 5.92442 16.82 5.81331C16.7089 5.7022 16.5645 5.64665 16.3867 5.64665ZM14.5867 5.64665H5.78669C5.60891 5.64665 5.46446 5.7022 5.35335 5.81331C5.24224 5.92442 5.18669 6.06887 5.18669 6.24665V15.0466H1.72002V2.17998H14.5867V5.64665Z" fill="white"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_2_40">
                        <rect width="20" height="20" fill="white" transform="matrix(1 0 0 -1 0.52002 20.98)"/>
                      </clipPath>
                    </defs>
                  </svg>
                  {villaHydeParkCard.sqft}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="md:grid-col-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {statsCard && (
            <div
              key={statsCard.id}
              className="w-full h-72 sm:h-auto bg-gray-900 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-lg"
            >
              <div>
                <p className="text-4xl sm:text-5xl font-medium text-white">{statsCard.count}</p>
                <p className="text-lg sm:text-xl text-white mt-2">{statsCard.label}</p>
              </div>
              <div>
                <p className="text-gray-300 mt-4 text-sm sm:text-base">{statsCard.description}</p>
                <button className="mt-4 sm:mt-6 cursor-pointer flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-900 hover:bg-gray-200 transition-colors">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </button>
              </div>
            </div>
          )}

          {mediaCard && (
            <div
              key={mediaCard.id}
              className="w-full h-72 sm:h-auto bg-gray-100 rounded-xl overflow-hidden relative shadow-lg"
            >
              <img
                src={mediaCard.image}
                alt="Property Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0  bg-opacity-20 flex items-center justify-center">
                <div className="w-14 h-14 cursor-pointer sm:w-16 sm:h-16 bg-white bg-opacity-70 rounded-full flex items-center justify-center">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-gray-800" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Best_Prop;