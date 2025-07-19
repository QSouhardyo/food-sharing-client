import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import FoodCard from './FoodCard';

const Featured = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/featured-foods')
            .then(res => setFeatured(res.data))
            .catch(err => console.error("Failed to fetch featured books", err));
    }, []);

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Featured Foods</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {
                    featured.map(food => <FoodCard key={food._id} food={food} ></FoodCard>)
                }
            </div>
        </div>
    );
};

export default Featured;
