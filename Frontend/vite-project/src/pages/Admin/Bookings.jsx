
import React, { useState } from "react";
import {
  Search,
  CalendarDays,
  Clock,
  User,
  Phone,
  MapPin,
  CheckCircle,
  XCircle,
  Eye,
  IndianRupee,
} from "lucide-react";

const initialBookings = [
  {
    id: "BMS-1001",
    customer: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    service: "Haircut",
    date: "30 Nov 2026",
    time: "11:30 AM",
    duration: "30 minutes",
    price: 300,
    location: "Meerut, Uttar Pradesh",
    status: "Pending",
    bookedOn: "28 Nov 2026",
  },
  {
    id: "BMS-1002",
    customer: "Priya Singh",
    email: "priya@gmail.com",
    phone: "9876543211",
    service: "Hair Coloring",
    date: "30 Nov 2026",
    time: "01:00 PM",
    duration: "60 minutes",
    price: 1200,
    location: "Meerut, Uttar Pradesh",
    status: "Approved",
    bookedOn: "27 Nov 2026",
  },
  {
    id: "BMS-1003",
    customer: "Aman Verma",
    email: "aman@gmail.com",
    phone: "9876543212",
    service: "Beard Styling",
    date: "01 Dec 2026",
    time: "10:00 AM",
    duration: "20 minutes",
    price: 200,
    location: "Meerut, Uttar Pradesh",
    status: "Pending",
    bookedOn: "28 Nov 2026",
  },
  {
    id: "BMS-1004",
    customer: "Sneha Gupta",
    email: "sneha@gmail.com",
    phone: "9876543213",
    service: "Facial",
    date: "01 Dec 2026",
    time: "02:30 PM",
    duration: "45 minutes",
    price: 800,
    location: "Meerut, Uttar Pradesh",
    status: "Rejected",
    bookedOn: "26 Nov 2026",
  },
];

const Bookings = () => {
  const [bookings, setBookings] = useState(initialBookings);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filters = ["All", "Pending", "Approved", "Rejected"];

  const counts = {
    All: bookings.length,
    Pending: bookings.filter((b) => b.status === "Pending").length,
    Approved: bookings.filter((b) => b.status === "Approved").length,
    Rejected: bookings.filter((b) => b.status === "Rejected").length,
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesFilter =
      activeFilter === "All" || booking.status === activeFilter;

    const matchesSearch =
      booking.customer.toLowerCase().includes(search.toLowerCase()) ||
      booking.service.toLowerCase().includes(search.toLowerCase()) ||
      booking.id.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const updateStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? { ...booking, status: newStatus }
          : booking
      )
    );
  };

  const statusStyles = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Approved: "bg-green-50 text-green-700 border-green-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Bookings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track all your customer bookings.
          </p>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {[
          {
            label: "Total Bookings",
            count: counts.All,
            icon: <CalendarDays />,
            color: "bg-indigo-50 text-indigo-600",
          },
          {
            label: "Pending",
            count: counts.Pending,
            icon: <Clock />,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Approved",
            count: counts.Approved,
            icon: <CheckCircle />,
            color: "bg-green-50 text-green-600",
          },
          {
            label: "Rejected",
            count: counts.Rejected,
            icon: <XCircle />,
            color: "bg-red-50 text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                {item.label}
              </p>
              <div className={`rounded-xl p-2 ${item.color}`}>
                {React.cloneElement(item.icon, { size: 20 })}
              </div>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
              {item.count}
            </h2>
          </div>
        ))}

      </div>

      {/* BOOKING MANAGEMENT */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">

        {/* SEARCH AND FILTERS */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              All Bookings
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Review and manage customer requests.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or service..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* FILTER TABS */}
        <div className="mt-6 flex gap-2 overflow-x-auto border-b border-gray-100 pb-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {filter} ({counts[filter]})
            </button>
          ))}
        </div>

        {/* BOOKING CARDS */}
        <div className="mt-5 space-y-4">

          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-gray-200 p-4 transition hover:border-indigo-200 sm:p-5"
              >

                {/* CARD HEADER */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-bold text-indigo-600">
                      {booking.customer.charAt(0)}
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        {booking.customer}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Booking ID: {booking.id}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold ${
                      statusStyles[booking.status]
                    }`}
                  >
                    {booking.status}
                  </span>

                </div>

                {/* CUSTOMER DETAILS */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">

                  <div className="flex items-start gap-3">
                    <User size={18} className="mt-0.5 text-indigo-500" />
                    <div>
                      <p className="text-xs text-gray-400">Customer</p>
                      <p className="text-sm font-medium text-gray-800">
                        {booking.customer}
                      </p>
                      <p className="text-xs text-gray-500">
                        {booking.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 text-indigo-500" />
                    <div>
                      <p className="text-xs text-gray-400">Phone Number</p>
                      <p className="text-sm font-medium text-gray-800">
                        {booking.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CalendarDays size={18} className="mt-0.5 text-indigo-500" />
                    <div>
                      <p className="text-xs text-gray-400">Booking Date</p>
                      <p className="text-sm font-medium text-gray-800">
                        {booking.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={18} className="mt-0.5 text-indigo-500" />
                    <div>
                      <p className="text-xs text-gray-400">Time & Duration</p>
                      <p className="text-sm font-medium text-gray-800">
                        {booking.time} · {booking.duration}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 text-indigo-500" />
                    <div>
                      <p className="text-xs text-gray-400">Location</p>
                      <p className="text-sm font-medium text-gray-800">
                        {booking.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <IndianRupee size={18} className="mt-0.5 text-indigo-500" />
                    <div>
                      <p className="text-xs text-gray-400">Service & Price</p>
                      <p className="text-sm font-medium text-gray-800">
                        {booking.service} · ₹{booking.price}
                      </p>
                    </div>
                  </div>

                </div>

                {/* CARD FOOTER */}
                <div className="mt-5 flex flex-col justify-between gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">

                  <p className="text-xs text-gray-400">
                    Requested on {booking.bookedOn}
                  </p>

                  {booking.status === "Pending" ? (
                    <div className="flex flex-col gap-2 sm:flex-row">

                      <button
                        onClick={() => updateStatus(booking.id, "Approved")}
                        className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                      >
                        <CheckCircle size={17} />
                        Approve
                      </button>

                      <button
                        onClick={() => updateStatus(booking.id, "Rejected")}
                        className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <XCircle size={17} />
                        Reject
                      </button>

                    </div>
                  ) : (
                    <span className="text-xs font-medium text-gray-500">
                      {booking.status === "Approved"
                        ? "Booking confirmed"
                        : "Booking rejected"}
                    </span>
                  )}

                </div>

              </div>
            ))
          ) : (
            <div className="py-14 text-center">
              <CalendarDays
                size={42}
                className="mx-auto text-gray-300"
              />
              <h3 className="mt-3 font-semibold text-gray-800">
                No bookings found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Bookings;
