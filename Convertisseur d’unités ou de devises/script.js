const CONVERSIONS = {
  length: {
    m: { label: "Mètre (m)", symbol: "m", toBase: (v) => v, fromBase: (v) => v },
    km: { label: "Kilomètre (km)", symbol: "km", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    cm: { label: "Centimètre (cm)", symbol: "cm", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
    mm: { label: "Millimètre (mm)", symbol: "mm", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    mi: { label: "Mile (mi)", symbol: "mi", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 }
  },
  mass: {
    kg: { label: "Kilogramme (kg)", symbol: "kg", toBase: (v) => v, fromBase: (v) => v },
    g: { label: "Gramme (g)", symbol: "g", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    t: { label: "Tonne (t)", symbol: "t", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    lb: { label: "Livre (lb)", symbol: "lb", toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 }
  },
  temperature: {
    C: { label: "Celsius (°C)", symbol: "°C", toBase: (v) => v, fromBase: (v) => v },
    F: { label: "Fahrenheit (°F)", symbol: "°F", toBase: (v) => (v - 32) * (5 / 9), fromBase: (v) => v * (9 / 5) + 32 },
    K: { label: "Kelvin (K)", symbol: "K", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 }
  }
};

const categorySelect = document.getElementById("category");
const valueInput = document.getElementById("value-input");
const fromSelect = document.getElementById("from-unit");
const toSelect = document.getElementById("to-unit");
const swapBtn = document.getElementById("swap-btn");
const resultOutput = document.getElementById("result-output");
const errorText = document.getElementById("error-text");

function formatNumber(value) {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 4
  }).format(value);
}

function populateUnits() {
  const units = CONVERSIONS[categorySelect.value];
  const keys = Object.keys(units);

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  keys.forEach((key) => {
    fromSelect.add(new Option(units[key].label, key));
    toSelect.add(new Option(units[key].label, key));
  });

  if (keys.length > 1) {
    toSelect.value = keys[1];
  }

  convert();
}

function convert() {
  const raw = valueInput.value.trim().replace(",", ".");
  errorText.textContent = "";

  if (raw === "") {
    resultOutput.textContent = "—";
    errorText.textContent = "Veuillez saisir une valeur à convertir.";
    return;
  }

  const numericValue = Number(raw);
  if (!Number.isFinite(numericValue)) {
    resultOutput.textContent = "—";
    errorText.textContent = "Valeur invalide : entrez uniquement un nombre.";
    return;
  }

  const units = CONVERSIONS[categorySelect.value];
  const fromUnit = units[fromSelect.value];
  const toUnit = units[toSelect.value];

  const baseValue = fromUnit.toBase(numericValue);
  const convertedValue = toUnit.fromBase(baseValue);

  resultOutput.textContent = `${formatNumber(numericValue)} ${fromUnit.symbol} = ${formatNumber(convertedValue)} ${toUnit.symbol}`;
}

categorySelect.addEventListener("change", populateUnits);
valueInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

swapBtn.addEventListener("click", () => {
  const previousFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = previousFrom;
  convert();
});

populateUnits();