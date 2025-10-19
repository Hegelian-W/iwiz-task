import React from 'react';

function Card({ title, desc }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <h4 className="font-semibold mb-2 text-gray-800">{title}</h4>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

export default function FeaturesGrid() {
  const features = [
    { title: 'AI Face Recognition', desc: 'Find people quickly with automated tagging.' },
    { title: 'Shared Collections', desc: 'Invite team members and manage roles easily.' },
    { title: 'Fast Search', desc: 'Search by tags, dates, or visual similarity.' },
  ];

  return (
    <section id="features" className="py-16">
      <h2 className="text-2xl font-bold mb-8 text-center text-gray-900">Key Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <Card key={i} title={f.title} desc={f.desc} />
        ))}
      </div>
    </section>
  );
}
