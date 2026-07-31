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

const PRINCIPAL_MIN = 50000;
const PRINCIPAL_MAX = 1000000;
const PRINCIPAL_STEP = 10000;

const INTEREST_RATE_MIN = 2;
const INTEREST_RATE_MAX = 12;
const INTEREST_RATE_STEP = 0.1;

const LOAN_TERM_MIN = 5;
const LOAN_TERM_MAX = 50;
const LOAN_TERM_STEP = 1;

function MortgageCalculator() {
  const [principal, setPrincipal] = useState(300000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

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

      {/* then paginate the list and add eventDelegation to the list then remove the slider */}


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
          <InputSlider
            label="Principal Amount"
            value={principal}
            min={PRINCIPAL_MIN}
            max={PRINCIPAL_MAX}
            step={PRINCIPAL_STEP}
            formatValue={(v) => `$${v.toLocaleString()}`}
            onChange={setPrincipal}
          />
          <InputSlider
            label="Interest Rate"
            value={interestRate}
            min={INTEREST_RATE_MIN}
            max={INTEREST_RATE_MAX}
            step={INTEREST_RATE_STEP}
            formatValue={(v) => `${v.toFixed(2)}%`}
            onChange={setInterestRate}
          />
          <InputSlider
            label="Loan Term"
            value={loanTerm}
            min={LOAN_TERM_MIN}
            max={LOAN_TERM_MAX}
            step={LOAN_TERM_STEP}
            formatValue={(v) => `${v} years`}
            onChange={setLoanTerm}
          />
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