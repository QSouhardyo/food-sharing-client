import React from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaEye, FaHandHoldingHeart } from 'react-icons/fa';

const HowItWorks = () => {
    return (
        <section className="bg-gradient-to-br rounded-3xl mb-5 from-green-50 via-white to-yellow-50 py-16 px-4">
            <div className="max-w-6xl mx-auto text-center">
                <motion.h2
                    className="text-4xl font-extrabold mb-4 text-gray-800"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    How Our Platform Works
                </motion.h2>
                <motion.p
                    className="text-lg text-gray-600 max-w-3xl mx-auto mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    Share excess food with your local community. Donors post items, and recipients can request them easily with a single click.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Step 1 */}
                    <motion.div
                        className="bg-white shadow-lg rounded-2xl p-8 border-t-4 border-green-500"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="text-green-600 text-4xl mb-4">
                            <FaPlus />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">1. Add Food</h3>
                        <p className="text-gray-600">Donors easily post available surplus food with pickup details.</p>
                    </motion.div>

                    {/* Step 2 */}
                    <motion.div
                        className="bg-white shadow-lg rounded-2xl p-8 border-t-4 border-yellow-500"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="text-yellow-500 text-4xl mb-4">
                            <FaEye />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">2. View & Request</h3>
                        <p className="text-gray-600">Users browse foods and request the items they need.</p>
                    </motion.div>

                    {/* Step 3 */}
                    <motion.div
                        className="bg-white shadow-lg rounded-2xl p-8 border-t-4 border-pink-500"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="text-pink-500 text-4xl mb-4">
                            <FaHandHoldingHeart />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">3. Pick Up</h3>
                        <p className="text-gray-600">Recipient picks up the food from the provided location.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
