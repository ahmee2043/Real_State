import React, { useState } from 'react';

const StateNav = () => {
  const [activeTab, setActiveTab] = useState('realEstate');

  const navTabs = [
    { id: 'realEstate', name: 'Real Estate' },
    { id: 'newHomes', name: 'New Homes' },
    { id: 'popularArea', name: 'Popular Area' },
    { id: 'popularSearches', name: 'Popular Searches' },
  ];

  const allTabContent = {
    realEstate: [
      "Real Estate NY", "Real Estate Brooklyn", "Real Estate Queens",
      "Real Estate The Bronx", "Real Estate Staten", "Real Estate Jersey",
      "Real Estate Norwalk", "Real Estate Downey", "Real Estate Torrance",
      "Real Estate Pomona", "Real Estate Glendale", "Real Estate Inglewood",
      "Real Estate Chicago", "Real Estate Cook", "Real Estate Kane",
      "Real Estate Lake", "Real Estate Will", "Real Estate DuPage",
      "Real Estate Miami", "Real Estate Calhoun", "Real Estate Charlotte",
      "Real Estate Citrus", "Real Estate Clay", "Real Estate Collier",
      "Real Estate Columbia", "Real Estate DeSoto", "Real Estate Dixie",
      "Real Estate Duval", "Real Estate Escambia", "Real Estate Flagler",
    ],
    newHomes: [
      "New Homes Los Angeles", "New Homes San Diego", "New Homes Seattle",
      "New Homes Portland", "New Homes Denver", "New Homes Austin",
      "New Homes Dallas", "New Homes Houston", "New Homes Orlando",
      "New Homes Tampa", "New Homes Atlanta", "New Homes Nashville",
      "New Homes Boston", "New Homes Philadelphia", "New Homes Washington DC",
      "New Homes Baltimore", "New Homes Charlotte", "New Homes Raleigh",
      "New Homes Phoenix", "New Homes Las Vegas", "New Homes Salt Lake City",
      "New Homes Boise", "New Homes Sacramento", "New Homes San Jose",
      "New Homes Riverside", "New Homes Oakland", "New Homes San Jose",
      "New Homes Fremont", "New Homes Irvine", "New Homes Long Beach", "New Homes Anaheim"
    ],
    popularArea: [
      "Area Manhattan", "Area Brooklyn Heights", "Area Williamsburg",
      "Area Upper East Side", "Area Greenwich Village", "Area Chelsea",
      "Area Beverly Hills", "Area Santa Monica", "Area Hollywood",
      "Area Downtown LA", "Area Malibu", "Area Pacific Palisades",
      "Area Lincoln Park", "Area Gold Coast", "Area Wicker Park",
      "Area River North", "Area West Loop", "Area Streeterville",
      "Area South Beach", "Area Brickell", "Area Wynwood",
      "Area Coral Gables", "Area Key Biscayne", "Area Coconut Grove",
      "Area Nob Hill", "Area Russian Hill", "Area Marina District",
      "Area Mission District", "Area Castro", "Area Presidio"
    ],
    popularSearches: [
      "Luxury Homes", "Waterfront Properties", "Condos for Sale",
      "Townhouses", "Farms & Land", "Commercial Real Estate",
      "Investment Properties", "Foreclosures", "Short Sales",
      "New Constructions", "Open Houses", "Houses with Pools",
      "Homes with Garages", "Pet-Friendly Rentals", "Apartments with Gym",
      "Single Family Homes", "Multi-Family Homes", "Eco-Friendly Homes",
      "Smart Homes", "Homes with View", "Loft Apartments",
      "Vacation Rentals", "Student Housing", "Senior Living",
      "Beachfront Homes", "Mountain Homes", "Rural Properties",
      "Urban Lofts", "Historic Homes", "Contemporary Homes"
    ],
  };

  const splitIntoColumns = (arr, index) => {
    const columns = Array.from({ length: index }, () => []);
    arr.forEach((item, i) => {
      columns[i% index].push(item);
    });
    return columns;
  };

  const currentContent = allTabContent[activeTab];
  const columnsData = splitIntoColumns(currentContent, 5); 
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-7xl mx-auto">
        <div className="border-b border-gray-200 mb-8 grid grid-cols-2 sm:grid-cols-2 md:flex md:flex-wrap md:justify-start gap-x-4 sm:gap-x-6 gap-y-2">
          {navTabs.map((tab) => (
            <button
              key={tab.id}
              className={`
                px-0 py-3 text-base font-medium leading-5
                focus:outline-none transition-colors duration-200
                ${activeTab === tab.id
                  ? 'border-b-2 border-black text-black'
                  : 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-6 pt-4">
          {columnsData.map((column, colIndex) => (
            <div
              key={colIndex}
              className="flex flex-col space-y-2 items-start"
            >
              {column.map((item, itemIndex) => (
                <a
                  key={`${colIndex}-${itemIndex}`}
                  href="#"
                  className="text-gray-700 hover:text-black hover:underline text-sm "
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StateNav;
