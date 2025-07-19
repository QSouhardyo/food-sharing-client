import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import axios from "axios";
import Swal from "sweetalert2";

const AddFood = () => {
    const { user, authToken } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);

    const handleAddFood = (e) => {
        e.preventDefault();
        setLoading(true);

        const form = e.target;
        const foodName = form.foodName.value;
        const foodImage = form.foodImage.value;
        const quantity = form.quantity.value;
        const pickupLocation = form.pickupLocation.value;
        const expiredDate = form.expiredDate.value;
        const notes = form.notes.value;

        const foodData = {
            foodName,
            foodImage,
            quantity,
            pickupLocation,
            expiredDate,
            additionalNotes: notes,
            donorName: user?.displayName,
            donorEmail: user?.email,
            donorImage: user?.photoURL,
            status: "available",
        };

        axios.post("http://localhost:5000/add-food", foodData, {
            headers: {
                Authorization: `Bearer ${authToken}`,
            },
        })
            .then(res => {
                if (res.data.insertedId) {
                    Swal.fire({
                        icon: "success",
                        title: "Food Added!",
                        text: "✅ Your food item was added successfully.",
                        confirmButtonColor: "#22c55e",
                    });
                    form.reset();
                }
            })
            .catch(error => {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "❌ Failed to add food. Please try again!",
                    confirmButtonColor: "#ef4444",
                });
                // console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold text-center mb-8 text-green-600">
                Add a Food Item
            </h2>

            <form onSubmit={handleAddFood} className="space-y-6 bg-white p-6 rounded-xl shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block mb-1 font-semibold">Food Name:</label>
                        <input name="foodName" type="text" required className="input input-bordered w-full" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Image URL:</label>
                        <input name="foodImage" type="text" required className="input input-bordered w-full" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Food Quantity:</label>
                        <input name="quantity" type="text" required className="input input-bordered w-full" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Pickup Location:</label>
                        <input name="pickupLocation" type="text" required className="input input-bordered w-full" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Expired Date/Time:</label>
                        <input name="expiredDate" type="datetime-local" required className="input input-bordered w-full" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Food Status:</label>
                        <input
                            name="status"
                            type="text"
                            value="available"
                            readOnly
                            className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block mb-1 font-semibold">Additional Notes:</label>
                        <textarea name="notes" className="textarea textarea-bordered w-full h-24"></textarea>
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg mt-6">
                    <p className="text-sm text-gray-700 mb-2 font-medium">Donor Info:</p>
                    <div className="flex items-center gap-4">
                        <img src={user?.photoURL} alt="user" className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="font-semibold">{user?.displayName}</p>
                            <p className="text-sm text-gray-500">{user?.email}</p>
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn btn-success w-full mt-4" disabled={loading}>
                    {loading ? "Adding..." : "Add Food"}
                </button>
            </form>
        </div>
    );
};

export default AddFood;