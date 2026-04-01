import React from 'react';

const UiElements = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">UI Components</h1>
      <div className="space-x-4">
         <button className="bg-blue-600 text-white px-4 py-2 rounded">Primary Button</button>
         <button className="bg-gray-200 text-black px-4 py-2 rounded">Secondary Button</button>
      </div>
    </div>
  );
};

export default UiElements;
