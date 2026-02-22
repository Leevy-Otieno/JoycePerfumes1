import React from "react";
import Logo from "./Logo";
import { IoSearch } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { MdShoppingCart } from "react-icons/md";

const Header = () => {
  return (
    <header className="h-16 shadow-md">
      <div className="h-full container mx-auto flex items-center px-4 justify-between">
        <div className="">
          <Logo w={90} h={60} />
        </div>
        <div className="hidden lg:flex items-center w-full justify-between max-w-sm border rounded-full focus-within:shadow pl-2">
          <input
            type="text"
            placeholder="search products here..."
            className="w-full outline-none  "
          ></input>
          <div className="text lg min-w-[50px] h-8 bg-red-500 flex items-center justify-center rounded-r-full">
            <IoSearch />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-3xl cursor-pointer">
            <FaRegUserCircle />
          </div>
          <div className="text-2xl">
            <MdShoppingCart />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
