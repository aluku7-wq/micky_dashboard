import Image from 'next/image';
import React from 'react';
import backgroundImage from '@/assets/background-images/auth-page.jpg';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex items-center bg-background min-h-screen p-4 h-screen">
      <div className="h-full max-w-260 md:max-h-160 mx-auto overflow-hidden w-full bg-surface flex rounded-lg shadow-xl">
        <Image src={backgroundImage} alt="Admin auth" className="object-cover w-1/2 hidden md:flex" />
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
