import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  const packages = [
    { id: 1, title: "Manali Getaway", price: "₹12,999", image: "https://artwork.wallartprints.com/media/catalog/category/mountain-pictures.jpg" },
    { id: 2, title: "Goa Beach Escape", price: "₹9,999", image: "https://www.andrewshoemaker.com/images/640/radiance-makena-beach-sunset.jpg" },
    { id: 3, title: "Jaipur Heritage Tour", price: "₹7,499", image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Jai_Vilas_Palace_(_Scindia_Palace).jpg" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-cover bg-center" 
        style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?travel')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Discover the World with WanderLust</h1>
          <p className="text-lg md:text-xl mb-6">Your journey begins here. Explore, Dream, Discover.</p>
          <a href="/packages" className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">Explore Now</a>
        </motion.div>
      </section>

      {/* Featured Packages */}
      <section className="py-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-16">
          {packages.map((pkg) => (
            <motion.div 
              key={pkg.id} 
              whileHover={{ scale: 1.05 }} 
              className="bg-white shadow-lg rounded-xl overflow-hidden">
              <img src={pkg.image} alt={pkg.title} className="w-full h-56 object-cover" />
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold">{pkg.title}</h3>
                <p className="text-gray-500 mb-2">{pkg.price}</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">View Details</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white text-center px-6 md:px-16">
        <h2 className="text-3xl font-bold mb-10">Why Choose WanderLust?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-2">🌎 Trusted Service</h3>
            <p className="text-gray-600">Thousands of happy travelers across India.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">💰 Best Prices</h3>
            <p className="text-gray-600">Affordable packages with premium experiences.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">🕒 24/7 Support</h3>
            <p className="text-gray-600">We’re here to help you anytime, anywhere.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
