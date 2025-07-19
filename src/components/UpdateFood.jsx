import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import axios from 'axios';
import Swal from 'sweetalert2';
import Loading from '../pages/Loading';

const UpdateFood = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [foodData, setFoodData] = useState(null);
    const [formData, setFormData] = useState({
        foodName: '',
        foodImage: '',
        quantity: '',
        pickupLocation: '',
        expiredDate: '',
        notes: ''
    });

    useEffect(() => {
        axios.get(`http://localhost:5000/food/${id}`)
            .then(res => {
                setFoodData(res.data);
                setFormData({
                    foodName: res.data.foodName || '',
                    foodImage: res.data.foodImage || '',
                    quantity: res.data.quantity || '',
                    pickupLocation: res.data.pickupLocation || '',
                    expiredDate: res.data.expiredDate?.split('T')[0] || '',
                    notes: res.data.notes || ''
                });
            });
    }, [id]);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        const updatedFood = { ...formData };

        try {
            await axios.put(`http://localhost:5000/food/${id}`, updatedFood);

            // ✅ Show SweetAlert2 success message
            Swal.fire({
                icon: 'success',
                title: 'Food Updated',
                text: 'Your food item has been successfully updated!',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK'
            }).then(() => {
                navigate('/manage-my-foods'); // ✅ Redirect after alert confirm
            });
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: 'error',
                title: 'Update Failed',
                text: 'Something went wrong while updating.',
            });
        }
    };

    if (!foodData) return <div className="text-center mt-10"><Loading></Loading></div>;

    return (
        <div className="max-w-3xl mx-auto my-10 p-8 bg-white shadow-md rounded-lg">
            <h2 className="text-3xl font-bold mb-6 text-center text-primary">Update Food</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="label">Food Name:</label>
                    <input
                        type="text"
                        name="foodName"
                        value={formData.foodName}
                        onChange={handleChange}
                        placeholder="Enter food name"
                        className="input input-bordered w-full"
                        required
                    />
                </div>
                <div>
                    <label className="label">Food Image URL:</label>
                    <input
                        type="text"
                        name="foodImage"
                        value={formData.foodImage}
                        onChange={handleChange}
                        placeholder="Image URL"
                        className="input input-bordered w-full"
                        required
                    />
                </div>
                <div>
                    <label className="label">Food Quantity:</label>
                    <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="e.g. 5 kg"
                        className="input input-bordered w-full"
                        required
                    />
                </div>
                <div>
                    <label className="label">Pickup Location:</label>
                    <input
                        type="text"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        placeholder="e.g. Dhaka, Bangladesh"
                        className="input input-bordered w-full"
                        required
                    />
                </div>
                <div>
                    <label className="label">Expiration Date:</label>
                    <input
                        type="date"
                        name="expiredDate"
                        value={formData.expiredDate}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="label">Additional Notes:</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Write any additional notes"
                        className="textarea textarea-bordered w-full"
                    />
                </div>
                <div className="md:col-span-2">
                    <button type="submit" className="btn btn-primary w-full">Update Food</button>
                </div>
            </form>
        </div>
    );
};

export default UpdateFood;
