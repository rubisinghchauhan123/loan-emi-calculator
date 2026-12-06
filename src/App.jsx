import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("8.5");
  const [loanTenure, setLoanTenure] = useState("5");

  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const calculateEMI = () => {
    const amount = Number(loanAmount);
    const rate = Number(interestRate);
    const years = Number(loanTenure);

    const newErrors = {};
    if (!loanAmount.trim() || !Number.isFinite(amount) || amount <= 0) {
      newErrors.loanAmount = "Please enter a valid loan amount.";
    }

    if (!interestRate.trim() || !Number.isFinite(rate) || rate < 0) {
      newErrors.interestRate =
        "Please enter a valid interest rate (0 or above).";
    }

    if (
      !loanTenure.trim() ||
      !Number.isFinite(years) ||
      years <= 0 ||
      !Number.isInteger(years)
    ) {
      newErrors.loanTenure = "Please enter a valid tenure in whole years.";
    }

    setErrors(newErrors);
    setResult(null);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const months = years * 12;
    const monthlyRate = rate / (12 * 100);

    let emi;

    if (monthlyRate === 0) {
      emi = amount / months;
    } else {
      const rateFactor = Math.pow(1 + monthlyRate, months);
      emi = (amount * monthlyRate * rateFactor) / (rateFactor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    setResult({ emi, totalInterest, totalPayment, principal: amount });
  };

  const handleReset = () => {
    setLoanAmount("");
    setInterestRate("");
    setLoanTenure("");
    setErrors({});
    setResult(null);
  };

  return (
    <div className="page-wrapper">
      <div className="calculator">
        <div className="calculator-header">
          <div className="logo">EMI</div>
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly loan payments in just a few seconds.</p>
        </div>

        <div className="calculator-body">
          <div className="input-group">
            <label htmlFor="loanAmount">Loan Amount (₹)</label>
            <input
              id="loanAmount"
              type="number"
              min="1"
              placeholder="Enter loan amount"
              value={loanAmount}
              onChange={(e) => {
                setLoanAmount(e.target.value);
                setErrors((prev) => ({ ...prev, loanAmount: "" }));
                setResult(null);
              }}
            />
            {errors.loanAmount && (
              <span className="error">{errors.loanAmount}</span>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="interestRate">Annual Interest Rate (%)</label>
            <input
              id="interestRate"
              type="number"
              min="0"
              step="0.01"
              placeholder="Enter interest rate"
              value={interestRate}
              onChange={(e) => {
                setInterestRate(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  interestRate: "",
                }));
                setResult(null);
              }}
            />
            {errors.interestRate && (
              <span className="error">{errors.interestRate}</span>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="loanTenure">Loan Tenure (Years)</label>
            <input
              id="loanTenure"
              type="number"
              min="1"
              step="1"
              placeholder="Enter tenure in years"
              value={loanTenure}
              onChange={(e) => {
                setLoanTenure(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  loanTenure: "",
                }));
                setResult(null);
              }}
            />
            {errors.loanTenure && (
              <span className="error">{errors.loanTenure}</span>
            )}
          </div>

          <div className="button-group">
            <button className="calculate-btn" onClick={calculateEMI}>
              Calculate EMI
            </button>

            <button className="reset-btn" onClick={handleReset}>
              Reset
            </button>
          </div>

          {result && (
            <div className="result-section">
              <div className="emi-highlight">
                <p>Your Monthly EMI</p>
                <h2>{formatCurrency(result.emi)}</h2>
              </div>

              <div className="result-details">
                <div className="result-row">
                  <span>Loan Amount</span>
                  <strong>{formatCurrency(result.principal)}</strong>
                </div>

                <div className="result-row">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(result.totalInterest)}</strong>
                </div>

                <div className="result-row total-row">
                  <span>Total Payment</span>
                  <strong>{formatCurrency(result.totalPayment)}</strong>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="calculator-footer">
          <p>
            * This calculator provides an estimated EMI. Actual loan terms may
            vary.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
