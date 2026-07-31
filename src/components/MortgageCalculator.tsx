import { useMemo, useState } from "react";
import AmortizationTable from "./AmortizationTable";
import InputSlider from "./InputSlider";
import PaymentResults from "./PaymentResults";
import {
  calculateMonthlyPayment,
  calculateTotalInterest,
  calculateTotalPayment,
  getAmortizationScheduleByMonth,
} from "../utils/mortgage";

type SliderConfig = {
  label: string;
  min: number;
  max: number;
  step: number;
  formatValue: (value: number) => string;
};

const INPUT_SLIDER_CONFIG: Record<"principal" | "interestRate" | "loanTerm", SliderConfig> = {
  principal: {
    label: "Principal Amount",
    min: 50000,
    max: 1000000,
    step: 10000,
    formatValue: (value) => `$${value.toLocaleString()}`,
  },
  interestRate: {
    label: "Interest Rate",
    min: 2,
    max: 12,
    step: 0.1,
    formatValue: (value) => `${value.toFixed(2)}%`,
  },
  loanTerm: {
    label: "Loan Term",
    min: 5,
    max: 50,
    step: 1,
    formatValue: (value) => `${value} years`,
  },
};

function MortgageCalculator() {
  const [principal, setPrincipal] = useState(300000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const sliderInputs = [
    { key: "principal", value: principal, onChange: setPrincipal },
    { key: "interestRate", value: interestRate, onChange: setInterestRate },
    { key: "loanTerm", value: loanTerm, onChange: setLoanTerm },
  ] as const;

  const monthlyPayment = calculateMonthlyPayment(
    principal,
    interestRate,
    loanTerm,
  );
  const totalPayment = calculateTotalPayment(monthlyPayment, loanTerm);
  const totalInterest = calculateTotalInterest(totalPayment, principal);

  const amortizationSchedule = useMemo(
    () => getAmortizationScheduleByMonth(principal, interestRate, loanTerm),
    [principal, interestRate, loanTerm],
  );

  return (
    <main className="calculator" aria-labelledby="mortgage-calculator-heading">
      <h1 id="mortgage-calculator-heading" className="sr-only">
        Mortgage Calculator
      </h1>
      <div className="calculator-top-row">
        <section className="input-sliders-wrapper" aria-labelledby="loan-inputs-heading">
          <h2 id="loan-inputs-heading" className="sr-only">
            Loan Inputs
          </h2>
          {sliderInputs.map(({ key, value, onChange }) => {
            const config = INPUT_SLIDER_CONFIG[key];

            return (
              <InputSlider
                key={key}
                label={config.label}
                value={value}
                min={config.min}
                max={config.max}
                step={config.step}
                formatValue={config.formatValue}
                onChange={onChange}
              />
            );
          })}
        </section>

        <PaymentResults
          monthlyPayment={monthlyPayment}
          totalPayment={totalPayment}
          totalInterest={totalInterest}
        />
      </div>

      <AmortizationTable schedule={amortizationSchedule} />
    </main>
  );
}

export default MortgageCalculator;