import Lottie from "lottie-react";
import animation from "../assets/cooking.json";

const Banner = () => {
    return (
        <section className="bg-gradient-to-r rounded-3xl from-lime-100 to-emerald-100 py-12">
            <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-10">

                {/* Text Content */}
                <div className="text-center md:text-left space-y-6 max-w-xl">
                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-emerald-700">
                        Share <span className="text-orange-500">Surplus Food</span>,
                        Reduce <span className="text-green-600">Waste</span> 🍽️
                    </h1>

                    <p className="text-gray-700 text-lg md:text-xl">
                        Connect with the community by donating or receiving extra food.
                        Together, we build a more sustainable and caring world.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-full shadow-md transition duration-300">
                            🍱 Get Started
                        </button>
                        <button className="bg-white border border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-semibold px-6 py-3 rounded-full shadow-md transition duration-300">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Lottie Animation */}
                <div className="w-full md:w-1/2 max-w-md mb-10 md:mb-0">
                    <Lottie animationData={animation} loop={true} />
                </div>
            </div>
        </section>
    );
};

export default Banner;
