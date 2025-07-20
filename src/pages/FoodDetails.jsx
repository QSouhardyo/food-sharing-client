import React, { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { AuthContext } from "../providers/AuthProvider";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import {
    BadgeCheck,
    Mail,
    MapPin,
    TimerReset,
    User2,
} from "lucide-react";

const fetchFoodDetails = async ({ queryKey }) => {
    const [, id, authToken] = queryKey;
    const res = await axios.get(`https://food-sharing-server-kappa-bice.vercel.app/food/${id}`, {
        headers: { Authorization: `Bearer ${authToken}` },
    });
    return res.data;
};

const requestFood = async ({ id, foodData, authToken }) => {
    const res = await axios.patch(`https://food-sharing-server-kappa-bice.vercel.app/request/${id}`, foodData, {
        headers: { Authorization: `Bearer ${authToken}` },
    });
    return res.data;
};

const FoodDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, authToken } = useContext(AuthContext);
    const queryClient = useQueryClient();
    const [showModal, setShowModal] = useState(false);
    const [additionalNotes, setAdditionalNotes] = useState("");

    if (!user || !authToken) {
        toast.warn("You must be logged in to view food details.");
        navigate("/login");
        return null;
    }

    const { data: food, isLoading, error } = useQuery({
        queryKey: ["food", id, authToken],
        queryFn: fetchFoodDetails,
        enabled: !!user && !!authToken,
    });

    const mutation = useMutation({
        mutationFn: requestFood,
        onMutate: async ({ foodData }) => {
            await queryClient.cancelQueries({ queryKey: ["food", id, authToken] });
            const previousFood = queryClient.getQueryData(["food", id, authToken]);
            queryClient.setQueryData(["food", id, authToken], {
                ...previousFood,
                ...foodData,
            });
            return { previousFood };
        },
        onError: (err, variables, context) => {
            queryClient.setQueryData(["food", id, authToken], context.previousFood);
            toast.error(err.response?.data?.message || "Failed to request food");
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["food", id, authToken] });
            toast.success("Food requested successfully!");
            setShowModal(false);
            navigate("/my-food-request");
        },
    });

    const handleRequest = () => {
        const requestDate = new Date().toISOString();
        const updatedFood = {
            status: "requested",
            requestedBy: user.email,
            requestDate,
            additionalNotes,
        };
        mutation.mutate({ id, foodData: updatedFood, authToken });
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    };

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;
    if (error || !food) {
        toast.error(error?.response?.data?.message || "Failed to fetch food details");
        navigate("/available-foods");
        return null;
    }

    return (
        <motion.div
            className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-xl mt-10"
            initial="hidden"
            animate="visible"
            variants={cardVariants}
        >
            <h2 className="text-4xl font-bold mb-6 text-green-700 text-center">
                {food.foodName}
            </h2>
            <img
                src={food.foodImage}
                alt={food.foodName}
                className="w-full h-[400px] object-cover rounded-xl shadow-md mb-8"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800">
                <p><span className="font-semibold">Quantity:</span> {food.quantity}</p>
                <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">Pickup:</span> {food.pickupLocation}
                </p>
                <p className="flex items-center gap-2">
                    <TimerReset className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">Expiry:</span>{" "}
                    {new Date(food.expiredDate).toLocaleString()}
                </p>
                <p className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">Status:</span>
                    <span
                        className={`px-3 py-1 text-xs rounded-full font-semibold ${food.status === "available"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-600"
                            }`}
                    >
                        {food.status.toUpperCase()}
                    </span>
                </p>
                <p className="flex items-center gap-2">
                    <User2 className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">Donor:</span> {food.donorName}
                </p>
                <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">Email:</span> {food.donorEmail}
                </p>
            </div>

            <p className="mt-4 text-gray-700">
                <span className="font-semibold">Notes:</span>{" "}
                {food.additionalNotes || "None"}
            </p>

            {food.status === "available" ? (
                <button
                    onClick={() => setShowModal(true)}
                    className="mt-8 btn bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition"
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? "Requesting..." : "Request"}
                </button>
            ) : (
                <p className="mt-6 text-red-600 font-semibold text-center">
                    This food is already requested or unavailable.
                </p>
            )}

            {showModal && (
                <motion.div
                    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
                    initial="hidden"
                    animate="visible"
                    variants={modalVariants}
                >
                    <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-lg relative">
                        <h3 className="text-2xl font-bold mb-4 text-center text-green-700">
                            Request This Food
                        </h3>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleRequest();
                            }}
                            className="space-y-4"
                        >
                            {[
                                { label: "Food Name", value: food.foodName },
                                { label: "Food ID", value: food._id },
                                { label: "Donor Name", value: food.donorName },
                                { label: "Donor Email", value: food.donorEmail },
                                { label: "Your Email", value: user.email },
                                { label: "Pickup Location", value: food.pickupLocation },
                                {
                                    label: "Expiry Date",
                                    value: new Date(food.expiredDate).toLocaleString(),
                                },
                                {
                                    label: "Request Date",
                                    value: new Date().toLocaleString(),
                                },
                            ].map((item, idx) => (
                                <div key={idx}>
                                    <label className="block text-sm font-medium mb-1">
                                        {item.label}
                                    </label>
                                    <input
                                        type="text"
                                        value={item.value}
                                        readOnly
                                        className="input input-bordered w-full cursor-not-allowed"
                                    />
                                </div>
                            ))}

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Additional Notes
                                </label>
                                <textarea
                                    value={additionalNotes}
                                    onChange={(e) => setAdditionalNotes(e.target.value)}
                                    className="textarea textarea-bordered w-full"
                                    placeholder="Add your notes here..."
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="btn btn-outline"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn bg-green-500 hover:bg-green-600 text-white"
                                    disabled={mutation.isPending}
                                >
                                    {mutation.isPending ? "Requesting..." : "Confirm Request"}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default FoodDetails;
