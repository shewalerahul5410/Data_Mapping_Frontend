import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DataTable.css";

const DataTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="container mt-4">
        <div className="card shadow-sm p-4 text-center empty-state">
          <h5 className="text-muted">No Data Found</h5>
          <p className="text-secondary">
            Please upload a file or apply a filter.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow table-card p-3">
        <h4 className="text-primary fw-bold mb-3 text-center">
          Filtered Results
        </h4>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle custom-table">
            <thead className="table-dark">
              <tr>
                {Object.keys(data[0]).map((key, index) => (
                  <th key={index}>{key}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {Object.values(row).map((value, colIndex) => (
                    <td key={colIndex}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
