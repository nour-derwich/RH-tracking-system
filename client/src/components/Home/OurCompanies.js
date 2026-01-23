import React from 'react';

export const OurCompanies = () => {
  const companyLogos = [
    {
      id: 1,
      logo: "https://companieslogo.com/img/orig/TCS.NS-7401f1bd.png",
      name: "TCS",
      color: "from-blue-600 to-blue-800"
    },
    {
      id: 2,
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1280px-Infosys_logo.svg.png",
      name: "Infosys",
      color: "from-red-600 to-red-800"
    },
    {
      id: 3,
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/1200px-Wipro_Primary_Logo_Color_RGB.svg.png",
      name: "Wipro",
      color: "from-green-600 to-green-800"
    },
    {
      id: 4,
      logo: "https://static.vecteezy.com/system/resources/thumbnails/013/760/485/small_2x/abstract-connection-logo-illustration-in-trendy-and-minimal-style-png.png",
      name: "Abstract",
      color: "from-purple-600 to-purple-800"
    },
    {
      id: 5,
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Switch_%28technology_company%29_logo.svg/1200px-Switch_%28technology_company%29_logo.svg.png",
      name: "Switch",
      color: "from-yellow-600 to-yellow-800"
    },
    {
      id: 6,
      logo: "https://companieslogo.com/img/orig/CTSH-82a8444b.png?t=1652276339",
      name: "Cognizant",
      color: "from-pink-600 to-pink-800"
    },
    {
      id: 7,
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1024px-Microsoft_logo.svg.png",
      name: "Microsoft",
      color: "from-blue-500 to-green-500"
    },
    {
      id: 8,
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png",
      name: "Amazon",
      color: "from-orange-500 to-yellow-500"
    },
  ];

  return (
    <div className="py-16 md:py-24 bg-gradient-to-b from-transparent to-gray-50 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-sm font-semibold mb-4">
            TRUSTED BY INDUSTRY LEADERS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Trusted Partners</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join thousands of successful candidates who found their dream jobs through our platform
          </p>
        </div>

        {/* Company Logos Grid */}
        <div className="relative">
          {/* Gradient Blur Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-3xl rounded-full"></div>
          
          <ul className="relative grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-8">
            {companyLogos.map((company) => (
              <li key={company.id}>
                <div className="group relative p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-transparent">
                  {/* Hover Gradient Border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[2px]">
                    <div className={`absolute inset-0 bg-gradient-to-r ${company.color} rounded-2xl`}></div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="relative bg-white dark:bg-gray-800 rounded-xl p-4">
                    <div className="flex flex-col items-center justify-center">
                      {/* Logo Container */}
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 p-4 mb-4 group-hover:scale-110 transition-transform duration-300">
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
                        />
                      </div>
                      
                      {/* Company Name */}
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white text-center mb-2">
                        {company.name}
                      </h3>
                      
                      {/* Stats Badge */}
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Active Hiring</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">500+ Open Positions</span>
            </div>
            <div className="hidden md:block text-gray-400">•</div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">50+ New Jobs Daily</span>
            </div>
            <div className="hidden md:block text-gray-400">•</div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};