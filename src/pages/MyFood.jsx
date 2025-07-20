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
            axios.get(`http://localhost:5000/my-foods?email=${user.email}`, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            })
                .then(res => setMyFoods(res.data))
                .catch(err => {
                    // console.error(err);
                    toast.error("Failed to fetch your foods");
                });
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
                await axios.delete(`http://localhost:5000/foods/${id}`, {
                    headers: {
                        Authorization: `Bearer ${authToken}`,
                    },
                });
                setMyFoods(myFoods.filter(food => food._id !== id));
                Swal.fire(
                    'Deleted!',
                    'Your food has been deleted.',
                    'success'
                );
            } catch (error) {
                console.error(error);
                toast.error("Failed to delete food");
            }
        }
    };

    const handleUpdateClick = (id) => {
        navigate(`/update-food/${id}`);
    };

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h2 className="text-2xl text-center font-bold mb-4">Manage My Foods</h2>
            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Qty</th>
                            <th>Location</th>
                            <th>Expiry</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myFoods.map(food => (
                            <tr key={food._id}>
                                <td><img src={food.foodImage} alt={food.foodName} className="w-16 h-16 object-cover rounded" /></td>
                                <td>{food.foodName}</td>
                                <td>{food.quantity}</td>
                                <td>{food.pickupLocation}</td>
                                <td>{new Date(food.expiredDate).toLocaleDateString()}</td>
                                <td className="flex gap-2">
                                    <button onClick={() => handleUpdateClick(food._id)} className="btn btn-sm btn-info text-white"><FaEdit /></button>
                                    <button onClick={() => handleDelete(food._id)} className="btn btn-sm btn-error text-white"><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyFood;