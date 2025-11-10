import React from "react";
import { motion } from "framer-motion";

const Packages = () => {
  const packages = [
    {
      id: 1,
      title: "Manali Adventure Trip",
      description: "5 Days / 4 Nights – Snowy peaks, paragliding, and scenic valleys.",
      price: "₹12,999",
      image: "https://source.unsplash.com/600x400/?manali,mountains"
    },
    {
      id: 2,
      title: "Goa Beach Retreat",
      description: "3 Days / 2 Nights – Sun, sand, parties, and peaceful beaches.",
      price: "₹9,499",
      image: "https://source.unsplash.com/600x400/?goa,beach"
    },
    {
      id: 3,
      title: "Jaipur Heritage Tour",
      description: "4 Days / 3 Nights – Explore forts, palaces, and the royal culture.",
      price: "₹7,999",
      image: "https://source.unsplash.com/600x400/?jaipur,palace"
    },
    {
      id: 4,
      title: "Kashmir Paradise Escape",
      description: "6 Days / 5 Nights – Dal Lake, snow adventures, and mountain bliss.",
      price: "₹14,499",
      image: "https://source.unsplash.com/600x400/?kashmir,valley"
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-16 px-6 md:px-16">
      <h2 className="text-4xl font-bold text-center mb-13">Explore Our Travel Packages</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {packages.map((pkg) => (
          <motion.div
            key={pkg.id}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white shadow-lg rounded-xl overflow-hidden"
          >
            <img src={pkg.image} alt={pkg.title} className="w-full h-56 object-cover" />
            <div className="p-5">
              <h3 className="text-2xl font-semibold mb-2">{pkg.title}</h3>
              <p className="text-gray-600 mb-4">{pkg.description}</p>
              <p className="text-blue-600 font-semibold mb-4">{pkg.price}</p>
              <button className="bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-500 transition">
                Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
