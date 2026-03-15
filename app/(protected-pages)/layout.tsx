import TopNavComponent from '@/components/top-nav/TopNav';
import React from 'react';

const PortectedPagesLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex w-full">
      {/* start sidebark */}
      {/* end sidebar */}

      <div className="flex w-full justify-center h-full min-h-screen">
        <div className="flex flex-col w-full flex-1 xl:max-w-420 p-4 lg:pl-0">
          <TopNavComponent />
          <div className="flex h-full pb-4"> {children}</div>
        </div>
      </div>
    </div>
  );
};

export default PortectedPagesLayout;
