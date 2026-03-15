import React from 'react';
import ButtonLoader from './ButtonLoader';

interface SubmitButtonProps {
  isLoading: boolean;
  label?: string;
  loadingText?: string;
}
const SubmitButton: React.FC<SubmitButtonProps> = ({ isLoading, label, loadingText }) => {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full bg-action p-2 rounded-xl mt-2 hover:bg-action-active transition disabled:opacity-60 disabled:cursor-not-allowed font-bold text-white"
    >
      {isLoading ? (
        <span className="flex w-full justify-center gap-2">
          <ButtonLoader />
          {loadingText}
        </span>
      ) : (
        label
      )}
    </button>
  );
};

export default SubmitButton;
