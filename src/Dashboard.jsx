import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import DynamicFilter from "./components/DynamicFilter";
import DataTable from "./components/DataTable";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  // Inline styles
  const containerStyle = {
    padding: "40px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  };

  const cardStyle = {
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    marginBottom: "30px",
  };

  const headingStyle = {
    fontWeight: "700",
    marginBottom: "30px",
    textAlign: "center",
    color: "#0d6efd",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>📊 Dynamic File Filter Dashboard</h2>

        {/* File Upload */}
        <div className="mb-4">
          <FileUpload setData={setData} setFilteredData={setFilteredData} />
        </div>

        {/* Filters + Data Table */}
        {data.length > 0 && (
          <>
            <div className="mb-4">
              <DynamicFilter data={data} setFilteredData={setFilteredData} />
            </div>

            <div>
              <DataTable data={filteredData} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
