export const uploadSteps = [
  {
    id: 1,
    title: "Upload File",
    subtitle: "Select and upload your file",
    active: true,
  },

  {
    id: 2,
    title: "Map Columns",
    subtitle: "Match file columns",
    active: false,
  },

  {
    id: 3,
    title: "Review Data",
    subtitle: "Validate and preview",
    active: false,
  },

  {
    id: 4,
    title: "Import",
    subtitle: "Complete upload",
    active: false,
  },
];

export const uploadRequirements = [
  "First row should contain column headers",
  "Required columns: Product Name, Category, Quantity, Unit",
  "Date format: DD-MM-YYYY (for Expiry Date)",
  "Quantity should be a positive number",
  "File size must be less than 10 MB",
];

export const guidelinesData = [
  {
    column: "Product Name",
    required: "Yes",
    description: "Name of the product",
    example: "Amul Milk 1L",
  },

  {
    column: "Category",
    required: "Yes",
    description: "Product category",
    example: "Dairy",
  },

  {
    column: "Brand",
    required: "No",
    description: "Brand name",
    example: "Amul",
  },

  {
    column: "Quantity",
    required: "Yes",
    description: "Available quantity",
    example: "50",
  },

  {
    column: "Expiry Date",
    required: "No",
    description: "Product expiry date",
    example: "20-06-2024",
  },
];

export const uploadHistoryData = [
  {
    id: 1,
    file: "stock_upload_21_may.xlsx",
    date: "21 May 2024",
    records: 120,
    status: "Completed",
  },

  {
    id: 2,
    file: "inventory_may.csv",
    date: "20 May 2024",
    records: 85,
    status: "Completed",
  },

  {
    id: 3,
    file: "bulk_stock.xlsx",
    date: "19 May 2024",
    records: 60,
    status: "Failed",
  },
];

export const uploadTips = [
  "Use the sample template with correct column headers.",
  "Ensure all required fields are filled.",
  "Check duplicate product names before import.",
  "Review the data preview before final import.",
];