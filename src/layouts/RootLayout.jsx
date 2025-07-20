import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../pages/Footer";

const RootLayout = () => {

    return (
        <div className="container mx-auto px-2">
            <Header></Header>
            <main className="overflow-x-clip ">
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
        </div>


    );
};

export default RootLayout;
