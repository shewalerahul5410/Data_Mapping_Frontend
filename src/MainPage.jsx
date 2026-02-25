import React, { useState, useCallback, useMemo } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  TextField,
  Button,
  Paper,
  Badge,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import {
  CloudUpload,
  TableChart,
  Dashboard,
  Description,
  Menu,
  ArrowBack,
  Search,
  ArrowForward,
  FilterList,
  Clear,
} from "@mui/icons-material";
import * as XLSX from "xlsx";

export default function MainPage() {
  const [selectedItem, setSelectedItem] = useState("Upload");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [excelData, setExcelData] = useState({
    columns: [],
    uniqueValues: {},
    selectedValues: {},
    allRows: [],
  });
  const [loading, setLoading] = useState(false);
  const [showPreviewSection, setShowPreviewSection] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [currentPage, setCurrentPage] = useState("upload");

  const drawerWidth = 260;

  const menuItems = [
    { text: "Upload", icon: CloudUpload, selected: selectedItem === "Upload" },
    {
      text: "Mappings",
      icon: TableChart,
      selected: selectedItem === "Mappings",
    },
    {
      text: "Dashboard",
      icon: Dashboard,
      selected: selectedItem === "Dashboard",
    },
    { text: "Admin", icon: Description, selected: selectedItem === "Admin" },
  ];

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleListItemClick = (text) => {
    setSelectedItem(text);
    setMobileOpen(false);
  };

  const parseExcelFile = useCallback((file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];

          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            header: 1,
            range: 1000,
          });

          if (!jsonData || jsonData.length === 0) {
            resolve({ columns: [], uniqueValues: {}, allRows: [] });
            return;
          }

          const columns = jsonData[0];
          const dataRows = jsonData.slice(1);

          const uniqueValues = {};
          columns.forEach((column, colIndex) => {
            const values = new Set();
            let count = 0;
            for (const row of dataRows) {
              const value = row[colIndex];
              if (
                value !== undefined &&
                value !== null &&
                value !== "" &&
                count < 50
              ) {
                values.add(String(value));
                count++;
              }
              if (count >= 50) break;
            }
            uniqueValues[column] = Array.from(values);
          });

          resolve({ columns, uniqueValues, allRows: dataRows });
        } catch (err) {
          resolve({ columns: [], uniqueValues: {}, allRows: [] });
        }
      };
      reader.readAsArrayBuffer(file);
    });
  }, []);

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setSelectedFile(file.name);
      setLoading(true);

      try {
        const data = await parseExcelFile(file);
        setExcelData({
          ...data,
          selectedValues: {},
        });
        setShowPreviewSection(true);
        setShowTable(false);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleColumnChange = (column, value) => {
    setExcelData((prev) => {
      const currentSelections = prev.selectedValues[column] || [];
      let newSelections;

      if (currentSelections.includes(value)) {
        newSelections = currentSelections.filter((item) => item !== value);
      } else {
        newSelections = [...currentSelections, value];
      }

      return {
        ...prev,
        selectedValues: {
          ...prev.selectedValues,
          [column]: newSelections,
        },
      };
    });
  };

  const clearAllFilters = () => {
    setExcelData((prev) => ({
      ...prev,
      selectedValues: {},
    }));
  };

  const filterRowsBySelections = useMemo(() => {
    const hasSelections = Object.values(excelData.selectedValues).some(
      (selections) => selections && selections.length > 0,
    );

    if (!hasSelections || !showTable) {
      return excelData.allRows.slice(0, 20);
    }

    return excelData.allRows.filter((row) => {
      return excelData.columns.every((column, colIndex) => {
        const selectedValues = excelData.selectedValues[column] || [];
        if (selectedValues.length === 0) {
          return true;
        }

        const rowValue = row[colIndex];
        const rowValueStr = String(rowValue || "").trim();
        return selectedValues.some(
          (selectedValue) => rowValueStr === String(selectedValue).trim(),
        );
      });
    });
  }, [
    excelData.selectedValues,
    excelData.allRows,
    excelData.columns,
    showTable,
  ]);

  const handleApplyFilters = () => {
    setShowTable(true);
  };

  const handleNextPage = () => {
    setCurrentPage("mappings");
    setSelectedItem("Mappings");
  };

  const dropdownOptions = useMemo(() => {
    return excelData.columns.map((column) => ({
      column,
      options: excelData.uniqueValues[column] || [],
    }));
  }, [excelData.columns, excelData.uniqueValues]);

  const renderUploadArea = () => (
    <Paper
      elevation={0}
      sx={{
        height: 300,
        border: "2px dashed #d0d5dd",
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "all 0.3s ease",
        bgcolor: "#f8f9fa",
        "&:hover": {
          borderColor: "#667eea",
          bgcolor: "#f0f2ff",
          transform: "scale(1.02)",
        },
      }}
    >
      <CloudUpload sx={{ fontSize: 48, color: "#98a2b3", mb: 2 }} />
      <Typography variant="h6" sx={{ color: "#475467", mb: 1 }}>
        Drag & drop files here
      </Typography>
      <Typography variant="body2" sx={{ color: "#667085", mb: 2 }}>
        Take file from this type CSV, Excel
      </Typography>
      <input
        type="file"
        multiple
        accept=".csv,.xlsx,.xls"
        style={{ display: "none" }}
        id="file-upload"
        onChange={handleFileUpload}
      />
      <Button
        variant="outlined"
        component="label"
        htmlFor="file-upload"
        sx={{
          borderColor: "#667eea",
          color: "#667eea",
          textTransform: "none",
          borderRadius: 2,
          px: 3,
          py: 0.75,
          "&:hover": {
            borderColor: "#5a67d8",
            bgcolor: "#5a67d8",
            color: "white",
          },
        }}
      >
        Choose files
      </Button>
      {selectedFile && (
        <Typography
          variant="body2"
          sx={{ mt: 2, color: "#667eea", fontWeight: 500 }}
        >
          Selected: {selectedFile}
        </Typography>
      )}
      {loading && <CircularProgress size={20} sx={{ mt: 1 }} />}
    </Paper>
  );

  // ✅ FIXED JSX: Column titles + Selected chips
  const ExcelPreviewSection = () => {
    const selectedValuesCount = Object.values(excelData.selectedValues).reduce(
      (acc, selections) => acc + (selections ? selections.length : 0),
      0,
    );

    return (
      <Paper elevation={2} sx={{ p: 4, mt: 4, borderRadius: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography variant="h5" sx={{ color: "#1d54ba", fontWeight: 700 }}>
            Dynamic File Filter Dashboard
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setShowPreviewSection(false);
              setSelectedFile(null);
              setExcelData({
                columns: [],
                uniqueValues: {},
                selectedValues: {},
                allRows: [],
              });
            }}
            size="small"
          >
            Change File
          </Button>
        </Box>

        {/* Column Titles */}
        <Box sx={{ mb: 3, display: "flex", gap: 2, overflowX: "auto", pb: 1 }}>
          {excelData.columns.map((column, index) => (
            <Box
              key={index}
              sx={{ minWidth: 200, flexShrink: 0, textAlign: "center" }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 700,
                  color: "#1d54ba",
                  fontSize: "0.9rem",
                  mb: 0.5,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {String(column)}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Dropdowns */}
        <Box
          sx={{
            mb: 4,
            p: 3,
            bgcolor: "#f8fafc",
            borderRadius: 2,
            border: "1px solid #e2e8f0",
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{ mb: 3, fontWeight: 600, color: "#1e293b" }}
          >
            Choose File Filters
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "nowrap",
              gap: 2,
              overflowX: "auto",
              pb: 2,
            }}
          >
            {dropdownOptions.map(({ column, options }, index) => {
              const selectedValues = excelData.selectedValues[column] || [];
              return (
                <FormControl
                  key={index}
                  sx={{ minWidth: 200, flexShrink: 0 }}
                  size="small"
                >
                  <Select
                    multiple
                    value={selectedValues}
                    displayEmpty
                    renderValue={(selected) => {
                      if (!selected || selected.length === 0) {
                        return (
                          <Typography
                            variant="body2"
                            sx={{ color: "#9ca3af", fontStyle: "italic" }}
                          >
                            All
                          </Typography>
                        );
                      }
                      return (
                        <Box
                          sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}
                        >
                          {selected.map((value) => (
                            <Chip
                              key={value}
                              label={String(value)}
                              size="small"
                              sx={{
                                fontSize: "0.7rem",
                                height: 22,
                                bgcolor: "#10b981",
                                color: "white",
                              }}
                              onDelete={() => handleColumnChange(column, value)}
                            />
                          ))}
                        </Box>
                      );
                    }}
                    onChange={(e) => {
                      const newValue = e.target.value;
                      if (Array.isArray(newValue) && newValue.length > 0) {
                        const lastValue = newValue[newValue.length - 1];
                        handleColumnChange(column, String(lastValue));
                      }
                    }}
                    sx={{
                      minWidth: 200,
                      height: 40,
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor:
                          selectedValues.length > 0 ? "#10b981" : "#d1d5db",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor:
                          selectedValues.length > 0 ? "#059669" : "#9ca3af",
                      },
                    }}
                    MenuProps={{
                      disableScrollLock: true,
                      PaperProps: { sx: { maxHeight: 200 } },
                    }}
                  >
                    <MenuItem value="" disabled>
                      <em>All</em>
                    </MenuItem>
                    {options.slice(0, 25).map((value, idx) => (
                      <MenuItem key={idx} value={value}>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Box
                            sx={{
                              width: 16,
                              height: 16,
                              borderRadius: "3px",
                              bgcolor: selectedValues.includes(value)
                                ? "#10b981"
                                : "transparent",
                              border: "2px solid #d1d5db",
                            }}
                          />
                          {String(value)}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                  <Box sx={{ mt: 0.5 }}>
                    <Typography variant="caption" sx={{ color: "#64748b" }}>
                      {selectedValues.length} selected
                    </Typography>
                  </Box>
                </FormControl>
              );
            })}
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
          {selectedValuesCount > 0 && (
            <Button
              variant="outlined"
              startIcon={<Clear />}
              onClick={clearAllFilters}
              size="medium"
              sx={{ borderRadius: 2 }}
            >
              Clear All
            </Button>
          )}
          {selectedValuesCount > 0 ? (
            <Button
              variant="contained"
              startIcon={<FilterList />}
              onClick={handleApplyFilters}
              size="medium"
              sx={{
                bgcolor: "#10b981",
                "&:hover": { bgcolor: "#059669" },
                px: 4,
                borderRadius: 2,
                fontWeight: 600,
              }}
            >
              Apply Filters ({selectedValuesCount})
            </Button>
          ) : (
            <Button
              variant="contained"
              disabled
              startIcon={<FilterList />}
              size="medium"
              sx={{
                bgcolor: "#9ca3af",
                px: 4,
                borderRadius: 2,
                fontWeight: 600,
              }}
            >
              Apply Filters (0)
            </Button>
          )}
        </Box>
      </Paper>
    );
  };

  const DataTable = () => {
    const selectedValuesCount = Object.values(excelData.selectedValues).reduce(
      (acc, selections) => acc + (selections ? selections.length : 0),
      0,
    );

    return (
      <Paper elevation={3} sx={{ mt: 4, borderRadius: 3 }}>
        <Box sx={{ p: 4, pb: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Box>
              <Typography
                variant="h6"
                sx={{ color: "#1d54ba", fontWeight: 600 }}
              >
                Filter Results
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#64748b", fontWeight: 500 }}
              >
                {filterRowsBySelections.length} rows • {selectedValuesCount}{" "}
                filters applied
              </Typography>
            </Box>
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => setShowTable(false)}
              sx={{ borderRadius: 2 }}
            >
              Edit Filters
            </Button>
          </Box>

          {filterRowsBySelections.length === 0 ? (
            <Paper
              sx={{
                p: 6,
                textAlign: "center",
                bgcolor: "#fef2f2",
                borderRadius: 2,
              }}
            >
              <Typography variant="h6" sx={{ color: "#dc2626", mb: 1 }}>
                No Data Found
              </Typography>
              <Typography variant="body1" sx={{ color: "#991b1b" }}>
                No rows match your selected filters
              </Typography>
            </Paper>
          ) : (
            <TableContainer
              sx={{
                maxHeight: 600,
                borderRadius: 2,
                border: "1px solid #e5e7eb",
              }}
            >
              <Table stickyHeader>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#1d54ba" }}>
                    {excelData.columns.map((column, index) => (
                      <TableCell
                        key={index}
                        sx={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          minWidth: 140,
                          py: 2,
                          backgroundColor: "#1d54ba !important",
                          border: "none",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {String(column)}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterRowsBySelections.map((row, rowIndex) => (
                    <TableRow
                      key={rowIndex}
                      hover
                      sx={{
                        "&:hover": { bgcolor: "#f8fafc !important" },
                        borderBottom: "1px solid #e5e7eb",
                      }}
                    >
                      {excelData.columns.map((column, colIndex) => {
                        const cellValue = row[colIndex];
                        const selectedValues =
                          excelData.selectedValues[column] || [];
                        const isFiltered =
                          selectedValues.length > 0 &&
                          selectedValues.includes(
                            String(cellValue || "").trim(),
                          );

                        return (
                          <TableCell
                            key={colIndex}
                            sx={{
                              fontSize: "0.875rem",
                              bgcolor: isFiltered
                                ? "#d1fae5 !important"
                                : "transparent",
                              fontWeight: isFiltered ? 600 : "inherit",
                              py: 2.5,
                              border: "1px solid #f3f4f6",
                            }}
                          >
                            {cellValue !== undefined && cellValue !== null
                              ? String(cellValue).trim()
                              : "-"}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Paper>
    );
  };

  // Rest of layout remains same...
  return (
    <Box sx={{ display: "flex" }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: "white",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <Menu />
          </IconButton>
          <IconButton sx={{ mr: 1, color: "#667eea" }}>
            <ArrowBack />
          </IconButton>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, color: "#1d293f", fontWeight: 600 }}
          >
            Data Management Systems
          </Typography>
          <TextField
            variant="outlined"
            placeholder="Search..."
            size="small"
            sx={{
              mr: 2,
              width: 300,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                bgcolor: "#f8f9fa",
              },
            }}
            InputProps={{
              startAdornment: <Search sx={{ color: "#667085", mr: 1 }} />,
            }}
          />
          <IconButton sx={{ color: "#667085" }}>
            <Badge badgeContent={4} color="primary">
              <Menu />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          <List>
            {menuItems.map(({ text, icon: Icon, selected }) => (
              <ListItem key={text} disablePadding>
                <ListItemButton
                  selected={selected}
                  onClick={() => handleListItemClick(text)}
                  sx={{
                    borderRadius: 1,
                    mx: 1,
                    my: 0.5,
                    ...(selected && {
                      bgcolor: "#667eea",
                      color: "white",
                      "&:hover": { bgcolor: "#5a67d8" },
                    }),
                  }}
                >
                  <ListItemIcon
                    sx={{ minWidth: 40, color: selected ? "white" : "#667085" }}
                  >
                    <Icon />
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              border: "none",
              bgcolor: "#f8f9fa",
            },
          }}
          open
        >
          <Toolbar
            sx={{ bgcolor: "#667eea", minHeight: 80, justifyContent: "center" }}
          >
            <Typography variant="h6" sx={{ color: "white", fontWeight: 700 }}>
              Data
            </Typography>
            <Typography variant="h6" sx={{ color: "white", fontWeight: 300 }}>
              Management
            </Typography>
          </Toolbar>
          <List sx={{ mt: 2 }}>
            {menuItems.map(({ text, icon: Icon, selected }) => (
              <ListItem key={text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  selected={selected}
                  onClick={() => handleListItemClick(text)}
                  sx={{
                    borderRadius: 1,
                    mx: 1.5,
                    ...(selected && {
                      bgcolor: "#667eea",
                      color: "white",
                      "&:hover": { bgcolor: "#5a67d8" },
                    }),
                  }}
                >
                  <ListItemIcon
                    sx={{ minWidth: 40, color: selected ? "white" : "#667085" }}
                  >
                    <Icon />
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          bgcolor: "#f8f9fa",
          minHeight: "100vh",
          pt: { sm: 8, xs: 8 },
        }}
      >
        <Box sx={{ maxWidth: 1400, mx: "auto", mt: 4 }}>
          <Typography
            variant="h4"
            sx={{ color: "#1d54ba", fontWeight: 700, mb: 1 }}
          >
            {currentPage === "upload" ? "Upload New File" : "Mappings"}
          </Typography>
          <Typography variant="body1" sx={{ color: "#475467", mb: 6 }}>
            Data Management Dashboard
          </Typography>

          {currentPage === "upload" && renderUploadArea()}
          {showPreviewSection && currentPage === "upload" && !showTable && (
            <ExcelPreviewSection />
          )}
          {showPreviewSection && currentPage === "upload" && showTable && (
            <DataTable />
          )}

          {currentPage === "mappings" && (
            <Paper sx={{ p: 4, borderRadius: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, color: "#1d54ba" }}>
                File uploaded successfully!
              </Typography>
              <Typography variant="body2" sx={{ color: "#667085" }}>
                Ready for mapping configuration
              </Typography>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
}
