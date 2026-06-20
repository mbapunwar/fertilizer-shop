import { Link } from 'react-router-dom';
import { FaLeaf, FaHandshake, FaGlobe, FaCheckCircle } from 'react-icons/fa';

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 md:p-16 mb-12 text-center border-t-4 border-primary">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
          About <span className="text-primary-dark">Shivam KSK</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Welcome to Shivam Krushi Seva Kendra (KSK), your most trusted partner in modern agriculture. 
          For years, we have been dedicated to empowering farmers and home gardeners with premium-grade 
          fertilizers, pesticides, and seeds to ensure bountiful, healthy, and sustainable harvests.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white rounded-xl shadow-lg p-8 transform hover:-translate-y-1 transition-all">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center text-primary-dark mb-6">
            <FaLeaf size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is simple: to provide accessible, high-quality, and scientifically-backed 
            agricultural inputs to our local farming community. We strive to improve crop yields and 
            soil health while promoting sustainable farming practices that protect our environment for 
            future generations.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8 transform hover:-translate-y-1 transition-all">
          <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center text-secondary mb-6">
            <FaGlobe size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            We envision a future where every farmer has the knowledge and resources to achieve maximum 
            productivity with minimal ecological impact. Shivam KSK aims to be at the forefront of 
            agricultural innovation, constantly expanding our catalog with the best organic and inorganic solutions.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Why Choose Shivam KSK?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <FaCheckCircle className="text-primary text-3xl mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Premium Quality</h3>
            <p className="text-gray-600">We source our products only from certified, top-tier manufacturers to guarantee effectiveness and safety.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <FaHandshake className="text-primary text-3xl mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Expert Guidance</h3>
            <p className="text-gray-600">Our experienced staff is always ready to provide personalized advice on soil health and pest management.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <FaLeaf className="text-primary text-3xl mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Organic Options</h3>
            <p className="text-gray-600">We offer a wide selection of bio-fertilizers and organic solutions for eco-conscious farming.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-800 text-white rounded-2xl p-10 text-center shadow-2xl">
        <h2 className="text-3xl font-bold mb-4">Ready to boost your crop yield?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Explore our extensive catalog of fertilizers and agricultural products to find exactly what your soil needs.
        </p>
        <Link 
          to="/products" 
          className="bg-primary hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full transition-colors text-lg shadow-lg hover:shadow-green-500/50 inline-block"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default AboutPage;
