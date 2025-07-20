import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import FoodCard from './FoodCard';

const Featured = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/featured-foods')
            .then(res => setFeatured(res.data))
            .catch(err => console.error("Failed to fetch featured foods", err));
    }, []);

    return (
        <div id="featured-foods" className="md:my-20 my-14 px-4">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
                <h2 className="font-bold text-3xl md:text-4xl text-blue-800">Featured Foods</h2>
                <p className="opacity-80 text-base md:text-lg">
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
                    <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 text-lg text-white rounded-lg shadow-md hover:scale-105 transition-transform duration-200">
                        Show All
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Featured;
