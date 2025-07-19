import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { AuthContext } from "../providers/AuthProvider";
import Swal from "sweetalert2";

const FoodDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, authToken } = useContext(AuthContext);

    const [food, setFood] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [additionalNotes, setAdditionalNotes] = useState("");

    // Fetch single food details by id
    useEffect(() => {
        axios
            .get(`http://localhost:5000/food/${id}`, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            })
            .then((res) => {
                setFood(res.data);
                setAdditionalNotes(res.data.additionalNotes || "");
            })
            .catch(() => {
                alert("Failed to fetch food details");
                navigate("/available-foods");
            })
            .finally(() => setLoading(false));
    }, [id, navigate, authToken]);

    // If user is not logged in, redirect to login page
    useEffect(() => {
        if (!user) {
            alert("You must be logged in to view food details.");
            navigate("/login");
        }
    }, [user, navigate]);

    if (loading) return <p>Loading...</p>;
    if (!food) return <p>No food found.</p>;

    const requestDate = new Date().toISOString();

    // Handle Request Button in modal
    const handleRequest = () => {
        const updatedFood = {
            ...food,
            status: "requested",
            requestedBy: user.email,
            requestDate,
            additionalNotes,
        };

        axios
            .patch(`http://localhost:5000/request/${id}`, updatedFood, {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            })
            .then(() => {
                Swal.fire({
                    title: "Success!",
                    text: "Food requested successfully!",
                    icon: "success",
                    confirmButtonText: "OK",
                }).then(() => {
                    setShowModal(false);
                    navigate("/my-food-request");
                });
            })
            .catch(() => {
                Swal.fire({
                    title: "Error!",
                    text: "Failed to request food.",
                    icon: "error",
                    confirmButtonText: "Try Again",
                });
            });
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow-md mt-10">
            <h2 className="text-3xl font-bold mb-4">{food.foodName}</h2>
            <img
                src={food.foodImage}
                alt={food.foodName}
                className="w-full max-h-96 object-cover rounded mb-6"
            />
            <p><strong>Quantity:</strong> {food.quantity}</p>
            <p><strong>Pickup Location:</strong> {food.pickupLocation}</p>
            <p><strong>Expiry Date:</strong> {new Date(food.expiredDate).toLocaleString()}</p>
            <p><strong>Status:</strong> {food.status}</p>
            <p><strong>Donor Name:</strong> {food.donorName}</p>
            <p><strong>Donor Email:</strong> {food.donorEmail}</p>
            <p><strong>Additional Notes:</strong> {food.additionalNotes || "None"}</p>

            {food.status === "available" ? (
                <button
                    onClick={() => setShowModal(true)}
                    className="mt-6 btn btn-primary"
                >
                    Request
                </button>
            ) : (
                <p className="mt-6 text-red-600 font-semibold">
                    This food is already requested or unavailable.
                </p>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4">
                    <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto relative">
                        <h3 className="text-xl font-bold mb-4">Request Food</h3>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleRequest();
                            }}
                        >
                            <label className="block mb-2 font-semibold">
                                Food Name
                                <input
                                    type="text"
                                    value={food.foodName}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Food Image
                                <img
                                    src={food.foodImage}
                                    alt={food.foodName}
                                    className="w-full h-40 object-cover rounded mb-2"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Food ID
                                <input
                                    type="text"
                                    value={food._id}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Donator Email
                                <input
                                    type="email"
                                    value={food.donorEmail}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Donator Name
                                <input
                                    type="text"
                                    value={food.donorName}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Your Email
                                <input
                                    type="email"
                                    value={user.email}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Request Date
                                <input
                                    type="text"
                                    value={new Date(requestDate).toLocaleString()}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Pickup Location
                                <input
                                    type="text"
                                    value={food.pickupLocation}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Expiry Date
                                <input
                                    type="text"
                                    value={new Date(food.expiredDate).toLocaleString()}
                                    readOnly
                                    className="input input-bordered w-full cursor-not-allowed"
                                />
                            </label>

                            <label className="block mb-2 font-semibold">
                                Additional Notes
                                <textarea
                                    value={additionalNotes}
                                    onChange={(e) => setAdditionalNotes(e.target.value)}
                                    className="textarea textarea-bordered w-full"
                                    placeholder="Add your notes here..."
                                />
                            </label>

                            <div className="flex justify-end gap-4 mt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="btn btn-outline"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Request
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FoodDetails;