import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/manager/Header";
import Filter from "../../assets/filter-outline.svg";

const Review_Txn = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState("review"); // "review" | "approve" | "reject"
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState({
    reason: "",
    receipt: null,
  });

  const customers = [
    { name: "Name Name", email: "name@gmail.com", phone: "091111111", amount: "200000", type: "Credit", from: "Name Name (Sales Officer)", created: "22-Feb-2026" },
    { name: "Name Name", email: "name@gmail.com", phone: "0911111111", amount: "300000", type: "Paid", from: "Name Name (Procurement Officer)", created: "22-Feb-2026" },
    { name: "Name Name", email: "name@gmail.com", phone: "0911111112", amount: "450000", type: "Credit", from: "Name Name (Production Officer)", created: "22-Feb-2026" },
    { name: "Name Name", email: "name@gmail.com", phone: "0911111133", amount: "555555", type: "Paid", from: "Name Name (Sales Officer)", created: "22-Feb-2026" },
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Transaction Action:", { step: modalStep, customer: selectedCustomer, ...formData });
    setShowModal(false);
    setModalStep("review");
    setFormData({ reason: "", receipt: null });
  };

  return (
    <div>
      <Header />
      {/* Sidebar */}
      <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
        <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
          <Link to="/manager_txn">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Transactions</li>
          </Link>
          <Link to="/review-mgr">
            <li className="py-2 px-4 rounded text-green-800 cursor-pointer">Review Transactions</li>
          </Link>
          <Link to="/credit-debt-mgr">
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Credit & Debt</li>
          </Link>
          <Link to="/report"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Report</li></Link>
        </ul>
        <Link to="/">
          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 m-4">
            Logout
          </button>
        </Link>
      </div>

      {/* Main Content */}
      <div className="w-4/5 h-full float-left p-4">
        <h1 className="text-3xl font-bold mb-4 text-center">Review Transaction</h1>
        <div className="border border-gray-600 float-end w-1/2">
          <ul className="flex gap-4 justify-center items-center">
            <li><img src={Filter} alt="Filter" className="w-5 h-5" /></li>
            <li className="py-2 px-4 rounded bg-gray-300 cursor-pointer">All</li>
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Sales</li>
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Procurement</li>
            <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Production</li>
          </ul>
        </div>

        {/* Customer List */}
        {customers.map((c, i) => (
          <div
            key={i}
            onClick={() => {
              setSelectedCustomer(c);
              setShowModal(true);
              setModalStep("review");
            }}
            className="border border-gray-500 mt-5 p-4 cursor-pointer"
          >
            <ul className="flex gap-4 justify-between items-center">
              <li className="text-sm">{c.name}</li>
              <li>{c.email}</li>
              <li>{c.phone}</li>
              <li>{c.amount}</li>
              <li>{c.type}</li>
              <li className="text-sm">From: {c.from}</li>
              <li className="text-gray-400 text-sm">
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
            {modalStep === "review" && (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">Review Transaction</h2>
                <div className="border border-gray-300 rounded p-4 mb-6">
                  <p className="mb-2"><strong>Name:</strong> {selectedCustomer.name} (Sales Officer)</p>
                  <p className="mb-2"><strong>Email:</strong> {selectedCustomer.email}</p>
                  <p className="mb-2"><strong>Phone:</strong> {selectedCustomer.phone}</p>
                  <p className="mb-2"><strong>Amount:</strong> {selectedCustomer.amount}</p>
                  <p className="mb-2"><strong>From:</strong> {selectedCustomer.from}</p>
                  <p className="mb-2"><strong>Type:</strong> {selectedCustomer.type}</p>
                  <p className="mb-2"><strong>Date:</strong> {selectedCustomer.created}</p>
                  <p className="mb-2"><strong>Transaction Information:</strong> {selectedCustomer.amount}, {selectedCustomer.type}</p>
                  <p className="mb-2"><strong>Description:</strong> Description about the transaction</p>
                  <p className="mb-2"><strong>Receipt:</strong> Receipt images here</p>
                </div>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setModalStep("approve")}
                    className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => setModalStep("reject")}
                    className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="mt-6 block mx-auto text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
              </>
            )}

            {modalStep === "approve" && (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">Confirm Approval</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <label className="block font-semibold">Reason for approval</label>
                  <textarea
                    name="reason"
                    placeholder="Your reason for your approval of this transaction"
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                  <label className="block font-semibold">Upload Receipt</label>
                  <input
                    type="file"
                    name="receipt"
                    onChange={handleChange}
                    className="w-full"
                  />
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                  >
                    Confirm Approval
                  </button><button
                  onClick={() => setShowModal(false)}
                  className="mt-6 block mx-auto text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                </form>
              </>
            )}

            {modalStep === "reject" && (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">Confirm Rejection</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <label className="block font-semibold">Reason for rejection</label>
                  <textarea
                    name="reason"
                    placeholder="Your reason for your rejection of this transaction"
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                  <button
                    type="submit"
                    className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
                  >
                    Confirm Rejection
                  </button>
                  <button
                  onClick={() => setShowModal(false)}
                  className="mt-6 block mx-auto text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Review_Txn;