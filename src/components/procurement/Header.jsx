import React from "react";

const Header = () => {
    return (
        <div className="flex justify-between items-center py-2 px-4 border-b border-gray-300">
            <h1 className="text-4xl font-bold mb-4">Milki Financial ERP</h1>
            <h2 className="text-xl ">Welcome Name Name (<span className="text-gray-500 text-sm">Procurement Officer</span>)</h2>
        </div>
    )
}

export default Header;