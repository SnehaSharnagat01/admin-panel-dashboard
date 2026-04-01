import React from "react";

import {MoveRight} from "lucide-react";

const Dashboard = ({ isOpen }) => {
  const submenuItem =
    "flex items-center gap-3 px-2 py-2 text-sm text-[#9EA4AB] hover:bg-[#2b394a] hover:text-white rounded-md ml-4 transition-all duration-200";

  return (
    <div
      className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
    >
      <div className={submenuItem}>
        <MoveRight className="text-md" />
        <span>Analytics</span>
        
      </div>
      <div className={submenuItem}>
        <MoveRight className="text-md" />
        <span>E-Commerce</span>
        <h4 className="bg-[#3b82f6] px-1 rounded-md text-white">Pro</h4>
      </div>
      <div className={submenuItem}>
        <MoveRight className="text-md" />
        <span>Crypto</span>
        <h4 className="bg-[#3b82f6] px-1 rounded-md text-white">Pro</h4>
      </div>
    </div>
  );
};

export default Dashboard;