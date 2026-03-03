import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/manager/Header";
import Filter from "../../assets/filter-outline.svg"

const Transaction = () => {
    return (
        <div>
            <Header />
            <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
                <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
                    <li className="py-2 px-4 rounded text-green-800 cursor-pointer">Transactions</li>
                    <Link to="/review-mgr"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Review Transactions</li></Link>
                    <Link to="/credit-debt-mgr"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Credit & Debt</li></Link>
                    <Link to="/report"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Report</li></Link>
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
                        <li>200000</li>
                        <li>Paid</li>
                        <li className="text-sm">From: <br />Name Name (Procurement Officer)</li>
                        <li className="text-green-600">Approved</li>

                        <li className="text-gray-400">22-Feb-2026</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>150000</li>
                        <li>Credit</li>
                        <li className="text-sm">From: <br />Name Name (Sales Officer)</li>
                        <li className="text-yellow-600">Pending</li>
                        <li className="text-gray-400">12-Feb-2026</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>300000</li>
                        <li>Paid</li>
                        <li className="text-sm">From: <br />Name Name (Production Officer)</li>
                        <li className="text-green-600">Approved</li>
                        <li className="text-gray-400">12-Feb-2026</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name <br />name@gmail.com <br />0911111111</li>
                        <li>400000</li>
                        <li>Credit</li>
                        <li className="text-sm">From: <br />Name Name (Sales Officer)</li>
                        <li className="text-red-600">Rejected</li>
                        <li className="text-gray-400">22-Feb-2026</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Transaction;