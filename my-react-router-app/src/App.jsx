import React from "react";
import { createBrowserRouter, RouterProvider, NavLink, Outlet } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";


const routes = [
  {
    path: "/",
    element: <Layout />, 
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },
];

const router = createBrowserRouter(routes);


function Layout() {
  const activeStyle = {
    fontWeight: "bold",
    color: "darkblue",
  };

  return (
    <div>
      <nav style={{ marginBottom: "20px" }}>
        <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Головна
        </NavLink>{" "}
        |{" "}
        <NavLink to="/about" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Про нас
        </NavLink>{" "}
        |{" "}
        <NavLink to="/contact" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Контакти
        </NavLink>
      </nav>

      <Outlet /> 
    </div>
  );
}

export default function App() {
  return <RouterProvider router={router} />;
}