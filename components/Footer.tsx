'use client';

import { MailIcon, ShareIcon, MessageIcon, HeartIcon } from '@/lib/icons';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">@companyLogo</h3>
            <p className="text-blue-200 mb-6">
              Making Hong Kong company registration simple, fast, and affordable for everyone.
            </p>
            <div className="flex gap-4">
              <Link
                href="mailto:contact@example.com"
                className="hover:text-blue-300 transition-colors w-5 h-5 focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
                aria-label="Send us an email"
              >
                <MailIcon />
              </Link>
              <Link
                href="#"
                className="hover:text-blue-300 transition-colors w-5 h-5 focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
                aria-label="Share on social media"
              >
                <ShareIcon />
              </Link>
              <Link
                href="#"
                className="hover:text-blue-300 transition-colors w-5 h-5 focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
                aria-label="Contact us via message"
              >
                <MessageIcon />
              </Link>
              <Link
                href="#"
                className="hover:text-blue-300 transition-colors w-5 h-5 focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
                aria-label="Like us"
              >
                <HeartIcon />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Company Registration
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Business Setup
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Tax Compliance
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Accounting Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Hong Kong Company Info */}
          <div>
            <h4 className="font-bold mb-6">Hong Kong Company Technology</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Online Registration Platform
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Document Management System
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Compliance Tracking
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Mobile App
                </Link>
              </li>
            </ul>
          </div>

          {/* More */}
          <div>
            <h4 className="font-bold mb-6">More</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Blog & Resources
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-blue-200 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-blue-200 mb-4 md:mb-0">
              © {currentYear} Company Registration Services. All rights reserved.
            </p>
            <div className="flex gap-6 text-blue-200">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
