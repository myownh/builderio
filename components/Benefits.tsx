'use client';

import { GlobeIcon, DollarIcon, MapPinIcon, TrendingUpIcon, ShieldIcon, UsersIcon } from '@/lib/icons';

export default function Benefits() {
  const benefits = [
    {
      icon: GlobeIcon,
      title: 'Access to Global Markets',
      description: 'Build your international presence with a Hong Kong company registration',
    },
    {
      icon: DollarIcon,
      title: 'Affordable & Convenient',
      description: 'Low company formation costs with competitive pricing and transparent fees',
    },
    {
      icon: MapPinIcon,
      title: 'No Physical Address Required',
      description: 'Register with a virtual office address, no need for expensive physical space',
    },
    {
      icon: TrendingUpIcon,
      title: 'Business Growth Support',
      description: 'Get access to resources and support to help your business succeed',
    },
    {
      icon: ShieldIcon,
      title: 'Strong Legal Framework',
      description: 'Benefit from Hong Kong\'s robust legal and financial regulations',
    },
    {
      icon: UsersIcon,
      title: 'Expert Guidance',
      description: 'Work with our experienced team to handle all registration requirements',
    },
  ];

  return (
    <section id="benefits" className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Advantages of Setting Up a Hong Kong Company
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover why Hong Kong is the ideal location for your international business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="mb-4 w-12 h-12 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform text-white">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
