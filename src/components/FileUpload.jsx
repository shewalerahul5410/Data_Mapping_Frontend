import React from "react";
import * as XLSX from "xlsx";

const FileUpload = ({ setData, setFilteredData }) => {
  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const workbook = XLSX.read(event.target.result, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json(sheet, {
        defval: "", // ✅ prevents undefined values
      });

      if (!jsonData || jsonData.length === 0) {
        alert("Uploaded file has no valid data!");
        setData([]);
        setFilteredData([]);
        return;
      }

      setData(jsonData);
      setFilteredData([]); // start empty
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div className="container mt-4 text-center">
      <input
        type="file"
        accept=".xlsx, .xls"
        className="form-control w-50 mx-auto"
        onChange={handleUpload}
      />
    </div>
  );
};

export default FileUpload;
