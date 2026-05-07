import React from "react";
import { FiSearch } from "react-icons/fi";
import { categories } from "../utils/constants";

export default function FilterBar({ filters, onChange }) {
  function updateFilter(event) {
    const { name, value } = event.target;
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="filter-bar">
      <label className="search-field">
        <FiSearch />
        <input
          name="search"
          value={filters.search}
          onChange={updateFilter}
          placeholder="Search description or category"
        />
      </label>
      <select name="category" value={filters.category} onChange={updateFilter}>
        <option>All Categories</option>
        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>
      <select name="type" value={filters.type} onChange={updateFilter}>
        <option>All Types</option>
        <option>Income</option>
        <option>Expense</option>
      </select>
      <select name="sort" value={filters.sort} onChange={updateFilter}>
        <option value="latest">Latest First</option>
        <option value="oldest">Oldest First</option>
      </select>
    </div>
  );
}
