import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHeart, FiMusic, FiStar } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-2">

        {/* Left side - Photo */}
        <div className="relative min-h-[60vh] md:min-h-screen">
          <img
            src="/singer-photo1.jpg"
            alt="Anne - Wedding and Events Singer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>

        {/* Right side - Text */}
        <div className="relative flex items-center justify-center bg-[#4b1728]">

          {/* Burgundy translucent background */}
          <div className="absolute inset-0 bg-[#4b1728]/85 backdrop-blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-blush-50/20 to-white z-0" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-xl px-8 py-16 text-center"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Charr Anne <span className="text-blush-400">Vocals</span>
            </h1>

            <p className="text-xl md:text-2xl text-white mb-4 font-light">
              Wedding & Events Singer
            </p>

            <p className="text-lg text-white/80 mb-10 italic">
              "Singing love into your day"
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-blush-400 text-white rounded-full font-medium hover:bg-blush-500 transition-all duration-300 shadow-lg"
              >
                Book Your Date
              </Link>

              <Link
                to="/services"
                className="px-8 py-4 border-2 border-white text-white rounded-full font-medium hover:bg-white hover:text-[#4b1728] transition-all duration-300"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>

      </section>


      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-6">
              Creating Unforgettable Moments Through Music
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Based in Lincolnshire but traveling UK-wide and beyond, I specialize in bringing 
              elegance and emotion to your special day. Whether it's your wedding ceremony, 
              reception, or a corporate event, I'll provide professional, captivating vocals 
              that will leave your guests mesmerized.
            </p>
            <div className="flex justify-center space-x-8 text-blush-400">
              <div className="flex flex-col items-center">
                <FiHeart className="text-3xl mb-2" />
                <span className="text-sm text-gray-600">Passionate</span>
              </div>
              <div className="flex flex-col items-center">
                <FiMusic className="text-3xl mb-2" />
                <span className="text-sm text-gray-600">Professional</span>
              </div>
              <div className="flex flex-col items-center">
                <FiStar className="text-3xl mb-2" />
                <span className="text-sm text-gray-600">Premium</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-blush-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold text-center text-gray-800 mb-12">
              What I Offer
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Wedding Ceremonies',
                  description: 'Beautiful vocals for your walk down the aisle and throughout your ceremony.',
                  icon: '💍'
                },
                {
                  title: 'Reception Entertainment',
                  description: 'Elegant background music or show-stopping performances for your celebration.',
                  icon: ''
                },
                {
                  title: 'Corporate Events',
                  description: 'Professional entertainment for galas, parties, and business functions.',
                  icon: ''
                }
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/services"
                className="inline-block px-8 py-3 border-2 border-blush-400 text-blush-400 rounded-full font-medium hover:bg-blush-400 hover:text-white transition-all duration-300"
              >
                Explore All Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Make Your Day Special?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Let's discuss how I can add the perfect musical touch to your event.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-blush-400 text-white rounded-full font-medium hover:bg-blush-500 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get In Touch Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;