import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import FoodCard from './FoodCard';

const Featured = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        axios.get('https://food-sharing-server-kappa-bice.vercel.app/featured-foods')
            .then(res => setFeatured(res.data))
            .catch(err => console.error("Failed to fetch featured foods", err));
    }, []);

    return (
        <section
            id="featured-foods"
            className="md:my-20 my-14 px-6 py-14 rounded-3xl max-w-7xl mx-auto
                bg-gradient-to-r from-green-100 via-lime-100 to-emerald-200
                shadow-lg border border-green-200"
        >
            <div className="text-center space-y-4 max-w-2xl mx-auto">
                <h2 className="font-extrabold text-3xl md:text-4xl text-green-900 drop-shadow-md">
                    Featured Foods
                </h2>
                <p className="opacity-90 text-base md:text-lg text-green-800">
                    Discover the most available food items generously shared by our community. Fresh, ready-to-pick, and waiting for someone in need.
                </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featured.map((food) => (
                    <FoodCard key={food._id} food={food} />
                ))}
            </div>

            <div className="flex justify-center mt-16">
                <Link to="/available-foods">
                    <button className="bg-green-600 hover:bg-green-700 px-10 py-3 text-lg text-white rounded-full shadow-lg
                        hover:scale-105 transition-transform duration-300">
                        Show All
                    </button>
                </Link>
            </div>
        </section>
    );
};

export default Featured;
