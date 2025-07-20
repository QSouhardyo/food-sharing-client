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
        axios.get(`https://food-sharing-server-kappa-bice.vercel.app/food/${id}`)
            .then(res => {
                setFoodData(res.data);
                setFormData({
                    foodName: res.data.foodName || '',
                    foodImage: res.data.foodImage || '',
                    quantity: res.data.quantity || '',
                    pickupLocation: res.data.pickupLocation || '',
                    expiredDate: res.data.expiredDate?.split('T')[0] || '',
                    notes: res.data.additionalNotes || ''
                });
            })
            .catch(err => {
                console.error('Failed to fetch food data:', err);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Failed to load food data.',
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
            await axios.put(`https://food-sharing-server-kappa-bice.vercel.app/food/${id}`, updatedFood);
            Swal.fire({
                icon: 'success',
                title: 'Food Updated',
                text: 'Your food item has been successfully updated!',
                confirmButtonColor: '#22c55e',
            }).then(() => {
                navigate('/manage-my-foods');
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

    if (!foodData) {
        return <div className="text-center mt-10"><Loading /></div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h2 className="text-4xl font-bold text-center mb-10 text-indigo-600">
                ✏️ Update Food Information
            </h2>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg space-y-6 border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block font-semibold mb-2">🍽️ Food Name</label>
                        <input
                            name="foodName"
                            type="text"
                            value={formData.foodName}
                            onChange={handleChange}
                            placeholder="e.g., Chicken Curry"
                            className="input input-bordered w-full"
                            required
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">📷 Food Image URL</label>
                        <input
                            name="foodImage"
                            type="url"
                            value={formData.foodImage}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="input input-bordered w-full"
                            required
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">🔢 Quantity</label>
                        <input
                            name="quantity"
                            type="text"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="e.g., 5 servings"
                            className="input input-bordered w-full"
                            required
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">📍 Pickup Location</label>
                        <input
                            name="pickupLocation"
                            type="text"
                            value={formData.pickupLocation}
                            onChange={handleChange}
                            placeholder="e.g., Mirpur-1, Dhaka"
                            className="input input-bordered w-full"
                            required
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">📅 Expiration Date</label>
                        <input
                            name="expiredDate"
                            type="date"
                            value={formData.expiredDate}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block font-semibold mb-2">📝 Additional Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Any special info?"
                            className="textarea textarea-bordered w-full"
                        />
                    </div>
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        className="btn btn-success w-full text-lg"
                    >
                        Update Food
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateFood;
