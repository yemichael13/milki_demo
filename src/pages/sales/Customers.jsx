import React, { useState } from "react";
import Header from "../../components/sales/Header";
import { Link } from "react-router-dom";
import Search from "../../assets/search-outline.svg";

const Customers = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Added:", formData);
    setShowModal(false);
    setFormData({ fullName: "", email: "", phone: "" });
  };

  return (
    <div>
      <Header />
      {/* Sidebar */}
      <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
        <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
          <Link to="/sales_txn">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">
              Transactions
            </li>
          </Link>
          <Link to="/customers">
            <li className="py-2 px-4 rounded text-green-800 cursor-pointer">
              Customers
            </li>
          </Link>
          <Link to="/customer-credit">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">
              Customer's Credit
            </li>
          </Link>
          <Link to="/create-transaction">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">
              Create Transaction
            </li>
          </Link>
        </ul>
        <Link to="/">
          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 m-4">
            Logout
          </button>
        </Link>
      </div>

      {/* Main Content */}
      <div className="w-4/5 h-full float-left p-4">
        <h1 className="text-3xl font-bold mb-4 text-center">Customers</h1>

        {/* Add Customer Button */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 m-4"
        >
          + Add Customer
        </button>

        {/* Search Bar */}
        <div className="border border-gray-600 float-end rounded-2xl w-1/3 px-4 py-2 flex gap-4 justify-start items-center">
          <img src={Search} alt="Filter" className="w-5 h-5" />
          <p>Search...</p>
        </div>

        {/* Customer List */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="border border-gray-500 mt-5 p-4">
            <ul className="flex gap-4 justify-between items-center">
              <li className="text-sm">Name Name</li>
              <li>name@gmail.com</li>
              <li>0911111111</li>
              <li className="text-gray-400">
                Created at:<br />22-Feb-2026
              </li>
            </ul>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-white/50 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-lg w-1/3 p-6">
            <h2 className="text-xl font-bold mb-4">Add Customer</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block font-semibold">
                  Customer's Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold">Customer's Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold">
                  Customer's Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add Customer
              </button>
            </form>

            <button
              onClick={() => setShowModal(false)}
              className="mt-4 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;