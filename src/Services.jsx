import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

const Services = () => {
  const packages = [
    {
      name: 'Ceremony Package',
      price: 'From £XXX',
      description: 'Perfect for your wedding ceremony',
      features: [
        'Up to 3 songs during ceremony',
        'Pre-event consultation',
        'Personalized song selection',
        'Professional sound equipment',
        'Travel within 50 miles included'
      ],
      popular: false
    },
    {
      name: 'Full Day Package',
      price: 'From £XXX',
      description: 'Complete musical coverage',
      features: [
        'Ceremony performance',
        'Drinks reception (2 hours)',
        'Pre-event consultation',
        'Unlimited song requests',
        'Professional PA system',
        'Travel within 50 miles included',
        'Background music playlist'
      ],
      popular: true
    },
    {
      name: 'Evening Reception',
      price: 'From £XXX',
      description: 'Entertainment for your celebration',
      features: [
        'Up to 3 hours performance',
        'Mix of live songs & DJ service',
        'Pre-event consultation',
        'Song requests welcome',
        'Professional equipment',
        'Travel within 50 miles included'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-blush-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-serif font-bold text-gray-800 mb-4">
              Services & Packages
            </h1>
            <p className="text-xl text-gray-600">
              Tailored musical experiences for your special occasion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`rounded-2xl p-8 ${
                  pkg.popular
                    ? 'bg-gradient-to-br from-blush-400 to-blush-500 text-white shadow-xl scale-105'
                    : 'bg-white border-2 border-gray-100 shadow-lg'
                }`}
              >
                {pkg.popular && (
                  <div className="bg-white text-blush-400 text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                    MOST POPULAR
                  </div>
                )}
                <h3 className={`text-2xl font-serif font-bold mb-2 ${
                  pkg.popular ? 'text-white' : 'text-gray-800'
                }`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-4 ${
                  pkg.popular ? 'text-blush-100' : 'text-gray-600'
                }`}>
                  {pkg.description}
                </p>
                <p className={`text-3xl font-bold mb-6 ${
                  pkg.popular ? 'text-white' : 'text-blush-400'
                }`}>
                  {pkg.price}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <FiCheck className={`mr-2 flex-shrink-0 ${
                        pkg.popular ? 'text-white' : 'text-blush-400'
                      }`} />
                      <span className={`text-sm ${
                        pkg.popular ? 'text-blush-50' : 'text-gray-600'
                      }`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`block w-full py-3 px-6 rounded-full text-center font-medium transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-white text-blush-400 hover:bg-blush-50'
                      : 'bg-blush-400 text-white hover:bg-blush-500'
                  }`}
                >
                  Enquire Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-blush-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold text-center text-gray-800 mb-12">
              Additional Services
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Learn Your Special Song',
                  description: 'Have a unique song request? I\'ll learn it especially for your day.',
                  price: 'From £50'
                },
                {
                  title: 'Extended Hours',
                  description: 'Need me to stay longer? Additional hours available.',
                  price: '£100/hour'
                },
                {
                  title: 'Travel Beyond 50 Miles',
                  description: 'Happy to travel further! Mileage charges apply.',
                  price: '£0.50/mile'
                },
                {
                  title: 'Corporate Events',
                  description: 'Custom packages for business functions and galas.',
                  price: 'POA'
                }
              ].map((service, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
                    <span className="text-blush-400 font-bold">{service.price}</span>
                  </div>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold mb-4">
              Need a Custom Package?
            </h2>
            <p className="text-gray-300 mb-8">
              Every event is unique. Let's create something special together.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-blush-400 text-white rounded-full font-medium hover:bg-blush-500 transition-all duration-300"
            >
              Get a Quote
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;