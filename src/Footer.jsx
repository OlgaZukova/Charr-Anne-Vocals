import { FiInstagram, FiFacebook, FiYoutube, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              Charr Anne <span className="text-blush-400">Vocals</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Wedding & Events Singer 💕🎶 💍<br />
              Singing love into your day ❤️<br />
              Lincolnshire based but travel UK-wide & Beyond
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/" className="hover:text-blush-400 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-blush-400 transition-colors">About</a></li>
              <li><a href="/services" className="hover:text-blush-400 transition-colors">Services</a></li>
              <li><a href="/contact" className="hover:text-blush-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <a href="mailto:hello@charrannevocals.com" className="flex items-center space-x-2 text-gray-400 hover:text-blush-400 transition-colors">
                <FiMail />
                <span className="text-sm">hello@charrannevocals.com</span>
              </a>
              <div className="flex space-x-4 pt-2">
                <a href="#" className="text-gray-400 hover:text-blush-400 transition-colors">
                  <FiInstagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blush-400 transition-colors">
                  <FiFacebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blush-400 transition-colors">
                  <FiYoutube size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Charr Anne Vocals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;