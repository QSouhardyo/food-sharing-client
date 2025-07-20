import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Error from "../pages/Error";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AddFood from "../pages/AddFood";
import PrivateRoute from "./PrivateRoute";
import AvailableFoods from "../pages/AvailableFoods";
import FoodDetails from "../pages/FoodDetails";
import MyFoodRequest from "../pages/MyFoodRequest";
import MyFood from "../pages/MyFood";
import UpdateFood from "../components/UpdateFood";

const mainRoutes = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout></RootLayout>,
        children: [
            {
                path: "/",
                element: <Home></Home>,
            },
            {
                path: "available-foods",
                element: <AvailableFoods></AvailableFoods>,
            },
            {
                path: "add-food",
                element: <PrivateRoute>
                    <AddFood></AddFood>
                </PrivateRoute>
                ,
            },
            {
                path: "food/:id",
                element: <PrivateRoute>
                    <FoodDetails></FoodDetails>
                </PrivateRoute>,
            },
            {
                path: "manage-my-foods",
                element: <PrivateRoute>
                    <MyFood></MyFood>
                </PrivateRoute>
            },
            {
                path: "my-food-request",
                element: <PrivateRoute>
                    <MyFoodRequest></MyFoodRequest>
                </PrivateRoute>
            },

            {
                path: "update-food/:id",
                element: < UpdateFood ></UpdateFood>
            },

            {
                path: "login",
                element: <Login></Login>,
            },
            {
                path: "registration",
                element: <Register></Register>,
            },
            {
                path: "/*",
                element: <Error></Error>
            }
        ],
    },
]);

export default mainRoutes;
