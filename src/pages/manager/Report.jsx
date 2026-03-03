import React from "react";
import Header from "../../components/manager/Header";
import { Link } from "react-router-dom";


const Report = () => {
    return (
        <div>
            <Header />
            <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
                <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
                    <Link to="/manager_txn"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Transactions</li></Link>
                    <Link to="/review-mgr"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Review Transaction</li></Link>
                    <Link to="/credit-debt-mgr"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Credit & Debt</li></Link>
                    <Link to="/report"><li className="py-2 px-4 rounded text-green-800 cursor-pointer">Report</li></Link>

                </ul>
                <Link to="/"><button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 m-4">Logout</button></Link>
            </div>
            
            <div className="w-4/5 h-full float-left p-4 border border-gray-500 mt-5">
                <h1 className="text-3xl font-bold mb-4 text-center">Report</h1>
                <h3 className="text-xl font-semibold mb-2">Summary</h3>
                <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <h3 className="text-xl font-semibold mb-2">Details</h3>
                <p className="mb-4">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Export CSV</button>
            </div>
        </div>
    )
}


export default Report;