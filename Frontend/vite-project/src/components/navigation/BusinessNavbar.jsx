
import { NavLink, Link } from "react-router-dom";
import {
  MdDashboard,
  MdCalendarMonth,
  MdMiscellaneousServices,
  MdPerson,
  MdAccessTime,
  MdClose,
  MdNotifications,
} from "react-icons/md";
import { CiMenuBurger } from "react-icons/ci";

const BusinessNavbar = ({ menuOpen, setMenuOpen }) => {

  const navLinks = [
    {
      name: "Dashboard",
      path: "/admin/business",
      icon: <MdDashboard />,
      end: true,
    },
    {
      name: "Bookings",
      path: "/admin/bookings",
      icon: <MdCalendarMonth />,
    },
    {
      name: "My Services",
      path: "/admin/services",
      icon: <MdMiscellaneousServices />,
    },
    {
      name: "Availability",
      path: "/admin/availability",
      icon: <MdAccessTime />,
    },
    {
      name: "Business Profile",
      path: "/admin/profile",
      icon: <MdPerson />,
    },
  ];

  return (
    <>
      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-64 flex-col
          bg-[#171638] text-white
          transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* LOGO */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <Link to="/business" className="text-2xl font-bold">
            BookMySlot
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 text-2xl hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <MdClose />
          </button>
        </div>

        {/* BUSINESS LABEL */}
        <div className="border-b border-white/10 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Business Panel
          </p>
          <p className="mt-1 text-sm text-gray-300">
            Manage your business
          </p>
        </div>

        {/* NAVIGATION */}
        <nav
          aria-label="Business navigation"
          className="flex-1 space-y-2 overflow-y-auto px-4 py-6"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              <span className="font-medium">{link.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* LOGOUT */}
        <div className="border-t border-white/10 p-4">
          <Link
            to="/"
            className="flex items-center gap-4 rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <span className="text-xl">
              <MdClose />
            </span>
            <span className="font-medium">Logout</span>
          </Link>
        </div>

      </aside>

      {/* TOP NAVBAR */}
      <header
        className={`
          fixed top-0 right-0 z-30 h-20
          ${menuOpen ? "left-0 md:left-64" : "left-0"}
          flex items-center justify-between border-b border-gray-100
          bg-white px-4 sm:px-6 md:px-8
          transition-all duration-300
        `}
      >

        {/* LEFT SECTION */}
        <div className="flex items-center gap-3 sm:gap-4">

          {!menuOpen && (
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-2xl text-gray-700 hover:bg-gray-100"
              aria-label="Open sidebar"
            >
              <CiMenuBurger />
            </button>
          )}

          <div>
            <h2 className="text-base font-bold text-gray-800 sm:text-lg">
              Business Dashboard
            </h2>
            <p className="hidden text-xs text-gray-500 sm:block">
              Manage your bookings and services
            </p>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* NOTIFICATIONS */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-xl p-2 text-xl text-gray-600 hover:bg-gray-100"
          >
            <MdNotifications />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {/* BUSINESS PROFILE */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
              B
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">
                Business Owner
              </p>
              <p className="text-xs text-gray-500">
                Owner Account
              </p>
            </div>
          </div>

        </div>
      </header>
    </>
  );
};

export default BusinessNavbar;
