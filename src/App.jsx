import React, { useEffect, useMemo, useState } from "react";
import { FiDownload, FiRefreshCcw, FiTrash } from "react-icons/fi";
import ConfirmDialog from "./components/ConfirmDialog";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { sampleTransactions } from "./utils/constants";
import {
  downloadCsv,
  getExpenseCategoryData,
  getMonthlyComparison,
  getTotals
} from "./utils/finance";

const defaultFilters = {
  search: "",
  category: "All Categories",
  type: "All Types",
  sort: "latest"
};

export default function App() {
  const [theme, setTheme] = useLocalStorage("finance-theme", "light");
  const [transactions, setTransactions] = useLocalStorage("finance-transactions", sampleTransactions);
  const [budget, setBudget] = useLocalStorage("finance-budget", 25000);
  const [filters, setFilters] = useState(defaultFilters);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function showToast(message, type = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  }

  function saveTransaction(transaction) {
    setTransactions((current) => {
      const exists = current.some((item) => item.id === transaction.id);
      if (exists) {
        return current.map((item) => (item.id === transaction.id ? transaction : item));
      }
      return [transaction, ...current];
    });
    setEditingTransaction(null);
    showToast(editingTransaction ? "Transaction updated." : "Transaction added.");
  }

  function deleteTransaction(id) {
    setConfirmDialog({
      title: "Delete transaction?",
      message: "This transaction will be removed from your local records.",
      confirmLabel: "Delete",
      action: () => {
        setTransactions((current) => current.filter((transaction) => transaction.id !== id));
        showToast("Transaction deleted.", "info");
      }
    });
  }

  function resetAllData() {
    setConfirmDialog({
      title: "Reset all data?",
      message: "All transactions and monthly budget values will be cleared from this browser.",
      confirmLabel: "Reset Data",
      action: () => {
        setTransactions([]);
        setBudget(0);
        setEditingTransaction(null);
        showToast("All data has been reset.", "info");
      }
    });
  }

  function confirmAction() {
    confirmDialog?.action();
    setConfirmDialog(null);
  }

  function importSampleData() {
    setTransactions(sampleTransactions);
    setBudget(25000);
    showToast("Sample data imported.");
  }

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((transaction) => {
        const searchText = `${transaction.description} ${transaction.category} ${transaction.type}`
          .toLowerCase()
          .trim();
        const matchesSearch = searchText.includes(filters.search.toLowerCase());
        const matchesCategory =
          filters.category === "All Categories" || transaction.category === filters.category;
        const matchesType = filters.type === "All Types" || transaction.type === filters.type;

        return matchesSearch && matchesCategory && matchesType;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return filters.sort === "latest" ? dateB - dateA : dateA - dateB;
      });
  }, [transactions, filters]);

  const totals = useMemo(() => getTotals(transactions), [transactions]);
  const categoryData = useMemo(() => getExpenseCategoryData(transactions), [transactions]);
  const monthlyData = useMemo(() => getMonthlyComparison(transactions), [transactions]);

  return (
    <div className="app-shell">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />

      <main>
        <Home
          totals={totals}
          transactions={filteredTransactions}
          filters={filters}
          setFilters={setFilters}
          editingTransaction={editingTransaction}
          onSaveTransaction={saveTransaction}
          onCancelEdit={() => setEditingTransaction(null)}
          onEditTransaction={setEditingTransaction}
          onDeleteTransaction={deleteTransaction}
          budget={budget}
          setBudget={setBudget}
          categoryData={categoryData}
          monthlyData={monthlyData}
          showToast={showToast}
        />

        <section className="smart-actions panel">
          <button className="ghost-button" onClick={() => downloadCsv(transactions)}>
            <FiDownload />
            Export CSV
          </button>
          <button className="ghost-button" onClick={importSampleData}>
            <FiRefreshCcw />
            Import Sample Data
          </button>
          <button className="danger-button" onClick={resetAllData}>
            <FiTrash />
            Reset All Data
          </button>
        </section>
      </main>

      <Footer />
      <Toast toast={toast} />
      <ConfirmDialog
        dialog={confirmDialog}
        onCancel={() => setConfirmDialog(null)}
        onConfirm={confirmAction}
      />
    </div>
  );
}
