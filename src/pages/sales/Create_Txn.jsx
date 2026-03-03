import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/sales/Header";
import Search from "../../assets/search-outline.svg";

const Create_Txn = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState({
    address: "",
    shipmentCost: "",
    otherCost: "",
    description: "",
    receipt: null,
  });

  const customers = [
    { name: "Name Name", email: "name@gmail.com", phone: "0911111111", created: "22-Feb-2026" },
    { name: "Name Name", email: "name@gmail.com", phone: "0911111111", created: "22-Feb-2026" },
    { name: "Name Name", email: "name@gmail.com", phone: "0911111111", created: "22-Feb-2026" },
    { name: "Name Name", email: "name@gmail.com", phone: "0911111111", created: "22-Feb-2026" },
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Transaction Created:", { customer: selectedCustomer, ...formData });
    setShowModal(false);
    setFormData({ address: "", shipmentCost: "", otherCost: "", description: "", receipt: null });
  };

  return (
    <div>
      <Header />
      {/* Sidebar */}
      <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
        <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
          <Link to="/sales_txn">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Transactions</li>
          </Link>
          <Link to="/customers">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Customers</li>
          </Link>
          <Link to="/customer-credit">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Customer's Credit</li>
          </Link>
          <Link to="/create-transaction">
            <li className="py-2 px-4 rounded text-green-800 cursor-pointer">Create Transaction</li>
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
        <h1 className="text-3xl font-bold mb-4 text-center">Create Transaction</h1>
        <h3>Click on any customer to create transaction</h3>

        {/* Search Bar */}
        <div className="border border-gray-600 float-end rounded-2xl w-1/3 px-4 py-2 flex gap-4 justify-start items-center">
          <img src={Search} alt="Filter" className="w-5 h-5" />
          <p>Search...</p>
        </div>

        {/* Customer List */}
        {customers.map((c, i) => (
          <div
            key={i}
            onClick={() => {
              setSelectedCustomer(c);
              setShowModal(true);
            }}
            className="border border-gray-500 mt-5 p-4 cursor-pointer"
          >
            <ul className="flex gap-4 justify-between items-center">
              <li className="text-sm">{c.name}</li>
              <li>{c.email}</li>
              <li>{c.phone}</li>
              <li className="text-gray-400">
                Created at:<br />{c.created}
              </li>
            </ul>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {showModal && selectedCustomer && (
        <div className="fixed inset-0 bg-white/50 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-lg w-1/3 p-6">
            <h2 className="text-xl font-bold mb-4">Create Transaction</h2>
            <p className="mb-4">
              <strong>Customer:</strong> {selectedCustomer.name}, {selectedCustomer.email}, {selectedCustomer.phone}
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <div>
                <label className="block font-semibold">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold">
                  Shipment Cost <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="shipmentCost"
                  value={formData.shipmentCost}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold">
                  Other Cost <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="otherCost"
                  value={formData.otherCost}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
            
                <textarea
                  name="description"
                    placeholder="Description..."
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold">Upload Receipt</label>
                <input
                  type="file"
                  name="receipt"
                  onChange={handleChange}
                  className="w-full"
                />
              </div>

              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Create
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

export default Create_Txn;