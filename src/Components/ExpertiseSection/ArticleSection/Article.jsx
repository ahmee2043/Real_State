import React from 'react';
import articleImage1 from './ArticleImages/Art1.jpg';
import articleImage2 from './ArticleImages/Art2.jpg';
import articleImage3 from './ArticleImages/Art3.jpg';
import articleImage4 from './ArticleImages/Art4.jpg';

const articles = [
  {
    id: 1,
    category: "Apartment",
    date: "March 19, 2024",
    title: "Housing Markets That Changed the Most This Week",
    image: articleImage1,
  },
  {
    id: 2,
    category: "Apartment",
    date: "March 19, 2024",
    title: "Read Unveils the Best Canadian Cities for Biking",
    image: articleImage2,
  },
  {
    id: 3,
    category: "Office",
    date: "March 19, 2024",
    title: "10 Walkable Cities Where You Can Live Affordably",
    image: articleImage3,
  },
  {
    id: 4,
    category: "Shop",
    date: "March 19, 2024",
    title: "New Apartment Nice in the Best Canadian Cities",
    image: articleImage4,
  },
];

const Article = () => {
  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
          Recent Articles & News
        </h2>
        <p className="text-base sm:text-lg text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="grid 2xl:w-[70%]  mx-auto grid-cols-1 md:grid-col-3 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col items-center text-center pb-4"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-50 object-cover rounded-t-lg mb-4"
            />
            <div className="text-sm text-gray-500 m-4 mb-2">
              <span className="font-semibold">{article.category}</span>
              <span className="mx-1">•</span>
              <span>{article.date}</span>
            </div>
            <h3 className="text-md font-semibold text-gray-800 mb-4 px-6">
              {article.title}
            </h3>
            <a
              href="#"
              className="text-black hover:text-slate-900 text-sm font-medium flex items-center justify-center mt-auto"
            >
              Read More
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Article;
