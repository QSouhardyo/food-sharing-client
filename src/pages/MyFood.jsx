import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../providers/AuthProvider';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const MyFood = () => {
    const { user, authToken } = useContext(AuthContext);
    const [myFoods, setMyFoods] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.email) {
            axios.get(`https://food-sharing-server-kappa-bice.vercel.app/my-foods?email=${user.email}`, {
                headers: { Authorization: `Bearer ${authToken}` }
            })
                .then(res => setMyFoods(res.data))
                .catch(() => toast.error("Failed to fetch your foods"));
        }
    }, [user, authToken]);

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`https://food-sharing-server-kappa-bice.vercel.app/foods/${id}`, {
                    headers: { Authorization: `Bearer ${authToken}` }
                });
                setMyFoods(myFoods.filter(food => food._id !== id));
                Swal.fire('Deleted!', 'Your food has been deleted.', 'success');
            } catch {
                toast.error("Failed to delete food");
            }
        }
    };

    const handleUpdateClick = (id) => {
        navigate(`/update-food/${id}`);
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-extrabold text-center mb-8 text-green-800">Manage My Foods</h2>
            <div className="overflow-x-auto rounded-lg shadow-md border border-green-200">
                <table className="table-auto w-full min-w-[700px] text-left">
                    <thead className="bg-gradient-to-r from-green-200 to-green-300 text-green-900">
                        <tr>
                            <th className="p-4 rounded-tl-lg">Image</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Location</th>
                            <th className="p-4">Expiry Date</th>
                            <th className="p-4 rounded-tr-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myFoods.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center p-8 text-gray-500">
                                    No food items found. Please add some foods!
                                </td>
                            </tr>
                        ) : (
                            myFoods.map(food => (
                                <tr key={food._id} className="border-b border-green-100 hover:bg-green-50 transition-colors duration-200">
                                    <td className="p-3">
                                        <img
                                            src={food.foodImage}
                                            alt={food.foodName}
                                            className="w-16 h-16 rounded-lg object-cover shadow-sm"
                                        />
                                    </td>
                                    <td className="p-3 font-semibold text-green-900">{food.foodName}</td>
                                    <td className="p-3">{food.quantity}</td>
                                    <td className="p-3">{food.pickupLocation}</td>
                                    <td className="p-3">{new Date(food.expiredDate).toLocaleDateString()}</td>
                                    <td className="p-3 flex gap-3">
                                        <button
                                            onClick={() => handleUpdateClick(food._id)}
                                            className="btn btn-sm bg-green-600 text-white hover:bg-green-700 flex items-center gap-2"
                                            aria-label="Edit Food"
                                        >
                                            <FaEdit />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(food._id)}
                                            className="btn btn-sm bg-red-600 text-white hover:bg-red-700 flex items-center gap-2"
                                            aria-label="Delete Food"
                                        >
                                            <FaTrash />
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyFood;
