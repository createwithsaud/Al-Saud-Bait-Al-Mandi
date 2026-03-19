import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2071&auto=format&fit=crop",
      alt: "Mandi Platter",
      className: "md:col-span-2 md:row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=2080&auto=format&fit=crop",
      alt: "Kunafa Dessert",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=2071&auto=format&fit=crop",
      alt: "Tandoori Chicken",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2070&auto=format&fit=crop",
      alt: "Restaurant Ambiance",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
      alt: "Night Vibe",
      className: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-arabian-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3"
          >
            Visual Feast
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-white"
          >
            Our Gallery
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-4">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group ${img.className}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-arabian-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif text-xl tracking-wider">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
