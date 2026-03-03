import React from "react";
import { Link } from "react-router-dom";


const Login = () => {
  return (
    <div className="items-center justify-center">
        <div className="bg-gray-200 py-4 px-8 rounded-lg shadow-md flex flex-col w-1/3 justify-center items-center mx-auto mt-20">
            <h1 className="text-4xl font-bold mb-4">Milki Food Complex</h1>
            <h2 className="text-2xl font-bold mb-2">Login to continue</h2>
            <form>
                <input type="text" placeholder="Email" className="w-full p-2 mb-2 border rounded" />
                <input type="password" placeholder="Password" className="w-full p-2 mb-2 border rounded" />
                <Link to="/sales_txn"><button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Sales Login</button></Link>
                <Link to="/procurement_txn"><button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Procurement Login</button></Link>
                <Link to="/production_txn"><button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Production Login</button></Link>
                <Link to="/accountant_txn"><button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Accountant Login</button></Link>
                <Link to="/manager_txn"><button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Manager Login</button></Link>
                <Link to="/manage-users"><button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-2">Admin Login</button></Link>
            </form>
        </div>
    </div>
  )
}

export default Login;