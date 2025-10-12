"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Home() {
  const pathname = usePathname();

  const sidebarItems = [
    {
      id: 'razorpay-checkout',
      label: 'Razorpay Checkout',
      icon: '💳',
      href: '/razorpay-checkout'
    },
    {
      id: 'razorpay-subs',
      label: 'Razorpay Subscriptions',
      icon: '🔄',
      href: '/razorpay-subs'
    },
    {
      id: 'paypal-checkout',
      label: 'PayPal Checkout',
      icon: '🅿️',
      href: '/paypal-checkout'
    },
    {
      id: 'paypal-subs',
      label: 'PayPal Subscriptions',
      icon: '📋',
      href: '/paypal-subs'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Payment Gateways
          </h1>
          <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  pathname === item.href
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-xl mr-3">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Payment Gateways Demo
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Choose a payment gateway from the sidebar to explore different payment methods and subscription management features.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-center">
                <div className="text-4xl mb-4">🔄</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Razorpay Integration
                </h3>
                <p className="text-gray-600 mb-4">
                  Complete Razorpay integration with one-time payments and subscription management.
                </p>
                <div className="space-y-2">
                  <Link
                    href="/razorpay-checkout"
                    className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    One-time Payments
                  </Link>
                  <Link
                    href="/razorpay-subs"
                    className="block w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Subscription Management
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-center">
                <div className="text-4xl mb-4">🅿️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  PayPal Integration
                </h3>
                <p className="text-gray-600 mb-4">
                  PayPal payment gateway integration for global payment processing.
                </p>
                <div className="space-y-2">
                  <Link
                    href="/paypal-checkout"
                    className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    One-time Payments
                  </Link>
                  <Link
                    href="/paypal-subs"
                    className="block w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Subscription Management
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">2</div>
              <div className="text-sm text-gray-600">Payment Gateways</div>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <div className="text-2xl font-bold text-green-600">4</div>
              <div className="text-sm text-gray-600">Integration Types</div>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">∞</div>
              <div className="text-sm text-gray-600">Possibilities</div>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">100%</div>
              <div className="text-sm text-gray-600">Functional</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}