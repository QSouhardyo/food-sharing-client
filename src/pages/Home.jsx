import Banner from "../components/Banner";
import Featured from "../components/Featured";
import HowItWorks from "../components/HowItWorks";
import Loading from "./Loading";

const Home = () => {
    return (
        <>
            <Banner></Banner>
            <Featured></Featured>
            <HowItWorks></HowItWorks>
            <section className="bg-gradient-to-r rounded-3xl from-emerald-50 to-lime-50 py-20">
                <div className="max-w-7xl mx-auto px-6 text-center space-y-14">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800">
                        🌟 What People Are Saying
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="p-6 bg-white rounded-2xl shadow-lg border hover:scale-[1.03] hover:shadow-2xl transition duration-300">
                            <p className="text-gray-600 italic">
                                "Thanks to this platform, our leftovers feed families instead of being thrown away."
                            </p>
                            <h4 className="mt-6 text-lg font-semibold text-emerald-600">— Jamila, Restaurant Owner</h4>
                        </div>

                        {/* Card 2 */}
                        <div className="p-6 bg-white rounded-2xl shadow-lg border hover:scale-[1.03] hover:shadow-2xl transition duration-300">
                            <p className="text-gray-600 italic">
                                "I found food support during a difficult time. Bless you all!"
                            </p>
                            <h4 className="mt-6 text-lg font-semibold text-emerald-600">— Rafiq, Student</h4>
                        </div>

                        {/* Card 3 */}
                        <div className="p-6 bg-white rounded-2xl shadow-lg border hover:scale-[1.03] hover:shadow-2xl transition duration-300">
                            <p className="text-gray-600 italic">
                                "Great initiative. It's a win-win for both donors and receivers."
                            </p>
                            <h4 className="mt-6 text-lg font-semibold text-emerald-600">— Nila, Volunteer</h4>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
};

export default Home;
