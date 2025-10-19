import React from 'react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-16">
      <h2 className="text-2xl font-bold mb-8 text-center text-gray-900">Pricing Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto">
        <div className="p-6 rounded-lg bg-white shadow hover:shadow-md transition text-center">
          <h3 className="font-semibold text-lg mb-2">Free</h3>
          <p className="text-gray-600 mb-4">For individuals just getting started.</p>
          <p className="text-3xl font-bold mb-4">$0</p>
          <button className="px-4 py-2 border rounded-md hover:bg-gray-100">Choose</button>
        </div>

        <div className="p-6 rounded-lg bg-gradient-to-br from-indigo-700 to-blue-700 text-white shadow-lg text-center">
          <h3 className="font-semibold text-lg mb-2">Pro</h3>
          <p className="opacity-90 mb-4">Best for small teams and creators.</p>
          <p className="text-3xl font-bold mb-4">$19/mo</p>
          <button className="px-4 py-2 bg-white text-indigo-700 font-semibold rounded-md hover:bg-gray-100">
            Choose
          </button>
        </div>

        <div className="p-6 rounded-lg bg-white shadow hover:shadow-md transition text-center">
          <h3 className="font-semibold text-lg mb-2">Enterprise</h3>
          <p className="text-gray-600 mb-4">Advanced control and support.</p>
          <p className="text-3xl font-bold mb-4">Custom</p>
          <button className="px-4 py-2 border rounded-md hover:bg-gray-100">Contact Us</button>
        </div>
      </div>
    </section>
  );
}
