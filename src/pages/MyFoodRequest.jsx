import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../providers/AuthProvider";

const MyFoodRequest = () => {
    const { user, authToken } = useContext(AuthContext);
    const [requestedFoods, setRequestedFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;
        setLoading(true);

        axios
            .get(`https://food-sharing-server-kappa-bice.vercel.app/my-food-request?email=${user.email}`, {
                headers: { Authorization: `Bearer ${authToken}` },
            })
            .then((res) => setRequestedFoods(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [user, authToken]);

    if (loading)
        return <p className="text-center mt-10 text-lg text-gray-600">Loading your requests...</p>;

    if (!requestedFoods.length)
        return <p className="text-center mt-10 text-lg text-gray-600">You have no food requests yet.</p>;

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h2 className="text-3xl font-extrabold mb-6 text-center text-green-800">My Food Requests</h2>

            <div className="overflow-x-auto rounded-lg shadow-lg border border-green-300">
                <table className="min-w-[900px] w-full border-collapse text-left">
                    <thead className="bg-gradient-to-r from-green-200 to-green-300 text-green-900">
                        <tr>
                            <th className="p-4 rounded-tl-lg border border-green-300">Food Image</th>
                            <th className="p-4 border border-green-300">Food ID</th>
                            <th className="p-4 border border-green-300">Food Name</th>
                            <th className="p-4 border border-green-300">Donor Name</th>
                            <th className="p-4 border border-green-300">Donor Email</th>
                            <th className="p-4 border border-green-300">User Email</th>
                            <th className="p-4 border border-green-300">Pickup Location</th>
                            <th className="p-4 border border-green-300">Expire Date</th>
                            <th className="p-4 border border-green-300">Request Date</th>
                            <th className="p-4 rounded-tr-lg border border-green-300">Additional Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requestedFoods.map((food) => (
                            <tr
                                key={food._id}
                                className="hover:bg-green-50 transition-colors duration-200 border-b border-green-100"
                            >
                                <td className="p-3 border border-green-300">
                                    <img
                                        src={food.foodImage}
                                        alt={food.foodName}
                                        className="w-16 h-16 object-cover rounded shadow"
                                    />
                                </td>
                                <td className="p-3 border border-green-300 font-mono text-sm">{food._id}</td>
                                <td className="p-3 border border-green-300 font-semibold">{food.foodName}</td>
                                <td className="p-3 border border-green-300">{food.donorName}</td>
                                <td className="p-3 border border-green-300 truncate max-w-[150px]">{food.donorEmail}</td>
                                <td className="p-3 border border-green-300 truncate max-w-[150px]">{food.requestedBy}</td>
                                <td className="p-3 border border-green-300">{food.pickupLocation}</td>
                                <td className="p-3 border border-green-300 whitespace-nowrap">
                                    {new Date(food.expiredDate).toLocaleDateString()}
                                </td>
                                <td className="p-3 border border-green-300 whitespace-nowrap">
                                    {new Date(food.requestDate).toLocaleDateString()}
                                </td>
                                <td className="p-3 border border-green-300">{food.additionalNotes || "-"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyFoodRequest;
