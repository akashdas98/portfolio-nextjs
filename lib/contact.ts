export const serviceTypes = ["Build", "Integrate", "Fix/Support", "Other"] as const;

export type ServiceType = (typeof serviceTypes)[number];

export const budgetRanges = {
  INR: [
    "Under INR 50,000",
    "INR 50,000-INR 1,50,000",
    "INR 1,50,000-INR 5,00,000",
    "INR 5,00,000+",
  ],
  USD: [
    "Under USD 500",
    "USD 500–1,500",
    "USD 1,500–5,000",
    "USD 5,000+",
  ],
} as const;

export type BudgetCurrency = keyof typeof budgetRanges;
