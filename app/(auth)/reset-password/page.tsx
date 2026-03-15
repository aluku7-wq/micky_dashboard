'use client';

import { errorAlert, successAlert } from '@/components/Alert';
import FormInput from '@/components/FormInput';
import SubmitButton from '@/components/SubmitBautton';
import { useResetPasswordMutation } from '@/store/auth/authApi';
import { ApiError } from '@/types/api';
import { ResetPassowrdInput, resetPassowrdValidation } from '@/validations/authValidationSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const ResetPasswordPage = () => {
  const searchPrams = useSearchParams();

  const token = searchPrams.get('token');

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPassowrdInput>({ resolver: zodResolver(resetPassowrdValidation) });
  const [resetPssword, { isLoading, isError, error }] = useResetPasswordMutation();
  const onSubmit = async (data: ResetPassowrdInput) => {
    if (!token) return;
    const res = await resetPssword({
      token,
      password: data.password,
    }).unwrap();

    successAlert(res.message);
    reset();
  };

  useEffect(() => {
    if (isError) {
      console.log(error);

      errorAlert((error as ApiError)?.data?.message || 'Failed to login');
    }
  }, [isError, error]);
  return (
    <form className="w-full md:w-1/2 p-4 flex flex-col justify-center items-center gap-4" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="font-extrabold text-xl text-foreground mb-2">Admin Reset Password</h1>
      <FormInput id="password" label="password" type="password" placeholder="Add your password" register={register('password')} error={errors.password} />
      <FormInput
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Confirm your new password"
        register={register('confirmPassword')}
        error={errors.confirmPassword}
      />
      <SubmitButton isLoading={isLoading} label="Reset Password" loadingText="Loading..." />
      <Link href={'/login'} className="text-action hover:text-action-hover mt-4 transition">
        Back to Login
      </Link>
    </form>
  );
};

export default ResetPasswordPage;
