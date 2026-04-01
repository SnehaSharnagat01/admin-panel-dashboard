import React from 'react';

const Crypto = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Crypto Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Dummy Cards */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
           <p className="text-gray-500">Bitcoin (BTC)</p>
           <h2 className="text-xl font-bold">$64,000.00</h2>
        </div>
      </div>
    </div>
  );
};

export default Crypto;
