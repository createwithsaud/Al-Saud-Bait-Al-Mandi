import { motion } from 'motion/react';
import { CheckCircle2, ShoppingBag, Truck, UtensilsCrossed } from 'lucide-react';

export default function Services() {
  const services = [
    { icon: <UtensilsCrossed size={24} />, name: "Premium Dine-in" },
    { icon: <ShoppingBag size={24} />, name: "Quick Takeaway" },
    { icon: <Truck size={24} />, name: "No-contact Delivery" },
    { icon: <CheckCircle2 size={24} />, name: "Online Ordering" },
  ];

  return (
    <section className="py-20 bg-brown-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23d4af37\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">How would you like to dine?</h2>
            <p className="text-gray-300 font-light">Experience our authentic flavors wherever you are. We offer multiple ways to enjoy Al Saud.</p>
          </motion.div>

          <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-arabian-black/50 backdrop-blur-sm border border-gold-500/20 p-6 flex flex-col items-center text-center hover:bg-gold-500 hover:text-arabian-black transition-all duration-300 group"
              >
                <div className="text-gold-500 mb-4 group-hover:text-arabian-black transition-colors">
                  {service.icon}
                </div>
                <h4 className="font-medium text-sm uppercase tracking-wider text-white group-hover:text-arabian-black">{service.name}</h4>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
