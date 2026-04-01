import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  RiEqualizerLine,
  RiUserLine,
  RiBillLine,
  RiListUnordered,
  RiGroupLine,
  RiArrowDropDownLine,
  RiCheckboxCircleLine,
} from "@remixicon/react";
import {
  PanelsTopLeft,
  Coffee,
  Mailbox,
  Table2,
  Bell,
  MapPinned,
  SlidersHorizontal,
  Layers3,
} from "lucide-react";
import Dashboard from "./Dashboard/Dashboard";

const SideNav = () => {
  const [isDashboardOpen, setIsDashboardOpen] = useState(true);

  const navItem =
    "flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-[#2b394a] hover:text-white transition-colors cursor-pointer";
  const leftItem = "flex items-center gap-3";
  const sectionTitle =
    "mt-6 mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#6f7782]";

  return (
    <div className="w-[17%] min-h-screen bg-[#222E3C] px-4 py-5 text-[#9EA4AB] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#4a5568] [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-track]:bg-[#222E3C]">
      <Link to="/">
        <h1 className="px-3 text-xl font-bold text-white">
          AdminKit <span className="text-[#3b82f6]">PRO</span>
        </h1>
      </Link>

      <div className="mt-6 flex items-center gap-3 rounded-lg px-3 py-3">
        <img
          className="h-12 w-12 rounded-md object-cover"
          src="https://crypto-dashboard-snowy-sigma.vercel.app/assets/avatar-XOYZEND0.jpg"
          alt="Charles Hall"
        />
        <div className="leading-tight">
          <h1 className="font-semibold text-white">Charles Hall</h1>
          <p className="text-sm text-[#9EA4AB]">Designer</p>
        </div>
      </div>

      <div className="mt-6">
        <h5 className={sectionTitle}>Pages</h5>

        <div
          className={`${navItem} ${isDashboardOpen ? "bg-[#1e293b] text-white font-medium" : ""}`}
          onClick={() => setIsDashboardOpen((prev) => !prev)}
        >
          <div className={leftItem}>
            <RiEqualizerLine className="text-lg" />
            <h3>Dashboard</h3>
          </div>
          <RiArrowDropDownLine
            className={`text-xl transition-transform duration-200 ${isDashboardOpen ? "rotate-180" : ""}`}
          />
        </div>

        <Dashboard isOpen={isDashboardOpen} />

        <div className={navItem}>
          <div className={leftItem}>
            <PanelsTopLeft className="text-lg" />
            <h3>Pages</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>

        <Link to="/profile" className={navItem}>
          <div className={leftItem}>
            <RiUserLine className="text-lg" />
            <h3>Profile</h3>
          </div>
        </Link>

        <div className={navItem}>
          <div className={leftItem}>
            <RiBillLine className="text-lg" />
            <h3>Invoice</h3>
          </div>
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <RiListUnordered className="text-lg" />
            <h3>Task</h3>
          </div>
          <h4 className="rounded-md bg-[#3b82f6] px-1 text-white">Pro</h4>
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <RiGroupLine className="text-lg" />
            <h3>Auth</h3>
          </div>
        </div>

        <h5 className={sectionTitle}>Components</h5>

        <Link to="/ui-elements" className={navItem}>
          <div className={leftItem}>
            <Mailbox className="text-lg" />
            <h3>UI Elements</h3>
          </div>
        </Link>

        <div className={navItem}>
          <div className={leftItem}>
            <Coffee className="text-lg" />
            <h3>Icons</h3>
          </div>
          <h4 className="rounded-md bg-white px-1 text-black">1500+</h4>
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <RiCheckboxCircleLine className="text-lg" />
            <h3>Forms</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <RiListUnordered className="text-lg" />
            <h3>Tables</h3>
          </div>
        </div>

        <h5 className={sectionTitle}>Plugins & Addons</h5>

        <div className={navItem}>
          <div className={leftItem}>
            <SlidersHorizontal className="text-lg" />
            <h3>Form Plugins</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <Table2 className="text-lg" />
            <h3>DataTables</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <Layers3 className="text-lg" />
            <h3>Charts</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <Bell className="text-lg" />
            <h3>Notifications</h3>
          </div>
          <h4 className="rounded-md bg-[#3b82f6] px-1 text-white">Pro</h4>
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <MapPinned className="text-lg" />
            <h3>Maps</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>

        <div className={navItem}>
          <div className={leftItem}>
            <Layers3 className="text-lg" />
            <h3>Multi Level</h3>
          </div>
          <RiArrowDropDownLine className="text-xl" />
        </div>
      </div>
    </div>
  );
};

export default SideNav;