import React, { useState } from "react";
import Header from "../../components/production/Header";
import { Link } from "react-router-dom";
import Filter from "../../assets/filter-outline.svg";

const Production = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    total_expense: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Expense Added:", formData);
    setShowModal(false);
    setFormData({ total_expense: "", description: "" });
  };

  return (
    <div>
      <Header />
      {/* Sidebar */}
      <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
        <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
          <Link to="/production_txn">
            <li className="py-2 px-4 rounded text-green-800 cursor-pointer">
              Transactions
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
          + Add Expense
        </button>

        {/* Search Bar */}
        <div className="border border-gray-600 float-end w-1/2">
                            <ul className="flex gap-4 justify-center items-center">
                                <li><img src={Filter} alt="Filter" className="w-5 h-5" /></li>
                                <li className="py-2 px-4 rounded bg-gray-300 cursor-pointer">All</li>
                                <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Pending</li>
                                <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Approved</li>
                                <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Rejected</li>
                            </ul>
                        </div>

        {/* Customer List */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="border border-gray-500 mt-5 p-4">
            <ul className="flex gap-4 justify-between items-center">
              <li className="text-sm">Some expense here</li>
              <li>Approved</li>
              <li>22-Feb-2026</li>
              <li className="text-blue-600 hover:underline cursor-pointer">Detail</li>
            </ul>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-white/50 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-lg w-1/3 p-6">
            <h2 className="text-xl font-bold mb-4">Add Expense</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block font-semibold">
                  Total Expense <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="total_expense"
                  value={formData.total_expense}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold cursor-pointer">
                  Upload Receipt 
                </label>
                
              </div>

              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add Expense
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

export default Production;