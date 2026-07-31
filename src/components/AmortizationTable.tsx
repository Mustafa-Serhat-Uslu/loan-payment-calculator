import { useMemo, useState } from "react";
import type { AmortizationRow } from "../types/mortgage";
import { formatCurrency } from "../utils/mortgage";

type AmortizationTableProps = {
  schedule: AmortizationRow[];
};

const pageDataAmount = 12; // Number of rows to display per page

function AmortizationTable({ schedule }: AmortizationTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(schedule.length / pageDataAmount);
  const paginatedSchedule = useMemo(
    () =>
      schedule.slice(
        (currentPage - 1) * pageDataAmount,
        currentPage * pageDataAmount,
      ),
    [schedule, currentPage],
  );

  let selectedRow : HTMLTableRowElement | null = null;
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
        <table
          className="amortization-table"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.tagName === "TD" || target.tagName === "TH") {
              const row = target.parentElement;
              if (row) {
                if (selectedRow) {
                  selectedRow.style.backgroundColor = ""; // Reset previous selection
                }
                row.style.backgroundColor = "yellow"; // Highlight the month cell
                selectedRow = row;
              }
            }
          }}
        >
          <caption className="sr-only">
            Monthly payment breakdown including payment, interest, principal,
            and remaining balance.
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
            {paginatedSchedule.map((row) => (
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

        <div className="pagination-controls">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            aria-label="Previous Page"
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            aria-label="Next Page"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

export default AmortizationTable;
