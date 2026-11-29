
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Store,
  CalendarCheck,
  Clock,
  ShieldCheck,
} from "lucide-react";

const BusinessLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend authentication will be connected here.
    console.log({ email, password, rememberMe });

    // Temporary navigation for frontend testing.
    navigate("/business");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">

      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-between bg-[#171638] text-white p-12 xl:p-16">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-purple-600 p-3 rounded-xl">
            <Store size={27} />
          </div>
          <span className="text-2xl font-bold">
            BookMySlot
          </span>
        </Link>

        <div className="max-w-lg">
          <span className="inline-block bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm mb-6">
            Business Partner Portal
          </span>

          <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-6">
            Manage your business.
            <span className="text-purple-400"> Grow with confidence.</span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Manage appointments, track bookings, and keep your
            business running smoothly — all from one place.
          </p>

          <div className="space-y-6">
            {[
              {
                icon: CalendarCheck,
                title: "Manage Bookings",
                desc: "Approve and manage customer appointments.",
              },
              {
                icon: Clock,
                title: "Control Availability",
                desc: "Set your business hours and available slots.",
              },
              {
                icon: ShieldCheck,
                title: "Business Dashboard",
                desc: "Keep your business activities organized.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="flex gap-4 items-center">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <Icon size={23} className="text-purple-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-gray-400 text-sm">
          © 2026 BookMySlot. All rights reserved.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">

          <Link to="/" className="lg:hidden flex items-center gap-2 mb-12">
            <div className="bg-purple-600 text-white p-2 rounded-lg">
              <Store size={22} />
            </div>
            <span className="text-xl font-bold text-[#171638]">
              BookMySlot
            </span>
          </Link>

          <div className="mb-8">
            <p className="text-purple-600 font-semibold text-sm mb-3">
              BUSINESS ADMIN PORTAL
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Welcome back!
            </h2>

            <p className="text-gray-500">
              Sign in to access your business dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Business Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbusiness.com"
                  required
                  className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <Link
                  to="/business/forgot-password"
                  className="text-sm text-purple-600 font-medium hover:text-purple-800"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-12 py-3.5 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 accent-purple-600 cursor-pointer"
              />

              <label
                htmlFor="rememberMe"
                className="text-sm text-gray-600 cursor-pointer"
              >
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-purple-200"
            >
              Sign In to Dashboard
              <ArrowRight size={19} />
            </button>
          </form>

          <div className="relative my-8">
            <div className="border-t border-gray-200"></div>
            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-4 text-sm text-gray-400">
              New business?
            </span>
          </div>

          <p className="text-center text-gray-600 text-sm">
            Want to register your business?{" "}
            <Link
              to="/admin-register"
              className="text-purple-600 font-semibold hover:text-purple-800"
            >
              Get Started
            </Link>
          </p>

          <p className="text-center text-gray-400 text-xs mt-10">
            Are you a customer?{" "}
            <Link to="/login" className="text-purple-600 hover:underline">
              Customer Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default BusinessLogin;
