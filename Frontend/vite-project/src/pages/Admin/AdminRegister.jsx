
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";

const AdminRegister = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    ownerName: "",
    businessName: "",
    email: "",
    phone: "",
    category: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Backend registration will be connected here.
    console.log("Admin Registration:", formData);

    alert("Registration form submitted successfully!");

    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">

      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-between bg-[#171638] text-white p-12 xl:p-16">

        <Link to="/" className="flex items-center gap-3">
          <div className="bg-purple-600 p-3 rounded-xl">
            <Store size={27} />
          </div>
          <span className="text-2xl font-bold">BookMySlot</span>
        </Link>

        <div className="max-w-lg">

          <span className="inline-block bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm mb-6">
            Become a Business Partner
          </span>

          <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-6">
            Bring your business online.
            <span className="text-purple-400"> Grow with BookMySlot.</span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Create your business account and start managing appointments,
            customers, and daily bookings from one simple dashboard.
          </p>

          <div className="space-y-6">
            {[
              {
                icon: CalendarCheck,
                title: "Easy Booking Management",
                desc: "Manage all your appointments in one place.",
              },
              {
                icon: BriefcaseBusiness,
                title: "Manage Your Services",
                desc: "Add services, prices, and durations.",
              },
              {
                icon: ShieldCheck,
                title: "Business Dashboard",
                desc: "Stay in control of your business activities.",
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

        <div className="w-full max-w-xl">

          <Link to="/" className="lg:hidden flex items-center gap-2 mb-10">
            <div className="bg-purple-600 text-white p-2 rounded-lg">
              <Store size={22} />
            </div>
            <span className="text-xl font-bold text-[#171638]">
              BookMySlot
            </span>
          </Link>

          <div className="mb-7">
            <p className="text-purple-600 font-semibold text-sm mb-3">
              BUSINESS PARTNER REGISTRATION
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Create your account
            </h2>

            <p className="text-gray-500">
              Register your business and start accepting bookings.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">

            {/* Owner and Business Name */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Owner's Full Name
                </label>

                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    autoComplete="name"
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Business Name
                </label>

                <div className="relative">
                  <Store size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="Your business name"
                    required
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
              </div>

            </div>

            {/* Email and Phone */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Business Email
                </label>

                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="business@example.com"
                    required
                    autoComplete="email"
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit phone number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                    autoComplete="tel"
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
              </div>

            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Business Category
              </label>

              <div className="relative">
                <BriefcaseBusiness size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition bg-white text-gray-600"
                >
                  <option value="">Select business category</option>
                  <option value="Salon">Salon</option>
                  <option value="Barbershop">Barbershop</option>
                  <option value="Beauty Parlour">Beauty Parlour</option>
                  <option value="Clinic">Clinic</option>
                  <option value="Car Wash">Car Wash</option>
                  <option value="Spa">Spa</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Business Address
              </label>

              <div className="relative">
                <MapPin size={18} className="absolute left-4 top-4 text-gray-400" />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete business address"
                  rows={2}
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition resize-none"
                />
              </div>
            </div>

            {/* Password Fields */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    minLength={8}
                    required
                    autoComplete="new-password"
                    className="w-full pl-11 pr-11 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    minLength={8}
                    required
                    autoComplete="new-password"
                    className="w-full pl-11 pr-11 py-3 border border-gray-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 w-4 h-4 accent-purple-600 cursor-pointer"
              />

              <label htmlFor="terms" className="text-sm text-gray-500">
                I agree to the{" "}
                <Link to="/terms" className="text-purple-600 hover:underline">
                  Terms and Conditions
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="text-purple-600 hover:underline">
                  Privacy Policy
                </Link>.
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-purple-200"
            >
              Create Business Account
              <ArrowRight size={19} />
            </button>

          </form>

          <p className="text-center text-gray-600 text-sm mt-7">
            Already have a business account?{" "}
            <Link
              to="/admin-login"
              className="text-purple-600 font-semibold hover:text-purple-800"
            >
              Sign In
            </Link>
          </p>

          <p className="text-center text-gray-400 text-xs mt-5">
            Are you a customer?{" "}
            <Link to="/user-login" className="text-purple-600 hover:underline">
              Customer Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default AdminRegister;
