import { useQuery } from '@tanstack/react-query';
import { useState } from "react";
import axios from "axios";
import FoodCard from "../components/FoodCard";
import Loading from './Loading';
import { motion } from "framer-motion";
import { toast } from "react-toastify";

const fetchAvailableFoods = async ({ queryKey }) => {
    const [, searchText] = queryKey;
    const res = await axios.get('https://food-sharing-server-kappa-bice.vercel.app/available-foods');
    if (searchText) {
        return res.data.filter(food =>
            food.foodName.toLowerCase().includes(searchText.toLowerCase())
        );
    }
    return res.data;
};

const AvailableFoods = () => {
    const [searchText, setSearchText] = useState("");
    const [layout, setLayout] = useState(3);

    const { data: foods = [], isLoading, error } = useQuery({
        queryKey: ['availableFoods', searchText],
        queryFn: fetchAvailableFoods,
        keepPreviousData: true,
    });

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchText(e.target.search.value);
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    if (isLoading) return <div className="text-center mt-10"><Loading /></div>;
    if (error) {
        toast.error(error.message || "Failed to load available foods");
        return <div className="text-center mt-10 text-red-600">Error: Failed to load foods</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-tr from-[#f3f8ff] via-[#fef6f0] to-[#f1f7ff] px-4 py-10">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-extrabold text-center text-emerald-600 mb-10">Available Foods</h1>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex justify-center mb-6 gap-2">
                    <input
                        type="text"
                        name="search"
                        placeholder="Search by food name..."
                        className="input input-bordered input-info w-full max-w-xs shadow-md"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                    <button type="submit" className="btn btn-info text-white shadow-md">
                        Search
                    </button>
                </form>

                {/* Layout Toggle Button */}
                <div className="text-center mb-6">
                    <button
                        onClick={() => setLayout(layout === 3 ? 2 : 3)}
                        className="btn btn-sm btn-outline btn-accent"
                    >
                        Toggle Layout ({layout} Columns)
                    </button>
                </div>

                {/* Food Cards */}
                <motion.div
                    className={`grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-${layout}`}
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: { transition: { staggerChildren: 0.2 } },
                    }}
                >
                    {foods.map(food => (
                        <motion.div key={food._id} variants={cardVariants}>
                            <FoodCard food={food} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default AvailableFoods;
