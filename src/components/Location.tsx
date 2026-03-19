import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="contact" className="py-24 bg-arabian-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3">Visit Us</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-10">Location & Contact</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-arabian-black border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Address</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    8F3F+QG8, 5-31, Srisailam Highway,<br/>
                    Yerrakunta, Chandrayangutta,<br/>
                    Hyderabad, Telangana 500005
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-arabian-black border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Reservations & Orders</h4>
                  <a href="tel:08686026500" className="text-gold-500 hover:text-white transition-colors text-lg">
                    086860 26500
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-arabian-black border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-gold-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Opening Hours</h4>
                  <p className="text-gray-400 font-light">
                    Open Daily<br/>
                    12:00 PM - 3:00 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a 
                href="https://maps.google.com/?q=Al+Saud+Bait+Al+Mandi+Hyderabad" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gold-500 text-arabian-black font-semibold uppercase tracking-wider hover:bg-gold-400 transition-colors flex items-center justify-center"
              >
                <Navigation size={20} className="mr-2" />
                Get Directions
              </a>
              <a 
                href="tel:08686026500" 
                className="px-8 py-4 border border-gold-500 text-gold-500 font-semibold uppercase tracking-wider hover:bg-gold-500 hover:text-arabian-black transition-colors flex items-center justify-center"
              >
                Call Now
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] w-full border border-white/10"
          >
            {/* Embed Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.835496464523!2d78.4727189!3d17.299525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba2888888888b%3A0x8888888888888888!2sAl%20Saud%20Bait%20Al%20Mandi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Al Saud Bait Al Mandi Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
