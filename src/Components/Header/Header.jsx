import React, { useState, useRef, useEffect } from "react";
import Header_svg from "./Header assets/header svgs/Header_svg_1";
import image from "./Header assets/header image.jpg";
import Header_phone from "./Header assets/header svgs/Header_phone_svg";
import Header_person from "./Header assets/header svgs/Header_person_svg";
import Header_dark_svg from "./Header assets/header svgs/Header_svg_2";

const Header = () => {
  const [activeTab, setActiveTab] = useState("sale");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [tabMenuOpen, setTabMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navItems = [
    { name: "Home", dropdown: ["Sold", "Rental"] },
    { name: "Listings", dropdown: ["For Sale", "For Rent"] },
    { name: "Members", dropdown: ["Agents", "Agencies"] },
    { name: "Blog", dropdown: ["News", "Tips"] },
    { name: "Pages", dropdown: ["About", "FAQ"] },
    { name: "Contact" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  useEffect(() => {
  if (tabMenuOpen) {
    document.body.classList.add("overflow-hidden");
  } else {
    document.body.classList.remove("overflow-hidden");
  }
}, [tabMenuOpen]);

  return (
    <>
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="h-[90vh] m-2 rounded-3xl bg-no-repeat bg-cover overflow-hidden "
      >
       
        <nav className="relative z-50 bg-transparent text-white">
          <div className="flex items-center h-24 px-4 lg:px-6">
            <div className="flex items-center gap-2 flex-shrink-0">
              <Header_svg />
            </div>

            <ul
              className="hidden xl:flex gap-6 font-medium justify-center flex-1"
              ref={dropdownRef}
            >
              {navItems.map(({ name, dropdown }, idx) => (
                <li key={idx} className="relative cursor-pointer">
                  <div
                    onClick={() =>
                      setOpenDropdown(openDropdown === name ? null : name)
                    }
                    className="flex items-center gap-1"
                  >
                    {name}
                    {dropdown && (
                      <svg
                        className={`w-4 h-4 transform transition-transform ${
                          openDropdown === name ? "rotate-180" : "rotate-0"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 320 512"
                      >
                        <path d="M96 192h128c17.67 0 26.74 21.48 14.14 34.06l-64 64c-7.81 7.81-20.47 7.81-28.28 0l-64-64C69.26 213.48 78.33 192 96 192z" />
                      </svg>
                    )}
                  </div>
                  {dropdown && openDropdown === name && (
                    <div className="absolute left-0 mt-2 bg-white text-black shadow-md rounded-md w-32 z-50">
                      <ul className="p-2 text-sm">
                        {dropdown.map((item, i) => (
                          <li key={i} className="hover:bg-gray-100 px-4 py-2">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="hidden lg:flex items-center gap-3 flex-shrink-0 text-white xl:pl-0 lg:pl-[50%]">
              <Header_phone />
              <span className="text-sm whitespace-nowrap">+68 685 88666</span>
              <Header_person />
              <button className="border border-white rounded-full text-xs md:text-sm px-4 py-2 whitespace-nowrap">
                Add Property
              </button>
            </div>

            <div
              className="xl:hidden flex items-center text-3xl ml-auto cursor-pointer"
              onClick={() => setTabMenuOpen(!tabMenuOpen)}
            >
              {tabMenuOpen ? "✕" : "☰"}
            </div>
          </div>
        </nav>

        {tabMenuOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
              onClick={() => setTabMenuOpen(false)}
            />
            <div className="fixed right-0 top-0 w-[70%] sm:w-[40%] h-full z-50 bg-white text-black px-6 py-6 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Header_dark_svg />
                <h1 className="text-black text-2xl font-medium">JustHome</h1>
              </div>
              <ul className="font-medium space-y-4 mb-6">
                {navItems.map(({ name }) => (
                  <li key={name} className="cursor-pointer">
                    {name}
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-gray-300">
                <span className="text-sm block mt-2 cursor-pointer">
                  +68 685 88666
                </span>
                <button className="border border-black mt-3 rounded-full px-4 py-2 text-sm cursor-pointer">
                  Add Property
                </button>
              </div>
            </div>
          </>
        )}

        <div className="mt-40 px-4 sm:px-6 lg:px-8 flex justify-center relative">
          <div className="flex flex-col gap-6 items-center w-full max-w-4xl text-center">
            <div>
              <button className="border border-white text-white cursor-pointer rounded-full text-xs sm:text-sm md:text-base px-4 sm:px-6 py-2 transition">
                LET US GUIDE YOUR HOME
              </button>
            </div>
            <h1 className="text-white font-medium text-3xl sm:text-4xl lg:text-5xl leading-snug max-w-[65%]">
              Discover A Place You'll Love to Live
            </h1>

            <div className="flex gap-10 relative">
              {["sale", "rent"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="text-lg font-medium text-white relative pb-1 transition cursor-pointer"
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {activeTab === tab && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center w-[70%] bg-white rounded-full shadow-md px-4 py-2 mt-4">
              <input
                type="text"
                placeholder="Enter Name, Keywords..."
                className="flex-grow text-sm text-gray-700 placeholder-gray-500 focus:outline-none"
              />
              <button className="bg-yellow-500 hover:bg-yellow-600 rounded-full p-2 transition">
                <svg
                  className="w-5 h-5 text-black"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35A7.5 7.5 0 1116.65 5.65a7.5 7.5 0 010 10.6z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
