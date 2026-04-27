'use client';

import { ClockIcon, CheckIcon, ShieldIcon, ZapIcon } from '@/lib/icons';

export default function Features() {
  const features = [
    {
      icon: ClockIcon,
      title: 'It\'s a 100% online',
      description: 'Complete your company formation fully online without visiting our office',
    },
    {
      icon: ZapIcon,
      title: 'It\'s quick and quick',
      description: 'Get your Hong Kong company registered in just a few minutes',
    },
    {
      icon: ShieldIcon,
      title: 'It\'s secure',
      description: 'Your data is protected with bank-level security encryption',
    },
    {
      icon: CheckIcon,
      title: 'It\'s trusted',
      description: 'Trusted by thousands of businesses across Hong Kong',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Register your new Hong Kong company in a minute!
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our streamlined process makes it easy to set up your Hong Kong company online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4 text-blue-600 w-8 h-8">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
