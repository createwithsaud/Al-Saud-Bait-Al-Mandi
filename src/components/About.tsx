import { motion } from 'motion/react';
import { Star, Users, Clock, Utensils } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Star className="text-gold-500" size={32} />,
      title: "9000+ Reviews",
      desc: "Rated 4.1 ⭐ by our beloved customers"
    },
    {
      icon: <Utensils className="text-gold-500" size={32} />,
      title: "Authentic Taste",
      desc: "Traditional Arabian recipes and spices"
    },
    {
      icon: <Users className="text-gold-500" size={32} />,
      title: "Perfect for Groups",
      desc: "Spacious seating for family and friends"
    },
    {
      icon: <Clock className="text-gold-500" size={32} />,
      title: "Late Night Dining",
      desc: "Open daily until 3:00 AM"
    }
  ];

  return (
    <section id="about" className="py-24 bg-arabian-dark relative">
      {/* Decorative pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(var(--color-gold-500) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3">Our Story</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Hyderabad's Most Popular <span className="text-gold-500">Mandi Destination</span>
            </h2>
            <h4 className="text-xl text-gray-300 mb-6 font-serif italic">
              ఆల్-సౌద్ బైత్ ఆల్-మంది
            </h4>
            <div className="space-y-4 text-gray-400 font-light leading-relaxed">
              <p>
                Welcome to Al Saud Bait Al Mandi, where culinary tradition meets royal hospitality. We bring the authentic flavors of the Arabian Peninsula straight to the heart of Hyderabad.
              </p>
              <p>
                Known for our perfectly slow-cooked meats, aromatic rice, and a blend of secret spices, we offer an unforgettable dining experience. Whether you're craving our signature Chicken Mandi, succulent Mutton, or a sweet Kunafa finish, every dish is crafted with passion.
              </p>
            </div>
            
            <div className="mt-10">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2070&auto=format&fit=crop" 
                alt="Restaurant Interior" 
                className="w-full h-64 object-cover rounded-sm border border-white/10"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-arabian-black p-8 border border-white/5 hover:border-gold-500/30 transition-colors group"
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-serif text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm font-light">{feature.desc}</p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
