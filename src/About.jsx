import { motion } from 'framer-motion';

const About = () => {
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
              About Me
            </h1>
            <p className="text-xl text-gray-600">
              Your voice for life's most precious moments
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              
            >
              {/* Photo */}
            <div className="mb-8 flex justify-center">
            <img 
                src="/singer-photo2.png" 
                alt="Charr Anne - Vocalist"
                className="w-full max-w-md h-auto object-cover rounded-2xl shadow-lg"
                
            />
            </div>
              <div className="text-center p-8">
        
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-serif font-bold text-gray-800 mb-6">
                A Passion for Performance
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Music has been my life's passion from a young age. With years of training 
                  and performance experience, I've dedicated my career to bringing joy and 
                  emotion to special occasions through the power of voice.
                </p>
                <p>
                  Based in the beautiful county of Lincolnshire, I'm fortunate to travel 
                  across the UK and beyond, making each event unique with personalized 
                  musical selections that resonate with you and your guests.
                </p>
                <p>
                  Whether you're planning an intimate ceremony or a grand celebration, 
                  I work closely with you to understand your vision and create the perfect 
                  musical atmosphere for your special day.
                </p>


              </div>



              <div className="mt-12 pt-12 border-t border-gray-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Why Choose Me?</h3>
                <ul className="space-y-3">
                  {[
                    'Professional, polished performances',
                    'Extensive repertoire across multiple genres',
                    'Personalized service tailored to your needs',
                    'High-quality sound equipment available',
                    'Flexible and easy to work with',
                    'Fully insured and DBS checked'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blush-400 mr-2">✓</span>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-blush-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold text-center text-gray-800 mb-12">
              Kind Words
            </h2>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <p className="text-gray-600 italic text-lg mb-4">
                "Charr Anne made our wedding day absolutely magical. Her voice was stunning, 
                and she created the perfect atmosphere for our ceremony. We received so many 
                compliments from our guests!"
              </p>
              <p className="text-gray-800 font-semibold">— Sarah & James</p>
              <p className="text-gray-500 text-sm">Wedding, 2024</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;