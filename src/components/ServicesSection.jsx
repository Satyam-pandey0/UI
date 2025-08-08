import { useState } from 'react';

export default function ServicesSection() {
  const services = [
    'Flutter App Development',
    'UI/UX Design',
    'Customization & Integration',
    'Testing & Quality Assurance',
    'Maintenance & Support',
    'Consulting & Training',
    'Migration & Upgrades',
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-12 px-4 md:px-16">
      <h2 className="text-3xl font-semibold text-center mb-6">Our Dynamic Services Suite!</h2>
      <p className="text-center mb-8">Embrace Innovation: Let’s Create Together!</p>
      <div className="max-w-3xl mx-auto space-y-3">
        {services.map((srv, idx) => (
          <div key={srv} className="border border-gray-700 rounded-lg">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between p-4 text-left focus:outline-none">
              <span className="text-xl">{srv}</span>
              <span>{openIndex === idx ? '–' : '+'}</span>
            </button>
            {openIndex === idx && (
              <div className="p-4 border-t border-gray-700 text-gray-300">
                Description for {srv}. Customize as needed.
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
