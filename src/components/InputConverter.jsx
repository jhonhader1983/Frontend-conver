import React, { useState } from "react";

function InputConverter() {
  const [category, setCategory] = useState("tiempo");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");

  // Tasas de conversión que pasaste
  const tasas = {
    usd: { cop: 3896.5, eur: 0.85, mxn: 18.37 },
    cop: { usd: 0.000256, eur: 0.000218, mxn: 0.00472 },
    eur: { usd: 1.17, cop: 4590.4, mxn: 21.66 },
    mxn: { usd: 0.05445, eur: 0.04, cop: 212.59 },
  };

  const handleConvert = () => {
    let res = "";
    let num = parseFloat(value);

    if (isNaN(num)) {
      setResult("⚠️ Ingresa un número válido");
      return;
    }

    switch (category) {
      case "tiempo":
        const timeUnits = {
          segundos: 1,
          minutos: 60,
          horas: 3600,
          dias: 86400,
        };
        if (from && to) {
          res = `${num} ${from} = ${(num * timeUnits[from] / timeUnits[to]).toFixed(2)} ${to}`;
        } else res = "Selecciona unidades válidas";
        break;

      case "peso":
        const weightUnits = {
          g: 1,
          kg: 1000,
          lb: 453.592,
          oz: 28.3495,
        };
        if (from && to) {
          res = `${num} ${from} = ${(num * weightUnits[from] / weightUnits[to]).toFixed(2)} ${to}`;
        } else res = "Selecciona unidades válidas";
        break;

      case "temperatura":
        if (from === "c" && to === "f") res = `${num} °C = ${((num * 9) / 5 + 32).toFixed(2)} °F`;
        else if (from === "f" && to === "c") res = `${num} °F = ${(((num - 32) * 5) / 9).toFixed(2)} °C`;
        else if (from === "c" && to === "k") res = `${num} °C = ${(num + 273.15).toFixed(2)} K`;
        else if (from === "k" && to === "c") res = `${num} K = ${(num - 273.15).toFixed(2)} °C`;
        else if (from === "f" && to === "k") res = `${num} °F = ${(((num - 32) * 5) / 9 + 273.15).toFixed(2)} K`;
        else if (from === "k" && to === "f") res = `${num} K = ${(((num - 273.15) * 9) / 5 + 32).toFixed(2)} °F`;
        else res = "Conversión no válida";
        break;

      case "moneda":
        if (from && to) {
          if (from === to) {
            res = `${num} ${from.toUpperCase()} = ${num} ${to.toUpperCase()}`;
          } else {
            const tasa = tasas[from]?.[to];
            if (tasa) {
              res = `${num} ${from.toUpperCase()} ≈ ${(num * tasa).toFixed(2)} ${to.toUpperCase()}`;
            } else {
              res = "Conversión no disponible";
            }
          }
        } else res = "Selecciona monedas válidas";
        break;

      default:
        res = "Selecciona una categoría";
    }

    setResult(res);
  };

  const getOptions = () => {
    switch (category) {
      case "tiempo":
        return ["segundos", "minutos", "horas", "dias"];
      case "peso":
        return ["g", "kg", "lb", "oz"];
      case "temperatura":
        return ["c", "f", "k"];
      case "moneda":
        return ["usd", "cop", "eur", "mxn"];
      default:
        return [];
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <label>
        Categoría:
        <select value={category} onChange={(e) => { setCategory(e.target.value); setFrom(""); setTo(""); }}>
          <option value="tiempo">Tiempo</option>
          <option value="peso">Peso</option>
          <option value="temperatura">Temperatura</option>
          <option value="moneda">Moneda</option>
        </select>
      </label>

      <br /><br />

      <label>
        De:
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="">--</option>
          {getOptions().map((opt) => <option key={opt} value={opt}>{opt.toUpperCase()}</option>)}
        </select>
      </label>

      <label style={{ marginLeft: "10px" }}>
        A:
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="">--</option>
          {getOptions().map((opt) => <option key={opt} value={opt}>{opt.toUpperCase()}</option>)}
        </select>
      </label>

      <br /><br />

      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ingresa un valor"
      />

      <button onClick={handleConvert} style={{ marginLeft: "10px" }}>
        Convertir
      </button>

      <p>{result}</p>
    </div>
  );
}

export default InputConverter;
