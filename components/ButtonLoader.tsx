import React from 'react';
import { motion } from 'framer-motion';
import { RiLoader3Line } from 'react-icons/ri';

const ButtonLoader = () => {
  return (
    <div className="flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-current">
        <RiLoader3Line className="text-2xl" />
      </motion.div>
    </div>
  );
};

export default ButtonLoader;
