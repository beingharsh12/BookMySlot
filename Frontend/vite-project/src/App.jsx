import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Navbar from "./components/navigation/PublicNavbar";
import MainLayout from "./Layouts/MainLayout";
import { Routes, Route, Outlet } from "react-router-dom";
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import UserLayout from "./Layouts/UserLayout";
import Services from "./pages/user/Services";
import Favorites from "./pages/user/Favorites";
import MyBookings from "./pages/user/MyBookings";
import Profile from "./pages/user/Profile";
import ServiceBookingPage from "./pages/user/ServiceBookingPage";
import UserLogin from "./pages/LoginAndResgister/UserLogin"
import UserRegister from "./pages/LoginAndResgister/UserRegister"
import { HiH1 } from "react-icons/hi2";
import BusinessLayout from "./Layouts/BusinessLayout";
import Bookings from "./pages/Admin/Bookings";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminRegister from "./pages/Admin/AdminRegister";
function App() {
  return (
    <>
      <Routes>
        {/*routes for home  */}

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
           <Route path="/user-login" element={<UserLogin/>} />
           <Route path="/user-register" element={<UserRegister/>} />
           <Route path="/admin-login" element={<AdminLogin/>} />
           <Route path="/admin-register" element={<AdminRegister/>} />
           
        </Route>

        {/* routes for useres dash board  */}

        {/* USER DASHBOARD ROUTES */}
        <Route path="/users" element={<UserLayout />}>
          {/* child pages  that will be routed in the users layout  */}
          <Route path="services" element={<Services />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="my-bookings" element={<MyBookings />} />
          <Route path="profile" element={<Profile />} />
          <Route path="services/:businessId" element={<ServiceBookingPage />} />
        </Route>
        {/* Rotes for Business Dashboard */}
        <Route path="admin" element={<BusinessLayout/>}>
         <Route path="bookings" element={<Bookings/>} />

        </Route>
        

      </Routes>
    </>
  );
}

export default App;
