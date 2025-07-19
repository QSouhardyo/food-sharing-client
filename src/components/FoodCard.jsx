import React from 'react';
import { Link } from 'react-router';

const FoodCard = ({ food }) => {
    const { _id, foodName, foodImage, quantity, pickupLocation, status, expiredDate } = food;

    return (
        <div className="bg-white shadow-md rounded-xl p-4 m-2 border hover:shadow-lg transition flex flex-col">
            <img src={foodImage} alt={foodName} className="w-full h-48 object-cover rounded-md mb-4" />
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{foodName}</h2>
            <p><span className="font-medium">Quantity:</span> {quantity}</p>
            <p><span className="font-medium">Location:</span> {pickupLocation}</p>
            <p><span className="font-medium">Expiry:</span> {new Date(expiredDate).toLocaleString()}</p>
            <p className={`font-medium ${status === 'available' ? 'text-green-600' : 'text-orange-600'}`}>
                Status: {status}
            </p>
            <Link
                to={`/food/${_id}`}
                className="mt-auto inline-block bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 text-center"
            >
                View Details
            </Link>
        </div>
    );
};

export default FoodCard;
