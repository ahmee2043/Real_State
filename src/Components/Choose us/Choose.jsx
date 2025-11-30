import React from 'react';
import Choose_svg1 from './choose us svg/choose_svg1';
import Choose_svg2 from './choose us svg/choose_svg2';
import Choose_svg3 from './choose us svg/choose_svg3';
import Choose_svg4 from './choose us svg/choose_svg4';

const Choose = () => {
  return (
    <div className='bg-[#E7C873] m-7 py-10 px-4 mt-10 xl:m-2 rounded-xl xl:h-[55vh] lg:h-[65vh]'>
      <div className="flex flex-col gap-2 pt-15 items-center text-center">
        <h1 className="font-medium text-3xl md:text-5xl">Why Choose Us</h1>
        <p className="text-base md:text-xl max-w-2xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
      </div>

      <div className='mt-12 grid pt-5 gap-8 sm:grid-cols-2 lg:grid-cols-4 px-2 md:px-10'>
        <div className='flex flex-col justify-center items-center gap-2 text-center px-4'>
          <Choose_svg1 />
          <h1 className='font-bold text-lg'>Find your future home</h1>
          <p className='font-medium max-w-[90%]'>We help you find a new home by offering a smart real estate experience</p>
        </div>

        <div className='flex flex-col justify-center items-center gap-2 text-center px-4'>
          <Choose_svg2 />
          <h1 className='font-bold text-lg'>Experienced agents</h1>
          <p className='font-medium max-w-[90%]'>Find an experienced agent who knows your market best</p>
        </div>

        <div className='flex flex-col justify-center items-center gap-2 text-center px-4'>
          <Choose_svg3 />
          <h1 className='font-bold text-lg'>Buy or rent homes</h1>
          <p className='font-medium max-w-[90%]'>Millions of houses and apartments in your favourite cities</p>
        </div>

        <div className='flex flex-col justify-center items-center gap-2 text-center px-4'>
          <Choose_svg4 />
          <h1 className='font-bold text-lg'>List your own property</h1>
          <p className='font-medium max-w-[90%]'>Sign up now and sell or rent your own properties</p>
        </div>
      </div>
    </div>
  );
};

export default Choose;
