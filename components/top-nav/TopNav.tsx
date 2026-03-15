import React from 'react';
import Logo from '../Logo';
import { IoIosMenu } from 'react-icons/io';
import ThemeToggle from './ThemeToggle';

const TopNavComponent = () => {
  return (
    <div className="flex justify-between">
      <div className="flex">
        <IoIosMenu className="text-4xl cursor-pointer" />

        <div className="flex lg:hidden">
          <Logo />
        </div>
      </div>
      <div className="flex">
        <ThemeToggle />
      </div>
    </div>
  );
};

export default TopNavComponent;
