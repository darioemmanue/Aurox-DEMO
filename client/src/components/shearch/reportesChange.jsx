import React from "react";
import styled from "styled-components";
import {
  MdInventory,
  MdCompareArrows,
  MdBatchPrediction,
  MdReceiptLong,
} from "react-icons/md";
const Tooltip = ({ onSelect }) => {
  const handleClick = (type, e) => {
    e.preventDefault();
    // AHORA 'type' será el string correcto ('inventario', 'movimientos', etc.)
    onSelect(type);
  };
  return (
    <StyledWrapper>
      <ul className="example-2">
        <li className="icon-content">
          <a
            href=""
            // 💡 CAMBIO CLAVE AQUÍ: Llama a handleClick con el tipo de reporte
            onClick={(e) => handleClick("inventario", e)}
            aria-label="Inventario"
            data-social="inventario"
          >
            <div className="filled" />
            <MdInventory size="24" />
          </a>
          <div className="tooltip">Inventario</div>
        </li>
        <li className="icon-content">
          <a
            href=""
            onClick={(e) => handleClick("movimientos", e)}
            aria-label="Movimientos"
            data-social="movimientos"
          >
            <div className="filled" />
            <MdCompareArrows size="24" />
          </a>
          <div className="tooltip">Movimientos</div>
        </li>
        <li className="icon-content">
          <a
            href=""
            onClick={(e) => handleClick("lotes", e)}
            aria-label="Lotes"
            data-social="lotes"
          >
            <div className="filled" />
            <MdBatchPrediction size="24" />
          </a>
          <div className="tooltip">Lotes</div>
        </li>
        <li className="icon-content">
          <a
            href=""
            onClick={(e) => handleClick("ventas", e)}
            aria-label="Ventas"
            data-social="ventas"
          >
            <div className="filled" />
            <MdReceiptLong size="24" />
          </a>
          <div className="tooltip">Ventas</div>
        </li>
      </ul>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  ul {
    list-style: none;
  }

  li::after {
    content: "";
    display: block;
    height: 10px; /* Reservamos espacio */
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }

  /* Solo cambiamos la opacidad en hover, no el tamaño */
  li:hover::after {
    opacity: 1;
  }

  .example-2 {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .example-2 .icon-content {
    margin: 0 10px;
    position: relative;
  }
  .example-2 .icon-content .tooltip {
    position: absolute;
    bottom: -30px;
    left: 50%;
    transform: translateX(-50%);
    color: #fff;
    padding: 6px 10px;
    border-radius: 5px;
    opacity: 0;
    pointer-events: none;
    visibility: hidden;
    font-size: 14px;
    transition: all 0.3s ease;
  }
  .example-2 .icon-content:hover .tooltip {
    opacity: 1;
    visibility: visible;
    bottom: -40px;
  }
  .example-2 .icon-content a {
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    color: #4d4d4d;
    background-color: #fff;
    transition: all 0.3s ease-in-out;
  }
  .example-2 .icon-content a:hover {
    box-shadow: 3px 2px 45px 0px rgb(0 0 0 / 12%);
  }
  .example-2 .icon-content a svg {
    position: relative;
    z-index: 1;
    width: 30px;
    height: 30px;
  }
  .example-2 .icon-content a:hover {
    color: white;
  }
  .example-2 .icon-content a .filled {
    position: absolute;
    top: auto;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 0;
    background-color: #000;
    transition: all 0.3s ease-in-out;
  }
  .example-2 .icon-content a:hover .filled {
    height: 100%;
  }
  .example-2 .icon-content a[data-social="inventario"] .filled,
  .example-2 .icon-content a[data-social="inventario"] ~ .tooltip {
    background-color: #1d8db9ff;
  }
  .example-2 .icon-content a[data-social="movimientos"] .filled,
  .example-2 .icon-content a[data-social="movimientos"] ~ .tooltip {
    background-color: #0865bdff;
  }
  .example-2 .icon-content a[data-social="lotes"] .filled,
  .example-2 .icon-content a[data-social="lotes"] ~ .tooltip {
    background-color: #4c5ceaff;
  }
  .example-2 .icon-content a[data-social="ventas"] .filled,
  .example-2 .icon-content a[data-social="ventas"] ~ .tooltip {
    background-color: #0088cc;
  }
`;

export default Tooltip;
