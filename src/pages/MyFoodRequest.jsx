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
            .get(`http://localhost:5000/my-food-request?email=${user.email}`, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            })
            .then((res) => {
                setRequestedFoods(res.data);
            })
            .catch((err) => {
                // console.error("Failed to fetch requested foods:", err);
            })
            .finally(() => setLoading(false));
    }, [user, authToken]);

    if (loading) return <p className="text-center mt-10">Loading your requests...</p>;

    if (!requestedFoods.length)
        return <p className="text-center mt-10">You have no food requests yet.</p>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-6 text-center">My Food Requests</h2>

            <div className="overflow-x-auto">
                <table className="table-auto w-full border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border border-gray-300 px-4 py-2">Food Image</th>
                            <th className="border border-gray-300 px-4 py-2">Food ID</th>
                            <th className="border border-gray-300 px-4 py-2">Food Name</th>
                            <th className="border border-gray-300 px-4 py-2">Donor Name</th>
                            <th className="border border-gray-300 px-4 py-2">Donator Email</th>
                            <th className="border border-gray-300 px-4 py-2">User Email</th>
                            <th className="border border-gray-300 px-4 py-2">Pickup Location</th>
                            <th className="border border-gray-300 px-4 py-2">Expire Date</th>
                            <th className="border border-gray-300 px-4 py-2">Request Date</th>
                            <th className="border border-gray-300 px-4 py-2">Additional Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requestedFoods.map((food) => (
                            <tr key={food._id} className="hover:bg-gray-50">
                                <td className="border border-gray-300 px-4 py-2">
                                    <img
                                        src={food.foodImage}
                                        alt={food.foodName}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                </td>
                                <td className="border border-gray-300 px-4 py-2">{food._id}</td>
                                <td className="border border-gray-300 px-4 py-2">{food.foodName}</td>
                                <td className="border border-gray-300 px-4 py-2">{food.donorName}</td>
                                <td className="border border-gray-300 px-4 py-2">{food.donorEmail}</td>
                                <td className="border border-gray-300 px-4 py-2">{food.requestedBy}</td>
                                <td className="border border-gray-300 px-4 py-2">{food.pickupLocation}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    {new Date(food.expiredDate).toLocaleString()}
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                    {new Date(food.requestDate).toLocaleString()}
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                    {food.additionalNotes || "-"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyFoodRequest;