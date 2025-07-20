import React from 'react';
import { Link } from 'react-router';
import { CalendarDays, MapPin, ShoppingBag, Info } from 'lucide-react';

const FoodCard = ({ food }) => {
    const { _id, foodName, foodImage, quantity, pickupLocation, status, expiredDate } = food;

    const formattedDate = new Date(expiredDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

    return (
        <div className="bg-white/70 backdrop-blur-md shadow-xl border border-gray-200 rounded-2xl p-5 m-2 transition-transform hover:scale-[1.02] hover:shadow-2xl flex flex-col">
            <img
                src={foodImage}
                alt={foodName}
                className="w-full h-48 object-cover rounded-xl mb-4 shadow-sm"
            />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">{foodName}</h2>
            <div className="space-y-1 text-sm text-gray-700">
                <p className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Quantity:</span> {quantity}
                </p>
                <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Location:</span> {pickupLocation}
                </p>
                <p className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Expiry:</span> {formattedDate}
                </p>
            </div>
            <div className="mt-3">
                <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${status === 'available'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                >
                    {status.toUpperCase()}
                </span>
            </div>
            <Link
                to={`/food/${_id}`}
                className="mt-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-xl hover:bg-blue-700 transition-all duration-200 ease-in-out text-sm font-medium mt-5"
            >
                <Info className="w-4 h-4" />
                View Details
            </Link>
        </div>
    );
};

export default FoodCard;
