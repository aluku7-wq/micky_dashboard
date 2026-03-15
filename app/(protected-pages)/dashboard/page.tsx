'use client';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { changeName } from '@/store/test/testSlice';
import React from 'react';

const DashboardPage = () => {
  const nameState = useAppSelector((state) => state.test);

  const dispatch = useAppDispatch();

  console.log(nameState);

  return (
    <div>
      <button className="bg-action text-white" onClick={() => dispatch(changeName('Godrick'))}>
        change name
      </button>
    </div>
  );
};

export default DashboardPage;
