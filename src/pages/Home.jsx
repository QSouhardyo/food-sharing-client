import Banner from "../components/Banner";
import Featured from "../components/Featured";
import HowItWorks from "../components/HowItWorks";
import PeoplesThought from "../components/PeoplesThought";
import Loading from "./Loading";

const Home = () => {
    return (
        <>
            <Banner></Banner>
            <Featured></Featured>
            <HowItWorks></HowItWorks>
            <PeoplesThought></PeoplesThought>

        </>
    );
};

export default Home;
