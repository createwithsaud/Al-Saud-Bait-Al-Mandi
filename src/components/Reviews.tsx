import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      text: "Authentic Arabian mandi experience, juicy and well-cooked meat. The ambiance is perfect for family dinners.",
      author: "Mohammed R.",
      rating: 5
    },
    {
      text: "One of the most flavorful mandi in Hyderabad. The complimentary bone soup is a game changer!",
      author: "Syed A.",
      rating: 5
    },
    {
      text: "Great place to chill with friends and family. Open late night which is perfect for midnight cravings.",
      author: "Rahul K.",
      rating: 4
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-arabian-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 text-center lg:text-left"
          >
            <h3 className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3">Testimonials</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">What Our Guests Say</h2>
            
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
              <div className="text-5xl font-serif text-white">4.1</div>
              <div>
                <div className="flex text-gold-500 mb-1">
                  {[...Array(4)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                  <Star size={20} fill="currentColor" className="opacity-50" />
                </div>
                <div className="text-gray-400 text-sm">Based on 9,230 reviews</div>
              </div>
            </div>
            
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-block mt-6 text-gold-500 border-b border-gold-500 pb-1 hover:text-white hover:border-white transition-colors uppercase tracking-wider text-sm font-medium">
              Read all on Google
            </a>
          </motion.div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-arabian-black p-8 border border-white/5 relative"
              >
                <Quote className="absolute top-6 right-6 text-white/5" size={48} />
                <div className="flex text-gold-500 mb-6">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 font-light italic mb-6 relative z-10 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="text-white font-medium uppercase tracking-wider text-sm">
                  - {review.author}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
