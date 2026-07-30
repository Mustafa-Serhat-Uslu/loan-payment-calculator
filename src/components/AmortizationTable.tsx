import type { AmortizationRow } from "../types/mortgage";
import { formatCurrency } from "../utils/mortgage";

type AmortizationTableProps = {
  schedule: AmortizationRow[];
};

function AmortizationTable({ schedule }: AmortizationTableProps) {
  return (
    <section aria-labelledby="amortization-schedule-heading">
      <h2 id="amortization-schedule-heading" className="sr-only">
        Amortization Schedule
      </h2>
      <div
        className="amortization-table-wrapper"
        role="region"
        aria-labelledby="amortization-schedule-heading"
        tabIndex={0}
      >
        <table className="amortization-table">
          <caption className="sr-only">
            Monthly payment breakdown including payment, interest, principal, and remaining balance.
          </caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Payment</th>
              <th scope="col">Interest</th>
              <th scope="col">Principal</th>
              <th scope="col">Balance</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row) => (
              <tr key={row.month}>
                <th scope="row">{row.month}</th>
                <td>{formatCurrency(row.payment)}</td>
                <td>{formatCurrency(row.interest)}</td>
                <td>{formatCurrency(row.principal)}</td>
                <td>{formatCurrency(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AmortizationTable;