import { formatCurrency } from "../utils/mortgage";

type PaymentResultsProps = {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
};

function PaymentResults({
  monthlyPayment,
  totalPayment,
  totalInterest,
}: PaymentResultsProps) {
  return (
    <section
      className="payment-results"
      aria-live="polite"
      aria-atomic="true"
      aria-labelledby="payment-results-heading"
    >
      <h2 id="payment-results-heading" className="sr-only">
        Payment Results
      </h2>
      <div className="payment-result payment-result-monthly">
        <p>Monthly Payment: {formatCurrency(monthlyPayment)}</p>
      </div>
      <div className="payment-result payment-result-total">
        <p>Total Payment: {formatCurrency(totalPayment)}</p>
      </div>
      <div className="payment-result payment-result-interest">
        <p>Total Interest: {formatCurrency(totalInterest)}</p>
      </div>
    </section>
  );
}

export default PaymentResults;