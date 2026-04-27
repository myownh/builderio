'use client';

import { QuoteIcon, StarIcon, UsersIcon } from '@/lib/icons';

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        'Setting up my Hong Kong company was incredibly easy. The entire process was handled smoothly and efficiently.',
      author: 'John Quartet',
      company: 'Tech Startup',
    },
  ];

  const stats = [
    {
      number: '1600',
      label: 'Happy Clients',
      icon: UsersIcon,
    },
    {
      number: '2500',
      label: 'Companies Registered',
      icon: StarIcon,
    },
    {
      number: '2100',
      label: 'Successful Transactions',
      icon: StarIcon,
    },
    {
      number: '2020',
      label: 'Years of Experience',
      icon: StarIcon,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          Checkout What People Say About Us
        </h2>

        {/* Testimonial Card */}
        <div className="mb-16 max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 border border-blue-200">
            <div className="text-blue-600 mb-4 w-8 h-8">
              <QuoteIcon />
            </div>
            <p className="text-lg md:text-xl text-gray-900 font-medium mb-6">
              "{testimonials[0].quote}"
            </p>
            <div>
              <p className="font-semibold text-gray-900">{testimonials[0].author}</p>
              <p className="text-gray-600">{testimonials[0].company}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="mb-4 flex justify-center text-blue-600 w-8 h-8 mx-auto">
                  <Icon />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
