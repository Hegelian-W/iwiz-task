import React from 'react';

export default function HowItWorks() {
  return (
    <section id="how" className="py-16">
      <h2 className="text-2xl font-bold mb-8 text-center text-gray-900">How It Works</h2>
      <div className="max-w-[700px] mx-auto bg-white rounded-xl shadow p-8">
        <ol className="list-decimal list-inside space-y-3 text-gray-700">
          <li>Upload images or bulk import an existing library.</li>
          <li>AI analyzes and tags faces, scenes, and objects.</li>
          <li>Create collections and share with teams instantly.</li>
        </ol>
      </div>
    </section>
  );
}
