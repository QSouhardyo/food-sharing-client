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

        axios.post("https://food-sharing-server-kappa-bice.vercel.app/add-food", foodData, {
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
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h2 className="text-4xl font-bold text-center mb-10 text-green-700">
                🥗 Add a Food Item
            </h2>

            <form onSubmit={handleAddFood} className="bg-white p-8 rounded-xl shadow-lg space-y-6 border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block font-semibold mb-2">🍽️ Food Name</label>
                        <input
                            name="foodName"
                            type="text"
                            required
                            placeholder="e.g., Chicken Biryani"
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">📷 Image URL</label>
                        <input
                            name="foodImage"
                            type="url"
                            required
                            placeholder="e.g., https://example.com/biryani.jpg"
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">🔢 Quantity</label>
                        <input
                            name="quantity"
                            type="number"
                            required
                            placeholder="e.g., 10 servings"
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">📍 Pickup Location</label>
                        <input
                            name="pickupLocation"
                            type="text"
                            required
                            placeholder="e.g., 123 Green Street"
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">📅 Expired Date/Time</label>
                        <input
                            name="expiredDate"
                            type="datetime-local"
                            required
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="block font-semibold mb-2">✅ Food Status</label>
                        <input
                            name="status"
                            type="text"
                            value="available"
                            readOnly
                            className="input input-bordered w-full bg-gray-100 text-gray-600 cursor-not-allowed"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block font-semibold mb-2">📝 Additional Notes</label>
                        <textarea
                            name="notes"
                            placeholder="Optional instructions or information"
                            className="textarea textarea-bordered w-full h-24"
                        ></textarea>
                    </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
                    <p className="text-gray-700 font-medium mb-3">👤 Donor Info</p>
                    <div className="flex items-center gap-4">
                        <img src={user?.photoURL} alt="user" className="w-12 h-12 rounded-full border" />
                        <div>
                            <p className="font-semibold">{user?.displayName}</p>
                            <p className="text-sm text-gray-500">{user?.email}</p>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-success w-full mt-6 flex items-center justify-center gap-2"
                    disabled={loading}
                >
                    {loading && (
                        <span className="loading loading-spinner loading-sm"></span>
                    )}
                    {loading ? "Adding..." : "Add Food"}
                </button>
            </form>
        </div>
    );
};

export default AddFood;
