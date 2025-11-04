import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.div
      className="flex items-center gap-2 select-none cursor-pointer"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ filter: "drop-shadow(0 0 0px rgba(255,255,255,0))" }} // estado base
      whileHover={{
        scale: 1.04,
        filter: "drop-shadow(0 0 14px rgba(255,255,255,0.85))",
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
    >
      {/* Logo IMG */}
      <img
        src="./Aurox.png"
        alt="Aurox Logo"
        className="w-12 h-12 object-contain"
      />

      {/* Texto Blanco Profesional */}
      <h1 className="text-3xl font-semibold tracking-tight text-white">
        Aurox
      </h1>
    </motion.div>
  );
}
