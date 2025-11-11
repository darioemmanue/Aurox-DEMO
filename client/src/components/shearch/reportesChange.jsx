import React from "react";
import styled from "styled-components";

const GlassBar = ({ onSelect }) => {
  const handleChange = (type) => {
    onSelect(type);
  };

  return (
    <StyledWrapper>
      <div className="glass-radio-group">
        {/* ✅ Lotes */}
        <input
          type="radio"
          name="glass-menu"
          id="opt-reportes"
          defaultChecked
          onChange={() => handleChange("lotes")}
        />
        <label htmlFor="opt-reportes">Lotes</label>

        {/* ✅ Movimientos */}
        <input
          type="radio"
          name="glass-menu"
          id="opt-movimientos"
          onChange={() => handleChange("movimientos")}
        />
        <label htmlFor="opt-movimientos">Movimientos</label>

        {/* ✅ Inventario */}
        <input
          type="radio"
          name="glass-menu"
          id="opt-inventario"
          onChange={() => handleChange("inventario")}
        />
        <label htmlFor="opt-inventario">Inventario</label>

        {/* ✅ Ventas */}
        <input
          type="radio"
          name="glass-menu"
          id="opt-ventas"
          onChange={() => handleChange("ventas")}
        />
        <label htmlFor="opt-ventas">Ventas</label>

        <div className="glass-glider" />
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .glass-radio-group {
    --bg: rgba(255, 255, 255, 0.06);
    --text: #e5e5e5;

    display: flex;
    position: relative;
    background: var(--bg);
    border-radius: 1rem;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow: inset 1px 1px 4px rgba(255, 255, 255, 0.2),
      inset -1px -1px 6px rgba(0, 0, 0, 0.3), 0 4px 12px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    width: fit-content;
  }

  .glass-radio-group input {
    display: none;
  }

  .glass-radio-group label {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 110px;
    font-size: 14px;
    padding: 0.8rem 1.6rem;
    cursor: pointer;
    font-weight: 600;
    letter-spacing: 0.3px;
    color: var(--text);
    position: relative;
    z-index: 2;
    transition: color 0.3s ease-in-out;
  }

  .glass-radio-group label:hover {
    color: white;
  }

  .glass-radio-group input:checked + label {
    color: #fff;
  }

  .glass-glider {
    position: absolute;
    top: 0;
    bottom: 0;
    width: calc(100% / 4);
    border-radius: 1rem;
    z-index: 1;
    transition: transform 0.5s cubic-bezier(0.37, 1.95, 0.66, 0.56),
      background 0.4s ease-in-out, box-shadow 0.4s ease-in-out;
  }

  /* ✅ LOTES — celeste suave pastel */
  #opt-reportes:checked ~ .glass-glider {
    transform: translateX(0%);
    background: linear-gradient(135deg, #b3e5ff55, #8fd3ff);
    box-shadow: 0 0 18px rgba(150, 210, 255, 0.5),
      0 0 10px rgba(200, 230, 255, 0.4) inset;
  }

  /* ✅ MOVIMIENTOS — azul vibrante */
  #opt-movimientos:checked ~ .glass-glider {
    transform: translateX(100%);
    background: linear-gradient(135deg, #8fc9ff55, #57a8ff);
    box-shadow: 0 0 18px rgba(120, 170, 255, 0.5),
      0 0 10px rgba(180, 210, 255, 0.4) inset;
  }

  /* ✅ INVENTARIO — azul hielo */
  #opt-inventario:checked ~ .glass-glider {
    transform: translateX(200%);
    background: linear-gradient(135deg, #d0e7ff55, #a6ceff);
    box-shadow: 0 0 18px rgba(160, 200, 255, 0.5),
      0 0 10px rgba(210, 240, 255, 0.4) inset;
  }

  /* ✅ VENTAS — azul aqua/turquesa */
  #opt-ventas:checked ~ .glass-glider {
    transform: translateX(300%);
    background: linear-gradient(135deg, #b7f0ff55, #6fe8ff);
    box-shadow: 0 0 18px rgba(100, 220, 255, 0.5),
      0 0 10px rgba(200, 250, 255, 0.4) inset;
  }
`;

export default GlassBar;
