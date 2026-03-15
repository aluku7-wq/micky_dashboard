'use client';
import { errorAlert, successAlert } from '@/components/Alert';
import FormInput from '@/components/FormInput';
import SubmitButton from '@/components/SubmitBautton';
import { useForgotPasswordMutation } from '@/store/auth/authApi';
import { ApiError } from '@/types/api';
import { ForgotPaasowrdInput, forgotPaasowrdValidation } from '@/validations/authValidationSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const ForgotPassworPage = () => {
  const [forgotPassword, { isLoading, isError, error }] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ForgotPaasowrdInput>({ resolver: zodResolver(forgotPaasowrdValidation) });

  const onSubmit = async (data: ForgotPaasowrdInput) => {
    const res = await forgotPassword(data).unwrap();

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
      <h1 className="font-extrabold text-xl text-foreground mb-2">Forgot Password</h1>

      <FormInput id="email" label="Email" type="email" placeholder="Add your email address" register={register('email')} error={errors.email} />

      <SubmitButton isLoading={isLoading} label="Recover Password" loadingText="Loading..." />

      <Link href={'/login'} className="text-action hover:text-action-hover mt-4 transition">
        Already have an account? Login
      </Link>
    </form>
  );
};

export default ForgotPassworPage;
