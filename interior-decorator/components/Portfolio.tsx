'use client';

import { useState } from 'react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Modern Minimalist Living Room',
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000',
      description: 'Clean lines and neutral tones create a serene living space'
    },
    {
      id: 2,
      title: 'Luxury Master Bedroom',
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000',
      description: 'Elegant retreat with custom furnishings and lighting'
    },
    {
      id: 3,
      title: 'Contemporary Office Space',
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000',
      description: 'Inspiring workspace designed for creativity and collaboration'
    },
    {
      id: 4,
      title: 'Gourmet Kitchen Remodel',
      category: 'renovation',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1000',
      description: 'Complete transformation with high-end appliances and finishes'
    },
    {
      id: 5,
      title: 'Boutique Hotel Lobby',
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000',
      description: 'Luxurious welcome area with statement lighting'
    },
    {
      id: 6,
      title: 'Coastal Dining Room',
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000',
      description: 'Bright and airy space with ocean-inspired palette'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'renovation', label: 'Renovation' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Featured Projects
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our diverse collection of completed projects showcasing our design expertise and attention to detail.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-200 text-sm mb-4">{project.description}</p>
                  <span className="inline-block text-amber-400 text-sm font-medium">
                    View Project →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to see more of our work?</p>
          <a
            href="#gallery"
            className="inline-block bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-amber-700 transition-all transform hover:scale-105"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
