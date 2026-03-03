import React from "react";
import Header from "../../components/sales/Header";
import { Link } from "react-router-dom";
import Search from "../../assets/search-outline.svg"

const Credit = () => {
    return (
        <div>
            <Header />
            <div className="w-1/5 h-screen border-r border-gray-300 float-left flex flex-col justify-between py-20">
                <ul className="flex flex-col p-4 font-semibold justify-center gap-5">
                    <Link to="/sales_txn"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Transactions</li></Link>
                    <Link to="/customers"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Customers</li></Link>
                    <Link to="/customer-credit"><li className="py-2 px-4 rounded text-green-800 cursor-pointer">Customer's Credit</li></Link>
                    <Link to="/create-transaction"><li className="py-2 px-4 rounded hover:bg-gray-200 cursor-pointer">Create Transaction</li></Link>
                </ul>
                <Link to="/"><button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 m-4">Logout</button></Link>
            </div>
            
            <div className="w-4/5 h-full float-left p-4">
                <h1 className="text-3xl font-bold mb-4 text-center">Customer's Credit</h1>
                
                <div className="border border-gray-600 float-end rounded-2xl w-1/3 px-4 py-2 flex gap-4 justify-start items-center">
                    
                        <img src={Search} alt="Filter" className="w-5 h-5" />
                        <p>Search...</p>
                    
                </div>
                <div className="border border-gray-500 mt-20 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name<br />name@gmail.com<br />0911111111</li>
                        <li className="text-red-600">Credit: 500000</li>
                        <li className="text-green-600">Paid: 200000</li>
                        <li>Remaining: 300000</li>
                        <li className="text-blue-600 hover:underline cursor-pointer">Detail</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name<br />name@gmail.com<br />0911111111</li>
                        <li className="text-red-600">Credit: 500000</li>
                        <li className="text-green-600">Paid: 200000</li>
                        <li>Remaining: 300000</li>
                        <li className="text-blue-600 hover:underline cursor-pointer">Detail</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name<br />name@gmail.com<br />0911111111</li>
                        <li className="text-red-600">Credit: 500000</li>
                        <li className="text-green-600">Paid: 200000</li>
                        <li>Remaining: 300000</li>
                        <li className="text-blue-600 hover:underline cursor-pointer">Detail</li>
                    </ul>
                </div>
                <div className="border border-gray-500 mt-5 p-4">
                    <ul className="flex gap-4 justify-between items-center">
                        <li className="text-sm">Name Name<br />name@gmail.com<br />0911111111</li>
                        <li className="text-red-600">Credit: 500000</li>
                        <li className="text-green-600">Paid: 200000</li>
                        <li>Remaining: 300000</li>
                        <li className="text-blue-600 hover:underline cursor-pointer">Detail</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}


export default Credit;