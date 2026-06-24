import {createRoot} from "react-dom/client";
import {RouterProvider} from "react-router";

import "./index.css";
import {router} from "./router";
import {CartProvider} from "./context/CartContext";
import {ThemeProvider} from "./context/TemeContext";
import {Toaster} from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <CartProvider>
    <ThemeProvider>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2500,
          style: {
            background: "var(--color-surface)",
            color: "var(--color-text-primary)",
            border: "1px solid var(--color-border)",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          },

          success: {
            iconTheme: {
              primary: "var(--color-primary)",
              secondary: "var(--color-surface)",
            },
          },

          error: {
            iconTheme: {
              primary: "#D32F2F",
              secondary: "var(--color-surface)",
            },
          },
        }}
      />
      <RouterProvider router={router} />
    </ThemeProvider>
  </CartProvider>
);