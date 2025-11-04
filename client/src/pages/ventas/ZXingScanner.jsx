import React, { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";

const ZXingScanner = ({ onDetected }) => {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);
  const reader = useRef(null);

  const startScanner = async () => {
    setActive(true);
    reader.current = new BrowserMultiFormatReader();

    reader.current.decodeFromVideoDevice(
      null,
      videoRef.current,
      (result) => {
        if (result) {
          onDetected(result.getText());
          stopScanner();
        }
      }
    );
  };

  const stopScanner = () => {
    reader.current?.reset();
    setActive(false);
  };

  useEffect(() => {
    return () => stopScanner();
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-gray-100">
      <video ref={videoRef} className="w-full h-64 bg-black rounded" />
      <div className="mt-3 flex gap-2">
        {!active ? (
          <button
            onClick={startScanner}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Iniciar Cámara (ZXing)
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

export default ZXingScanner;
