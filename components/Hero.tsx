'use client';

import { useState } from 'react';
import { CheckCircleIcon } from '@/lib/icons';

export default function Hero() {
  const [companyName, setCompanyName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Company name:', companyName);
  };

  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              START YOUR NEW HONG KONG COMPANY, ALL ONLINE!
            </h1>
            <p className="text-lg text-blue-100">
              Complete your company formation and registration for ONLY $99 USD + Govt. fee
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
              Check our process
              <CheckCircleIcon />
            </button>
          </div>

          {/* Right Form */}
          <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-2">COMPANY NAME CHECK</h2>
            <p className="text-gray-600 mb-6">
              Check your company name and get instant confirmation
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="company-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  id="company-name"
                  type="text"
                  placeholder="Enter company name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
                  required
                  aria-required="true"
                  aria-describedby="company-help"
                />
                <p id="company-help" className="text-xs text-gray-500 mt-1">
                  Check if your desired company name is available
                </p>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
                aria-label="Check company name availability"
              >
                Check Availability
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
