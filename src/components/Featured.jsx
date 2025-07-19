import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import FoodCard from './FoodCard';

const Featured = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/featured-foods')
            .then(res => setFeatured(res.data))
            .catch(err => console.error("Failed to fetch featured books", err));
    }, []);

    return (
        <div id="groups" className="md:my-16 my-10">
            <div className="text-center space-y-3">
                <h2 className="font-bold text-3xl">Featured Groups</h2>
                <p className="opacity-80">
                    Dive into exciting hobby communities — explore clubs for painting, running, reading, and more near you!
                </p>
            </div>

            <div className="mt-10 grid lg:grid-cols-3 gap-8">
                {featured.map((food) => (
                    <FoodCard key={food._id} food={food} />
                ))}
            </div>

            <div className="flex justify-center mt-16">
                <button className="bg-blue-700 px-7 py-3 text-lg hover:cursor-pointer rounded-lg text-white outline-none btn-lg hover:scale-105 transition-transform">
                    <Link to={`/available-foods`}>Show All</Link>
                </button>
            </div>
        </div>
    );
};

export default Featured;
