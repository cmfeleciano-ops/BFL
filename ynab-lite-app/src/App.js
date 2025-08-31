import React, { useState, useEffect } from "react";

export default function App() {
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("budget-data");
    return saved ? JSON.parse(saved) : [];
  });
  const [darkMode, setDarkMode] = useState(false);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("budget-data", JSON.stringify(budget));
  }, [budget]);

  const addCategory = () => {
    if (!category || !amount) return;
    setBudget([...budget, { category, amount: parseFloat(amount) }]);
    setCategory("");
    setAmount("");
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? "bg-gray-900 text-white min-h-screen" : "bg-gray-100 text-black min-h-screen"}>
      <div className="max-w-2xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">YNAB Lite (€)</h1>
          <button onClick={toggleDarkMode} className="px-4 py-2 rounded bg-blue-500 text-white">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
        <div className="mb-4 flex gap-2">
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded flex-1"
          />
          <input
            type="number"
            placeholder="Amount (€)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded w-32"
          />
          <button onClick={addCategory} className="px-4 py-2 bg-green-500 text-white rounded">Add</button>
        </div>
        <div className="bg-white rounded shadow p-4">
          {budget.length === 0 && <p className="text-gray-500">No categories yet.</p>}
          {budget.map((item, index) => (
            <div key={index} className="flex justify-between py-2 border-b">
              <span>{item.category}</span>
              <span>€ {item.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}