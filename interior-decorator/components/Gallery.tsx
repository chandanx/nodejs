export default function Gallery() {
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800',
      alt: 'Modern living room with elegant furniture'
    },
    {
      url: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=800',
      alt: 'Luxury bedroom design'
    },
    {
      url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800',
      alt: 'Contemporary kitchen space'
    },
    {
      url: 'https://images.unsplash.com/photo-1616137422495-8a6b18e7c3f5?q=80&w=800',
      alt: 'Minimalist home office'
    },
    {
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800',
      alt: 'Elegant dining area'
    },
    {
      url: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=800',
      alt: 'Stylish bathroom design'
    },
    {
      url: 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?q=80&w=800',
      alt: 'Cozy reading nook'
    },
    {
      url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800',
      alt: 'Modern entryway'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4">
            Gallery
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Design Inspiration
          </h2>
          <p className="text-gray-600 text-lg">
            Browse through our collection of beautiful spaces and get inspired for your next project.
          </p>
        </div>

        {/* Masonry-style Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all cursor-pointer ${
                index % 7 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <div className={`${
                index % 7 === 0 ? 'aspect-square' : 'aspect-[4/3]'
              } overflow-hidden`}>
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-16 text-center bg-white rounded-2xl p-12 shadow-lg">
          <div className="max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Follow Us on Instagram
            </h3>
            <p className="text-gray-600 mb-6">
              Get daily design inspiration and behind-the-scenes looks at our latest projects. Join our community of design enthusiasts!
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-xl transition-all transform hover:scale-105"
            >
              @eleganceinteriors
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
