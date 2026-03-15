'use client';
import { errorAlert } from '@/components/Alert';
import FormInput from '@/components/FormInput';
import SubmitButton from '@/components/SubmitBautton';
import { useLoginMutation } from '@/store/auth/authApi';
import { ApiError } from '@/types/api';
import { AdminLoginInput, adminLoginValidation } from '@/validations/authValidationSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLoginInput>({ resolver: zodResolver(adminLoginValidation) });

  const [login, { isLoading, isError, error }] = useLoginMutation();

  const router = useRouter();
  const onSubmit = async (data: AdminLoginInput) => {
    await login(data).unwrap();
    router.push('/dashboard');
  };

  useEffect(() => {
    if (isError) {
      errorAlert((error as ApiError)?.data?.message || 'Failed to login');
    }
  }, [isError, error]);

  return (
    <form className="w-full md:w-1/2 p-4 flex gap-4 flex-col justify-center text-foreground-muted" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="font-extrabold text-xl text-foreground mb-2">Admin Login</h1>
      <FormInput id="email" label="Email" type="email" placeholder="Add your email address" register={register('email')} error={errors.email} />
      <FormInput id="password" label="password" type="password" placeholder="Add your password" register={register('password')} error={errors.password} />

      <SubmitButton isLoading={isLoading} label="Login" loadingText="Loading..." />

      <Link href={'/forgot-password'} className="mt-4 text-action hover:text-action-hover">
        Forgot your password?
      </Link>
    </form>
  );
};

export default LoginPage;
