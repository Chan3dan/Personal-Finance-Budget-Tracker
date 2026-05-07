import React, { useEffect, useState } from "react";
import { FiCheckCircle, FiRotateCcw } from "react-icons/fi";
import { categories } from "../utils/constants";

const initialForm = {
  amount: "",
  category: "Food",
  type: "Expense",
  date: new Date().toISOString().slice(0, 10),
  description: ""
};

export default function TransactionForm({ editingTransaction, onSave, onCancelEdit, showToast }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingTransaction) {
      setForm(editingTransaction);
    }
  }, [editingTransaction]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function validateForm() {
    const nextErrors = {};

    if (!form.amount || Number(form.amount) <= 0) {
      nextErrors.amount = "Enter an amount greater than zero.";
    }
    if (!form.description.trim()) {
      nextErrors.description = "Description is required.";
    }
    if (!form.date) {
      nextErrors.date = "Choose a transaction date.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onSave({
        ...form,
        id: editingTransaction?.id || crypto.randomUUID(),
        amount: Number(form.amount),
        description: form.description.trim()
      });
      setForm(initialForm);
      setIsSubmitting(false);
    }, 250);
  }

  function clearForm() {
    setForm(initialForm);
    setErrors({});
    onCancelEdit();
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <span>Add Transaction</span>
        <h2>{editingTransaction ? "Update your entry" : "Record income or expense"}</h2>
      </div>

      <form onSubmit={handleSubmit} className="transaction-form">
        <label>
          Amount
          <input
            name="amount"
            type="number"
            min="1"
            value={form.amount}
            onChange={updateField}
            placeholder="e.g. 2500"
          />
          {errors.amount && <small>{errors.amount}</small>}
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={updateField}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          Type
          <select name="type" value={form.type} onChange={updateField}>
            <option>Income</option>
            <option>Expense</option>
          </select>
        </label>

        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={updateField} />
          {errors.date && <small>{errors.date}</small>}
        </label>

        <label className="wide-field">
          Description
          <input
            name="description"
            value={form.description}
            onChange={updateField}
            placeholder="Short note about this transaction"
          />
          {errors.description && <small>{errors.description}</small>}
        </label>

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            <FiCheckCircle />
            {isSubmitting ? "Saving..." : editingTransaction ? "Update" : "Add Transaction"}
          </button>
          <button className="ghost-button" type="button" onClick={clearForm}>
            <FiRotateCcw />
            Clear
          </button>
        </div>
      </form>
    </section>
  );
}
