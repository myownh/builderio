'use client';

import { useState } from 'react';
import { ChevronDownIcon } from '@/lib/icons';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What documents do I need to register a Hong Kong company?',
      answer: 'You will need identification documents (passport/ID card), proof of address, and basic information about your company structure. Our team will guide you through the complete document requirements.',
    },
    {
      question: 'How long does it take to register a company?',
      answer: 'Most Hong Kong company registrations are completed within 1-3 business days. Express registration options are also available for faster processing.',
    },
    {
      question: 'Can I register a company as a foreigner?',
      answer: 'Yes, foreigners can register a Hong Kong company. You will need a valid passport and proof of address. There are no restrictions on foreign ownership.',
    },
    {
      question: 'What is the minimum number of shareholders required?',
      answer: 'Hong Kong allows company registration with just one shareholder. There is no minimum capital requirement for company registration.',
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              HONG KONG company formation and registration for ONLY $99 USD + Govt. fee
            </h2>
            <p className="text-gray-600 mb-8">
              Quick and easy setup process for your Hong Kong business. All documents and registrations handled online.
            </p>

            <div className="space-y-4">
              {[
                'Company Registration Certificate',
                'Business Registration Certificate',
                'Company Seal & Chop',
                'Constitution Documents',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold">✓</span>
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - FAQ */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-400 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 md:p-5 hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="font-semibold text-gray-900 text-left">{faq.question}</h3>
                  <div
                    className={`flex-shrink-0 text-gray-600 transition-transform w-5 h-5 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  >
                    <ChevronDownIcon />
                  </div>
                </button>
                {openIndex === index && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-4 md:px-5 pb-4 md:pb-5 bg-blue-50 border-t border-gray-200"
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                  >
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
