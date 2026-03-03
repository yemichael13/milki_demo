import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/sales/Header";
import Filter from "../../assets/filter-outline.svg"

const Transaction = () => {
    return (
        <div>
            <Header />
            <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
                <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
                    <li className="py-2 px-4 rounded text-green-800 cursor-pointer">Transactions</li>
                    <Link to="/customers"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Customers</li></Link>
                    <Link to="/customer-credit"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Customer's Credit</li></Link>
                    <Link to="/create-transaction"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Create Transaction</li></Link>
                </ul>
                <Link to="/"><button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 m-4">Logout</button></Link>
            </div>
            <div className="w-4/5 h-full float-left p-4">
                <h1 className="text-3xl font-bold mb-4 text-center">Your Transactions</h1>
                <div className="border border-gray-600 float-end w-1/2">
                    <ul className="flex gap-4 justify-center items-center">
                        <li><img src={Filter} alt="Filter" className="w-5 h-5" /></li>
                        <li className="py-2 px-4 rounded bg-gray-300 cursor-pointer">All</li>
                        <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Pending</li>
                        <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Approved</li>
                        <li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Rejected</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-20 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>Paid</li>
                        <li>Approved</li>
                        <li className="text-gray-400">22-Feb-2026</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>Credit</li>
                        <li>Pending</li>
                        <li className="text-gray-400">12-Feb-2026</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>Paid</li>
                        <li>Approved</li>
                        <li className="text-gray-400">12-Feb-2026</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>Credit</li>
                        <li>Rejected</li>
                        <li className="text-gray-400">22-Feb-2026</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Transaction;