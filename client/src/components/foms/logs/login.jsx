import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoginCard from "../../cards/loginCard";

export default function Login() {
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setShowNotification(true), 1000);

    const hideTimer = setTimeout(() => setShowNotification(false), 6000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 w-full h-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fondo-login4.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[3px] z-0"></div>

        <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-white [text-shadow:_0_2px_4px_rgb(0_0_0_/_50%)]">
              Login
            </h1>
            <p className="text-white text-lg mt-2 [text-shadow:_0_1px_3px_rgb(0_0_0_/_50%)]">
              Logéate y comienza tu gestión
            </p>
          </div>
          <LoginCard />
        </div>
      </div>

      <div className=" flex absolute mt-10 top-6 left-6 z-50 pointer-events-none">
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -400, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex items-center mt-10 ms-10 space-x-10 bg-white/800   rounded-xl shadow-5xl  p-4 max-w-xl"
            >
              <img
                src="/Aurox.png"
                alt="Logo Empresa"
                className="w-12 h-12 object-contain p-1 rounded-lg shadow-inner"
              />
              <div className="flex flex-col font-sans">
                <span className="font-bold text-lg bg-blue -600 text-white px-2 py-1 rounded-md shadow-5xl">
                  ¡Bienvenido a Aurox!
                </span>
                <span className="text-sm text-white">
                  Logueate y comienza a gestionar tu negocio
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
