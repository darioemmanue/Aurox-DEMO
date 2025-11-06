// --- QuaggaScanner.jsx ---
// ✅ Solución definitiva: carga dinámica + definición global antes del import
import React, { useEffect, useRef, useState } from "react";

const QuaggaScanner = ({ onDetected }) => {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const lastCodesRef = useRef([]);
  const quaggaRef = useRef(null);

  // 🔹 Inicia el escáner
  const startScanner = async () => {
    try {
      setLoading(true);

      // 🧩 1. Definir variable global ANTES de importar Quagga
      if (typeof window !== "undefined" && !window.glMatrixArrayType) {
        window.glMatrixArrayType = Float32Array;
      }

      // 🧩 2. Importar dinámicamente (esperar hasta que se cargue)
      const { default: Quagga } = await import("quagga");
      quaggaRef.current = Quagga;

      setActive(true);
      setLoading(false);

      // 🧩 3. Inicializar Quagga
      Quagga.init(
        {
          inputStream: {
            type: "LiveStream",
            target: videoRef.current,
            constraints: {
              facingMode: "environment",
              width: 640,
              height: 480,
            },
            area: {
              top: "20%",
              right: "20%",
              left: "20%",
              bottom: "20%",
            },
          },
          locator: { patchSize: "medium", halfSample: false },
          decoder: {
            readers: [
              "ean_reader",
              "ean_8_reader",
              "upc_reader",
              "upc_e_reader",
              "code_128_reader",
            ],
          },
          locate: true,
          numOfWorkers: navigator.hardwareConcurrency || 4,
          frequency: 10,
        },
        (err) => {
          if (err) {
            console.error("❌ Error iniciando Quagga:", err);
            setActive(false);
            return;
          }
          Quagga.start();
        }
      );

      // 🧩 4. Detección de código
      Quagga.onDetected((data) => {
        const code = data.codeResult.code;
        const lastCodes = lastCodesRef.current;

        lastCodes.push(code);

        if (lastCodes.filter((c) => c === code).length >= 3) {
          onDetected(code);
          stopScanner();
        }

        if (lastCodes.length > 5) lastCodes.shift();
      });
    } catch (e) {
      console.error("Error al iniciar escáner:", e);
      setActive(false);
      setLoading(false);
    }
  };

  // 🔹 Detener escáner
  const stopScanner = () => {
    try {
      if (quaggaRef.current) {
        quaggaRef.current.offDetected();
        quaggaRef.current.stop();
      }
    } catch (e) {
      console.warn("⚠️ Scanner ya detenido o no inicializado:", e);
    }
    setActive(false);
  };

  // 🔹 Limpieza al desmontar
  useEffect(() => {
    return () => stopScanner();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 🔹 Render
  return (
    <div className="flex flex-col items-center p-4 bg-gray-100 border rounded-lg shadow-md">
      <div
        ref={videoRef}
        className="absolute w-[400px] h-[400px] opacity-0 pointer-events-none"
      />

      <div className="w-36 h-36 md:w-44 md:h-44 bg-black border-2 border-green-500 rounded-lg shadow-inner"></div>

      <div className="mt-3 flex gap-2">
        {!active ? (
          <button
            onClick={startScanner}
            disabled={loading}
            className={`px-4 py-2 rounded-lg shadow transition-transform duration-200 hover:scale-105 ${
              loading
                ? "bg-gray-400 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {loading ? "Cargando..." : "Activar cámara"}
          </button>
        ) : (
          <button
            onClick={stopScanner}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow transition-transform duration-200 hover:scale-105"
          >
            Detener
          </button>
        )}
      </div>
    </div>
  );
};

export default QuaggaScanner;
