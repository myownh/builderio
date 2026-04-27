'use client';

import { ArrowRightIcon } from '@/lib/icons';

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Increase More Traffic for Your Business?
        </h2>
        <p className="text-lg text-blue-100 mb-8">
          Get started with your Hong Kong company registration today and expand your business globally
        </p>
        <button
          className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2 text-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
          aria-label="Contact us to get started with your Hong Kong company registration"
        >
          Contact With Us
          <div className="w-6 h-6">
            <ArrowRightIcon />
          </div>
        </button>
      </div>
    </section>
  );
}
