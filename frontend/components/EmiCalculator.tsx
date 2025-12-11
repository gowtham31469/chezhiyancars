import React, { useState, useEffect, useRef } from 'react';

interface EmiCalculatorProps {
  carPrice: number;
}

const EmiCalculator: React.FC<EmiCalculatorProps> = ({ carPrice }) => {
  const [downPayment, setDownPayment] = useState(Math.round(carPrice * 0.2));
  const interestRate = 8.5; // Fixed interest rate
  const [tenure, setTenure] = useState(5); // in years
  const [emi, setEmi] = useState(0);
  const [principal, setPrincipal] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [animatedPrincipal, setAnimatedPrincipal] = useState(0);
  const [animatedInterest, setAnimatedInterest] = useState(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    const calculateEmi = () => {
      if (carPrice <= 0 || downPayment >= carPrice) {
        setEmi(0);
        setPrincipal(0);
        setTotalInterest(0);
        setTotalAmount(0);
        return;
      }

      const loanAmount = carPrice - downPayment;
      setPrincipal(loanAmount);
      const monthlyInterestRate = interestRate / 12 / 100;
      const numberOfMonths = tenure * 12;

      if (monthlyInterestRate <= 0 || numberOfMonths <= 0) {
        const simpleEmi = loanAmount / (numberOfMonths > 0 ? numberOfMonths : 1);
        setEmi(Math.round(simpleEmi));
        setTotalInterest(0);
        setTotalAmount(loanAmount);
        return;
      }

      const emiValue =
        (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
        (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);
      
      const calculatedEmi = Math.round(emiValue);
      setEmi(calculatedEmi);
      
      const totalPayable = calculatedEmi * numberOfMonths;
      const interestPayable = totalPayable - loanAmount;
      setTotalInterest(Math.round(interestPayable));
      setTotalAmount(Math.round(totalPayable));
    };

    calculateEmi();
  }, [carPrice, downPayment, interestRate, tenure]);

  // Animate the values
  useEffect(() => {
    // Reset animation values when principal or interest changes
    setAnimatedPrincipal(0);
    setAnimatedInterest(0);

    const duration = 1000; // 1 second animation
    const startTime = Date.now();
    const startPrincipal = 0;
    const startInterest = 0;
    const targetPrincipal = principal;
    const targetInterest = totalInterest;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      setAnimatedPrincipal(startPrincipal + (targetPrincipal - startPrincipal) * easeOutCubic);
      setAnimatedInterest(startInterest + (targetInterest - startInterest) * easeOutCubic);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setAnimatedPrincipal(targetPrincipal);
        setAnimatedInterest(targetInterest);
      }
    };

    if (targetPrincipal > 0 || targetInterest > 0) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [principal, totalInterest]);

  const handleDownPaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value, 10);
     if (Number.isNaN(value)) {
        setDownPayment(0);
        return;
    }
    // Clamp the value between 0 and carPrice
    setDownPayment(Math.max(0, Math.min(value, Math.round(carPrice * 0.9))));
  };
  

  return (
    <div className="pt-2">
      <h4 className="text-lg font-semibold text-primary mb-6">EMI Calculator</h4>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Panel - EMI Summary */}
          <div>
            {/* EMI Price Section */}
            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">EMI starting from</div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-primary">₹{emi.toLocaleString('en-IN')}</span>
                <span className="text-2xl font-bold text-primary">per month</span>
              </div>
            </div>

            {/* Breakdown Section */}
            <div className="space-y-5">
              {/* Principal Loan Amount */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#86efac] rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-sm text-gray-600">Principal Loan Amount</span>
                </div>
                <span className="text-sm text-gray-600">₹{Math.round(animatedPrincipal).toLocaleString('en-IN')}</span>
              </div>

              {/* Total Interest Payable */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#22c55e] rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-sm text-gray-600">Total Interest Payable</span>
                </div>
                <span className="text-sm text-gray-600">₹{Math.round(animatedInterest).toLocaleString('en-IN')}</span>
              </div>

              {/* Separator */}
              <div className="border-t border-gray-300 my-5"></div>

              {/* Total Amount Payable */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-primary mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-sm font-semibold text-primary">Total Amount Payable</span>
                </div>
                <span className="text-xl font-bold text-primary">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Right Panel - Calculator Controls */}
          <div className="space-y-7">
            <div>
              <label htmlFor="loanAmount" className="block text-sm font-medium text-gray-700 mb-3">Loan Amount</label>
              <div className="flex items-center gap-4 mb-2">
                <input
                  type="range"
                  id="loanAmountSlider"
                  min={Math.round(carPrice * 0.1)}
                  max={Math.round(carPrice * 0.9)}
                  step={1000}
                  value={carPrice - downPayment}
                  onChange={(e) => setDownPayment(carPrice - Number.parseInt(e.target.value, 10))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="relative flex-shrink-0">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 text-sm pointer-events-none">₹</span>
                  <input
                    type="text"
                    readOnly
                    value={(carPrice - downPayment).toLocaleString('en-IN')}
                    className="w-36 pl-7 pr-3 py-2 bg-white border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>₹{(carPrice * 0.1).toLocaleString('en-IN')}</span>
                <span>₹{Math.round(carPrice * 0.9).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div>
              <label htmlFor="downPayment" className="block text-sm font-medium text-gray-700 mb-3">Down Payment*</label>
              <div className="flex items-center gap-4 mb-2">
                <input
                  type="range"
                  id="downPaymentSlider"
                  min="0"
                  max={Math.round(carPrice * 0.9)}
                  step={1000}
                  value={downPayment}
                  onChange={handleDownPaymentChange}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="relative flex-shrink-0">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 text-sm pointer-events-none">₹</span>
                  <input
                    type="number"
                    id="downPayment"
                    value={downPayment}
                    onChange={handleDownPaymentChange}
                    className="w-36 pl-7 pr-3 py-2 bg-white border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>₹0</span>
                <span>₹{Math.round(carPrice * 0.9).toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <div>
              <label htmlFor="tenure" className="block text-sm font-medium text-gray-700 mb-3">Duration of Loan</label>
              <div className="flex items-center gap-4 mb-2">
                <input
                  type="range"
                  id="tenureSlider"
                  min="12"
                  max="84"
                  step="6"
                  value={tenure * 12}
                  onChange={(e) => setTenure(Number.parseInt(e.target.value, 10) / 12)}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="relative flex-shrink-0">
                  <input
                    type="text"
                    readOnly
                    value={`${tenure * 12} Months`}
                    className="w-36 pl-3 pr-3 py-2 bg-white border border-gray-300 rounded-md text-sm text-gray-700 text-center focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>12 Months</span>
                <span>84 Months</span>
              </div>
            </div>

            <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 shadow-md">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              CHECK ELIGIBILITY
            </button>

            <div className="text-xs text-gray-500 space-y-1">
              <p>*Processing fee and other loan charges are not included.</p>
              <p>Disclaimer: Applicable rate of interest can vary subject to credit profile. Loan approval is at the sole discretion of the finance partner.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmiCalculator;