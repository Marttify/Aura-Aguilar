
import {createBrowserRouter} from "react-router";
import Home from "./pages/Home/Home";
import Category from "./pages/Category/Category";
import ItemDetails from "./components/ItemDetails/ItemDetails";
import Cart from "./pages/Cart/Cart";
import Order from "./pages/Order/Order";
import Orders from "./pages/Orders/Orders";
import Error from "./components/Error/Error";
import LayoutApp from "./layouts/LayoutApp";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutApp />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/category/:category",
        element: <Category />
      },
      {
        path: "/product/:productId",
        element: <ItemDetails />
      },
      {
        path: "/cart",
        element: <Cart/>
      },
      {
        path: "/orders/",
        element: <Orders/>
      },
      {
        path: "/order/:orderId",
        element: <Order/>
      },
      {
        path: "*",
        element: <Error statusCode={404} message={"Página no encontrada"} />
      }
    ]
  }
]);