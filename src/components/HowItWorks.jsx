import React from 'react';

const HowItWorks = () => {
    return (
        <div>
            <div className="bg-gray-100 py-16 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-6">How Our Platform Works</h2>
                    <p className="mb-6 text-lg">Our community food-sharing platform lets you share excess food with those in need. Donors post food, and recipients can request it with a single click.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                        <div className="p-6 bg-white rounded shadow">
                            <h3 className="font-semibold text-xl mb-2">1. Add Food</h3>
                            <p>Donors easily post available surplus food with pickup details.</p>
                        </div>
                        <div className="p-6 bg-white rounded shadow">
                            <h3 className="font-semibold text-xl mb-2">2. View & Request</h3>
                            <p>Users can browse foods and request what they need.</p>
                        </div>
                        <div className="p-6 bg-white rounded shadow">
                            <h3 className="font-semibold text-xl mb-2">3. Pick Up</h3>
                            <p>Recipient picks up the food from the mentioned location.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;