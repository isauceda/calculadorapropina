import { useState } from 'react';

export default function App() {
  const [bill, setBill] = useState('');
  const [tipPercentage, setTipPercentage] = useState(15);
  const [customTip, setCustomTip] = useState('');

  // Porcentajes predefinidos
  const presets = [10, 15, 20];

  // Cálculo de propina y total
  const billAmount = parseFloat(bill) || 0;
  const currentTipPercent = customTip !== '' ? parseFloat(customTip) || 0 : tipPercentage;
  const tipAmount = (billAmount * currentTipPercent) / 100;
  const totalAmount = billAmount + tipAmount;

  // Limpiar campos
  const handleReset = () => {
    setBill('');
    setTipPercentage(15);
    setCustomTip('');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white shadow-xl rounded-2xl max-w-md w-full p-6 sm:p-8 border border-slate-200">
        
        {/* Encabezado */}
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-slate-800">
            Calculadora de Propinas
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Calcula la propina y el total en segundos 🍽️
          </p>
        </header>

        <main className="space-y-6">
          {/* Campo 1: Monto de la Cuenta */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Monto de la cuenta (Lps)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 font-medium">
                Lps
              </span>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={bill}
                onChange={(e) => setBill(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 font-semibold text-lg transition"
              />
            </div>
          </div>

          {/* Campo 2: Porcentaje de Propina */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Selecciona el % de propina
            </label>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {presets.map((percent) => (
                <button
                  key={percent}
                  type="button"
                  onClick={() => {
                    setTipPercentage(percent);
                    setCustomTip('');
                  }}
                  className={`py-2.5 rounded-xl font-bold transition-all ${
                    tipPercentage === percent && customTip === ''
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {percent}%
                </button>
              ))}
            </div>

            {/* Opción de propina personalizada */}
            <input
              type="number"
              min="0"
              placeholder="Otro % (opcional)"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 transition"
            />
          </div>

          {/* Tarjeta de Resultados */}
          <section className="bg-slate-900 text-white rounded-2xl p-5 space-y-4 shadow-inner">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-slate-300">Propina</p>
                <p className="text-xs text-slate-400">({currentTipPercent}%)</p>
              </div>
              <span className="text-2xl font-bold text-emerald-400">
                Lps {tipAmount.toFixed(2)}
              </span>
            </div>

            <div className="border-t border-slate-800 pt-3 flex justify-between items-center">
              <div>
                <p className="text-base font-semibold text-white">Total a Pagar</p>
                <p className="text-xs text-slate-400">Cuenta + Propina</p>
              </div>
              <span className="text-3xl font-extrabold text-white">
                Lps {totalAmount.toFixed(2)}
              </span>
            </div>
          </section>

          {/* Botón de Reiniciar */}
          <button
            type="button"
            onClick={handleReset}
            className="w-full py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition"
          >
            Nueva Cuenta
          </button>
        </main>
      </div>
    </div>
  );
}