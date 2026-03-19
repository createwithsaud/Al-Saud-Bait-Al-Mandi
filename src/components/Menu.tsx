import { motion } from 'motion/react';

export default function Menu() {
  const menuItems = [
    {
      name: "Chicken Mandi",
      desc: "Slow-cooked tender chicken over fragrant spiced rice.",
      price: "₹₹",
      image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Mutton Mandi",
      desc: "Fall-off-the-bone mutton served with traditional mandi rice.",
      price: "₹₹₹",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1913&auto=format&fit=crop"
    },
    {
      name: "Special Mix Platter",
      desc: "A royal feast featuring a mix of chicken, mutton, and fish.",
      price: "₹₹₹",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Tandoori Chicken",
      desc: "Classic clay oven roasted chicken with smoky flavors.",
      price: "₹₹",
      image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=2071&auto=format&fit=crop"
    },
    {
      name: "Batair Mandi",
      desc: "Exquisite quail meat served over our signature rice.",
      price: "₹₹",
      image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Kunafa",
      desc: "Traditional Middle Eastern sweet cheese pastry.",
      price: "₹",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=2080&auto=format&fit=crop"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-arabian-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3"
          >
            Culinary Excellence
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-white"
          >
            Menu Highlights
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-gold-500 mx-auto mt-6"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden bg-arabian-dark border border-white/5"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-arabian-black via-arabian-black/50 to-transparent opacity-80"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6">
                <div className="flex justify-between items-end mb-2">
                  <h4 className="text-2xl font-serif text-white group-hover:text-gold-500 transition-colors">{item.name}</h4>
                  <span className="text-gold-500 font-medium">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm font-light line-clamp-2">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center p-1 border border-gold-500/30 bg-arabian-dark">
            <div className="px-6 py-3 border border-gold-500/30">
              <p className="text-gray-300 font-light italic">
                <span className="text-gold-500 font-medium not-italic">Chef's Special:</span> Enjoy our complimentary signature Bone Soup and Tomato Soup with every Mandi order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
