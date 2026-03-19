import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-arabian-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <a href="#home" className="flex flex-col mb-6 inline-block">
              <span className="font-serif text-3xl font-bold text-gold-500 tracking-wider">
                AL SAUD
              </span>
              <span className="text-sm text-gray-300 tracking-[0.2em] uppercase">
                Bait Al Mandi
              </span>
            </a>
            <p className="text-gray-400 font-light leading-relaxed max-w-md mb-8">
              Experience the true taste of Arabia in Hyderabad. Premium ingredients, traditional recipes, and unforgettable dining moments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-gold-500 transition-colors font-light">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-gold-500 transition-colors font-light">About Us</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-gold-500 transition-colors font-light">Menu</a></li>
              <li><a href="#reviews" className="text-gray-400 hover:text-gold-500 transition-colors font-light">Reviews</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-gold-500 transition-colors font-light">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Business Hours</h4>
            <ul className="space-y-3 text-gray-400 font-light">
              <li className="flex justify-between">
                <span>Monday - Sunday</span>
                <span className="text-gold-500">12:00 PM - 3:00 AM</span>
              </li>
              <li className="mt-4 pt-4 border-t border-white/10">
                <span className="block text-sm text-gray-500 mb-1">For Delivery:</span>
                <span className="text-white">Available till 2:30 AM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-500 text-sm font-light">
            &copy; {new Date().getFullYear()} Al Saud Bait Al Mandi. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 space-x-4 text-sm text-gray-500 font-light">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
