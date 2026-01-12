import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-around bg-blue-950 text-white py-5">
      <div className="logo">
        <span className="font-bold text-3xl mx-8 ">TodoList</span>
      </div>


      <ul className="flex gap-8 mx-9 items-center text-xl">
        <li className="cursor-pointer hover:font-bold transition-all duration-100">Home</li>
        <li className="cursor-pointer hover:font-bold transition-all duration-100">Your Tasks</li>
       
      </ul>
    </nav>
  );
};

export default Navbar;
