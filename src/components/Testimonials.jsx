import React from 'react';

export default function Testimonials() {
  return (
    <section className="py-16">
      <h2 className="text-2xl font-bold mb-8 text-center text-gray-900">What Users Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px] mx-auto">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <p className="text-gray-700 italic">"A game changer for team collaboration!"</p>
          <p className="mt-3 text-sm text-gray-500">– Sarah L., Photographer</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <p className="text-gray-700 italic">"Search works like magic — so fast and accurate."</p>
          <p className="mt-3 text-sm text-gray-500">– Ahmed K., Designer</p>
        </div>
      </div>
    </section>
  );
}
