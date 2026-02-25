import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DynamicFilter.css";

const DynamicFilter = ({ data, setFilteredData }) => {
  // ✅ Hook must be at top
  const [selectedValues, setSelectedValues] = useState({});

  // ✅ Safe check after hook
  if (!data || data.length === 0) return null;

  const columns = Object.keys(data[0]);

  const handleChange = (column, value) => {
    setSelectedValues({
      ...selectedValues,
      [column]: value,
    });
  };

  const handleView = () => {
    const result = data.filter((row) =>
      Object.keys(selectedValues).every((col) => {
        if (!selectedValues[col]) return true;

        return String(row[col]).trim() === String(selectedValues[col]).trim();
      }),
    );

    setFilteredData(result);
  };

  const handleReset = () => {
    setSelectedValues({});
    setFilteredData([]); // ✅ Empty again
  };

  return (
    <div className="container mt-4">
      <div className="card shadow filter-card p-4">
        <h4 className="mb-4 text-primary fw-bold text-center">Filter Data</h4>

        <div className="row g-3">
          {columns.map((column, index) => {
            const uniqueValues = [...new Set(data.map((item) => item[column]))];

            return (
              <div key={index} className="col-md-3 col-sm-6">
                <label className="form-label fw-semibold">{column}</label>
                <select
                  className="form-select custom-select"
                  value={selectedValues[column] || ""}
                  onChange={(e) => handleChange(column, e.target.value)}
                >
                  <option value="">All</option>
                  {uniqueValues.map((value, i) => (
                    <option key={i} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <button
            className="btn btn-success px-4 me-3 action-btn"
            onClick={handleView}
          >
            View
          </button>

          <button
            className="btn btn-outline-secondary px-4 action-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default DynamicFilter;
