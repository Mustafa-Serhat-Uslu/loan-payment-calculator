import type { AmortizationRow } from "../types/mortgage";

export const calculateMonthlyPayment = (
  principal: number,
  annualInterestRate: number,
  loanTermYears: number,
): number => {
  const monthlyInterestRate = annualInterestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  if (monthlyInterestRate === 0) {
    return principal / numberOfPayments;
  }

  return (
    (principal * monthlyInterestRate) /
    (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments))
  );
};

export const calculateTotalPayment = (
  monthlyPayment: number,
  loanTermYears: number,
): number => {
  const numberOfPayments = loanTermYears * 12;
  return monthlyPayment * numberOfPayments;
};

export const calculateTotalInterest = (
  totalPayment: number,
  principal: number,
): number => {
  return totalPayment - principal;
};

export const getAmortizationScheduleByMonth = (
  principal: number,
  annualInterestRate: number,
  loanTermYears: number,
): AmortizationRow[] => {
  const monthlyPayment = calculateMonthlyPayment(
    principal,
    annualInterestRate,
    loanTermYears,
  );
  const monthlyInterestRate = annualInterestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  let balance = principal;
  const schedule: AmortizationRow[] = [];

  for (let month = 1; month <= numberOfPayments; month++) {
    const interest = balance * monthlyInterestRate;
    const principalPayment = monthlyPayment - interest;
    balance -= principalPayment;

    schedule.push({
      month,
      payment: roundToTwoDecimals(monthlyPayment),
      interest: roundToTwoDecimals(interest),
      principal: roundToTwoDecimals(principalPayment),
      balance: roundToTwoDecimals(Math.max(balance, 0)),
    });
  }

  return schedule;
};

const CURRENCY_FORMATTER = new Intl.NumberFormat("et-EE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatCurrency = (value: number): string => {
  return CURRENCY_FORMATTER.format(value);
};

const roundToTwoDecimals = (value: number): number => {
  return Math.round(value * 100) / 100;
};