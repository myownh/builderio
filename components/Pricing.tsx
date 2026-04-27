'use client';

import { CheckIcon } from '@/lib/icons';

export default function Pricing() {
  const plans = [
    {
      title: 'Startup',
      price: '$99',
      description: 'Perfect for new startups',
      features: [
        'Company registration',
        'Business registration certificate',
        'Company seal',
        'Initial director/member certificate',
      ],
    },
    {
      title: 'Standard',
      price: '$459',
      description: 'Most popular for growing businesses',
      features: [
        'Everything in Startup',
        'Virtual office address',
        'Bank account setup assistance',
        'Tax compliance support',
      ],
      highlighted: true,
    },
    {
      title: 'Premium',
      price: '$599',
      description: 'Complete solution for enterprises',
      features: [
        'Everything in Standard',
        'Dedicated account manager',
        'Monthly compliance updates',
        'International trade support',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Incorporation options
          </h2>
          <p className="text-gray-600">
            Choose the perfect plan for your Hong Kong company needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl scale-105'
                  : 'bg-white text-gray-900 border border-gray-200 hover:shadow-lg'
              }`}
            >
              <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {plan.title}
              </h3>
              <div className={`text-4xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {plan.price}
              </div>
              <p className={`mb-6 ${plan.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              <button
                className={`w-full py-3 rounded-lg font-semibold mb-6 transition-colors focus:outline-none focus:ring-2 ${
                  plan.highlighted
                    ? 'bg-white text-blue-600 hover:bg-blue-50 focus:ring-blue-600'
                    : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300'
                }`}
                aria-label={`Get started with ${plan.title} plan for ${plan.price} per month`}
              >
                Get Started
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3"
                  >
                    <div className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? 'text-white' : 'text-blue-600'}`}>
                      <CheckIcon />
                    </div>
                    <span className={plan.highlighted ? 'text-white' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
