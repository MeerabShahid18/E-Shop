import React from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "../../static/data";

const Navbar = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 px-4 md:px-0">
      {navItems &&
        navItems.map((i, index) => (
          <NavLink
            key={index}
            to={i.url}
            className={({ isActive }) =>
              `block w-full md:w-auto text-lg md:text-base font-[500] transition duration-300
              ${
                isActive
                  ? "text-[#17dd1f]"
                  : "text-black md:text-white hover:text-[#17dd1f]"
              }`
            }
          >
            {({ isActive }) => (
              <span className="relative inline-block group pb-1">
                {i.title}

                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-[#17dd1f] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </span>
            )}
          </NavLink>
        ))}
    </div>
  );
};

export default Navbar;