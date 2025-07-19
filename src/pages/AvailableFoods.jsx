// import { useEffect, useState } from "react";
// import axios from "axios";
// import FoodCard from "../components/FoodCard";

// const AvailableFoods = () => {
//     const [foods, setFoods] = useState([]);
//     const [searchText, setSearchText] = useState("");
//     const [filteredFoods, setFilteredFoods] = useState([]);
//     const [isThreeColumn, setIsThreeColumn] = useState(true); // Toggle state

//     useEffect(() => {
//         axios.get("http://localhost:5000/available-foods")
//             .then(res => {
//                 setFoods(res.data);
//                 setFilteredFoods(res.data);
//             })
//             .catch(err => console.error(err));
//     }, []);

//     const handleSearch = () => {
//         const filtered = foods.filter(food =>
//             food.foodName.toLowerCase().includes(searchText.toLowerCase())
//         );
//         setFilteredFoods(filtered);
//     };

//     const toggleLayout = () => {
//         setIsThreeColumn(prev => !prev);
//     };

//     return (
//         <div className="container mx-auto px-4 py-10">
//             <h1 className="text-3xl font-bold mb-6 text-center">Available Foods</h1>

//             {/* 🔍 Search Bar and 🧱 Layout Toggle Button */}
//             <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
//                 <div className="flex gap-2">
//                     <input
//                         type="text"
//                         placeholder="Search by food name..."
//                         className="input input-bordered w-full max-w-xs"
//                         value={searchText}
//                         onChange={(e) => setSearchText(e.target.value)}
//                     />
//                     <button className="btn btn-success" onClick={handleSearch}>
//                         Search
//                     </button>
//                 </div>
//                 <button className="btn btn-outline btn-primary" onClick={toggleLayout}>
//                     {isThreeColumn ? "Switch to 2 Columns" : "Switch to 3 Columns"}
//                 </button>
//             </div>

//             {/* 🧾 Food Cards Grid */}
//             <div className={`grid gap-6 ${isThreeColumn ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
//                 {filteredFoods.map(food => (
//                     <FoodCard key={food._id} food={food} />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default AvailableFoods;


import { useQuery } from '@tanstack/react-query';
import { useState } from "react";
import axios from "axios";
import FoodCard from "../components/FoodCard";
import Loading from './Loading';

const fetchAvailableFoods = async () => {
    const res = await axios.get('http://localhost:5000/available-foods');
    return res.data;
};

const AvailableFoods = () => {
    const [searchText, setSearchText] = useState("");
    const [layout, setLayout] = useState(3); // Layout toggle

    const { data: foods = [], isLoading } = useQuery({
        queryKey: ['availableFoods'],
        queryFn: fetchAvailableFoods
    });

    const filteredFoods = foods.filter(food =>
        food.foodName.toLowerCase().includes(searchText.toLowerCase())
    );

    if (isLoading) return <div className="text-center mt-10"><Loading></Loading></div>;

    return (
        <div className="container mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 text-center">Available Foods</h1>

            {/* 🔍 Search Bar */}
            <div className="flex justify-center mb-6 gap-2">
                <input
                    type="text"
                    placeholder="Search by food name..."
                    className="input input-bordered w-full max-w-xs"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
                <button className="btn btn-success">Search</button>
            </div>

            {/* 🔄 Layout Toggle Button */}
            <div className="text-center mb-6">
                <button
                    onClick={() => setLayout(layout === 3 ? 2 : 3)}
                    className="btn btn-outline btn-sm"
                >
                    Toggle Layout ({layout} Columns)
                </button>
            </div>

            {/* 📦 Food Cards */}
            <div className={`grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-${layout}`}>
                {filteredFoods.map(food => (
                    <FoodCard key={food._id} food={food} />
                ))}
            </div>
        </div>
    );
};

export default AvailableFoods;

