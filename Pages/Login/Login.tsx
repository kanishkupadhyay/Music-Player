"use client";

import LoginCard from "@/Components/Organisms/LoginCard/LoginCard";
import RegisterCard from "@/Components/Organisms/RegisterCard/RegisterCard";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden py-[80px]">
      <AnimatePresence mode="wait">
        {!isRegister ? (
          <LoginCard key="login" onSwitch={() => setIsRegister(true)} />
        ) : (
          <RegisterCard key="register" onSwitch={() => setIsRegister(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
