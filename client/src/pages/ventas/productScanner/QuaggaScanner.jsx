import React, { useEffect, useRef, useState } from "react";
import Quagga from "quagga";

const QuaggaScanner = ({ onDetected }) => {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);
  let lastCodes = [];

  const startScanner = () => {
    setActive(true);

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
        locator: {
          patchSize: "medium",
          halfSample: false,
        },
        decoder: {
          readers: [
            "ean_reader",
            "ean_8_reader",
            "upc_reader",
            "upc_e_reader",
            "code_128_reader",
          ],
          debug: {
            drawBoundingBox: true,
            showFrequency: true,
            drawScanline: true,
            showPattern: true,
          },
        },
        locate: true,
        numOfWorkers: navigator.hardwareConcurrency || 4,
        frequency: 10,
      },
      (err) => {
        if (err) {
          console.error("Quagga init error:", err);
          setActive(false);
          return;
        }
        Quagga.start();
      }
    );

    Quagga.onDetected((data) => {
      const code = data.codeResult.code;
      lastCodes.push(code);

      if (lastCodes.filter((c) => c === code).length >= 3) {
        onDetected(code);
        stopScanner();
      }

      if (lastCodes.length > 5) lastCodes.shift();
    });
  };

  const stopScanner = () => {
    try {
      Quagga.offDetected();
      Quagga.stop();
    } catch (e) {
      console.warn("Scanner already stopped", e);
    }
    setActive(false);
  };

  useEffect(() => {
    return () => stopScanner();
  }, []);

  return (
    <div className="flex flex-col items-center p-4 bg-gray-100 border rounded">
      {/* Cámara real (oculta pero grande para precisión) */}
      <div
        ref={videoRef}
        className="absolute w-[400px] h-[400px] opacity-0 pointer-events-none"
      />

      {/* Vista previa mini */}
      <div className="w-32 h-32 md:w-40 md:h-40 bg-black border border-green-500 rounded-lg"></div>

      <div className="mt-3 flex gap-2">
        {!active ? (
          <button
            onClick={startScanner}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Activar cámara
          </button>
        ) : (
          <button
            onClick={stopScanner}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Detener
          </button>
        )}
      </div>
    </div>
  );
};

export default QuaggaScanner;
