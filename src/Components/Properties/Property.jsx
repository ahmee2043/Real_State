import React from 'react';
import img1 from "../Properties/property img/property1.jpg";
import img2 from "../Properties/property img/property2.jpg";
import img3 from "../Properties/property img/property3.jpg";
import img4 from "../Properties/property img/property4.jpg";
import img5 from "../Properties/property img/property5.jpg";
import img6 from "../Properties/property img/property6.jpg";

const properties = [
  { city: "New York", count: "8 Properties", image: img1, wide: true },
  { city: "Chicago", count: "2 Properties", image: img2, wide: false },
  { city: "Los Angeles", count: "1 Property", image: img3, wide: false },
  { city: "San Diego", count: "0 Properties", image: img4, wide: false },
  { city: "Florida", count: "3 Properties", image: img5, wide: false },
  { city: "Miami", count: "2 Properties", image: img6, wide: true },
];

const Property = () => {
  return (
    <div className='min-h-[90vh] px-7 py-10'>

      <div className="flex flex-col gap-2 items-center text-center">
        <h1 className="font-medium text-3xl md:text-4xl">Find Properties in These Cities</h1>
        <p className="text-base md:text-xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
      </div>

      <div className='mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:px-70'>
        {properties.map((property, index) => (
          <div
            key={index}
            className={`relative group overflow-hidden rounded-xl h-[300px] ${
              property.wide ? "col-span-1 sm:col-span-2" : ""
            }`}
          >
            <img src={property.image} alt={property.city} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-sm absolute top-10 left-8">{property.count}</p>
              <p className="text-xl font-semibold absolute left-8 top-14">{property.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Property;
