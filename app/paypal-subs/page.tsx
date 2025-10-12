"use client";

export default function PaypalSubscriptionsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            PayPal Subscriptions
          </h1>
          <p className="text-gray-600 mt-2">
            Recurring payments and subscription management with PayPal
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              PayPal Subscriptions
            </h3>
            <p className="text-gray-600 mb-6">
              This section will contain PayPal subscription management functionality.
            </p>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}