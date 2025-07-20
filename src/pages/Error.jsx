import { useRouteError } from "react-router";
import Header from "../components/Header";

const Error = () => {


    return (
        <div>
            <Header></Header>
            <div className='flex flex-col justify-center items-center mt-20'>

                <img src="https://i.ibb.co/Zp7RSTNY/images-q-tbn-ANd9-Gc-Qw-C3-C6-XKM2i-Yi-Bz7-XKSZQD9-Wi-Vu9v-awm-UMQ-s.pngs" alt="" className='w-96 h-96' />

                <Link to="/"><button className='btn btn-primary mt-3 text-white font-bold'>Back to Home</button></Link>
            </div>
        </div>
    );
};

export default Error;
