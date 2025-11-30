import React from 'react';
import Header_svg_1 from '../Header/Header assets/header svgs/Header_svg_1';
import appStore from '../Footer/footer-images/Link.png'
import PlayStore from '../Footer/footer-images/Link (1).png'
const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-gray-300 py-12 px-4 sm:px-6 lg:px-8 font-inter rounded-t-2xl">
      <div className="xl:w-[90%]  mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#FFFFFF1A] pb-8 mb-8">
          <div className="flex items-center gap-2 mb-4 sm:mb-0">
           <Header_svg_1 />

          </div>
          <div className="flex items-center space-x-6">
            <span className="text-white text-base font-medium whitespace-nowrap">Follow Us</span>
            <div className="flex space-x-4">
              {/* Facebook Icon */}
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.502 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V22C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              {/* Twitter Icon */}
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.356-.012-.534A8.375 8.375 0 0022 5.92a8.192 8.192 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 014 9.055v.05a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.844" /></svg>
              </a>
              {/* Instagram Icon */}
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2.454a.75.75 0 00-1.125 0l-.888.592.597.915.228.342.668 1.002.327.491.564.845.283.425.438.657.481.722.287.43-.182.274a1.75 1.75 0 00-.288-.41L9.108 8.082l-.462-.77.104-.156.405-.607.496-.745.319-.478.718-1.077.58-.871.217-.325zM12 21.75c-5.385 0-9.75-4.365-9.75-9.75S6.615 2.25 12 2.25s9.75 4.365 9.75 9.75S17.385 21.75 12 21.75zM12 13a1 1 0 100-2 1 1 0 000 2zm7.142-3.142a.75.75 0 00-.89.135l-1.996 2.505a.75.75 0 00.915 1.198l1.996-2.505a.75.75 0 00-.135-.89zM5.142 9.142a.75.75 0 01.89-.135l1.996 2.505a.75.75 0 01-.915 1.198L5.117 10.377a.75.75 0 01.135-.89z" clipRule="evenodd" /></svg>
              </a>
              {/* LinkedIn Icon */}
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0H5C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764c.967 0 1.75.79 1.75 1.764s-.783 1.764-1.75 1.764zM20 19h-3v-5.625c0-1.188-.962-2.15-2.15-2.15s-2.15.962-2.15 2.15V19h-3V8h3v1.723c.49-.691 1.285-1.423 2.57-1.423 2.761 0 5 2.239 5 5V19z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Content Grid */}
        <div className="flex flex-col lg:flex-row gap-30">
          {/* Column 1: Subscribe */}
          <div className="flex flex-col xl:w-[25%] md:w-[60%] w-auto">
            <h3 className="text-[#FFFFFF78] text-lg font-semibold mb-4">Subscribe</h3>
            <div className="flex flex-col sm:flex-row gap-2 mb-3 border-b border-[#FFFFFF1A] py-2">
              <input
                type="email"
                placeholder="Your e-mail"
                className=" border border-none bg-transparent text-white placeholder:text-white text-sm rounded-md py-2 focus:outline-none  w-full sm:flex-1"
              />
              <button className="bg-[#FFFFFF14] rounded-3xl hover:bg-gray-700 text-white text-sm font-medium py-2 px-6  w-[20%] sm:w-auto transition-colors duration-200">
                Send →
              </button>
            </div>
            <p className="text-white text-xs sm:text-sm">
              Subscribe to our newsletter to receive our weekly feed.
            </p>
          </div>

          {/* Column 2: Discover */}
          <div className='grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8 w-full -mt-24 md:-mt-18 lg:mt-auto'>
          <div>
            <h3 className="text-[#FFFFFF78] text-lg font-semibold mb-4">Discover</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors duration-200">Miami</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">New York</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Chicago</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Florida</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Los Angeles</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">San Diego</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-[#FFFFFF78] text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors duration-200">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">FAQ's</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-[#FFFFFF78] text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:hi@justhome.com" className="hover:text-white transition-colors duration-200">hi@justhome.com</a></li>
              <li><a href="tel:1234567890" className="hover:text-white transition-colors duration-200">(123) 456-7890</a></li>
            </ul>
          </div>

          {/* Column 5: Our Address */}
          <div>
            <h3 className="text-[#FFFFFF78] text-lg font-semibold mb-4">Our Address</h3>
            <p className="text-sm">
              99 Fifth Avenue, 3rd Floor <br />
              San Francisco, CA 1980
            </p>
          </div>

          {/* Column 6: Get the App */}
          <div>
            <h3 className="text-[#FFFFFF78] text-lg font-semibold mb-4">Get the app</h3>
            <div className="space-y-3">
             <img src={appStore} className='w-45 sm:w-auto' />  
             <img src={PlayStore} className='w-45 sm:w-auto' />       
            </div>
          </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="text-center pt-8 border-t border-[#FFFFFF1A]">
          <p className="text-white text-sm">
            Copyright &copy; 2024 JustHome
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;













