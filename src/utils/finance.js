export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
}

export function getTotals(transactions) {
  return transactions.reduce(
    (totals, transaction) => {
      if (transaction.type === "Income") {
        totals.income += Number(transaction.amount);
      } else {
        totals.expense += Number(transaction.amount);
      }

      totals.balance = totals.income - totals.expense;
      return totals;
    },
    { income: 0, expense: 0, balance: 0 }
  );
}

export function getExpenseCategoryData(transactions) {
  const expenses = transactions.filter((transaction) => transaction.type === "Expense");
  const totalExpense = expenses.reduce((sum, transaction) => sum + Number(transaction.amount), 0);
  const grouped = expenses.reduce((items, transaction) => {
    items[transaction.category] = (items[transaction.category] || 0) + Number(transaction.amount);
    return items;
  }, {});

  return Object.entries(grouped)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpense ? Math.round((amount / totalExpense) * 100) : 0
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getMonthlyComparison(transactions) {
  const months = {};

  transactions.forEach((transaction) => {
    const month = new Date(transaction.date).toLocaleString("en", { month: "short" });
    if (!months[month]) {
      months[month] = { month, income: 0, expense: 0 };
    }

    if (transaction.type === "Income") {
      months[month].income += Number(transaction.amount);
    } else {
      months[month].expense += Number(transaction.amount);
    }
  });

  return Object.values(months);
}

export function downloadCsv(transactions) {
  const headers = ["Date", "Category", "Type", "Amount", "Description"];
  const rows = transactions.map((transaction) => [
    transaction.date,
    transaction.category,
    transaction.type,
    transaction.amount,
    `"${transaction.description.replaceAll('"', '""')}"`
  ]);
  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "finance-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
}
