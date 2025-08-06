import React, { useEffect, useState } from 'react';
import { read_product } from '../../../../services/productService';
import Navbar from '../../../../components/navbar/Navbar';
import TableDynamic from '../../../../components/table/TableDynamic';
import exportCsv from '../../../../utils/exportCsv';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  quantity: number;
  status: string;
  created_at: string;
  updated_at: string;
}

// Table Columns
const allColumns = [
  { key: 'id', header: 'ID', align: 'left' as const, show: true },
  { key: 'name', header: 'Name', align: 'left' as const, show: true },
  { key: 'description', header: 'Description', align: 'left' as const, show: true },
  {
    key: 'price',
    header: 'Price (฿)',
    align: 'right' as const,
    show: true,
    render: (val: string) => parseFloat(val).toLocaleString(),
  },
  { key: 'quantity', header: 'Quantity', align: 'center' as const, show: true },
  {
    key: 'created_at',
    header: 'Created At',
    align: 'center' as const,
    show: true,
    render: (val: string) => new Date(val).toLocaleString(),
  },
  {
    key: 'status',
    header: 'Status',
    align: 'center' as const,
    show: true,
    render: (val: string) => (
      <span className={`font-semibold ${val === 'active' ? 'text-green-600' : 'text-red-600'}`}>
        {val}
      </span>
    ),
  },
];

// **CSV Headers**
const csvHeaders = ['Product ID', 'Product Name', 'Product Description', 'Price (฿)', 'Stock', 'Status', 'Created At'];

const ReportProduct: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const visibleColumns = allColumns.filter((col) => col.show);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await read_product();
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  // **Prepare CSV Data**
  const handleDownloadCsv = () => {
    const csvContent = [
      csvHeaders, // Custom CSV Headers
      ...products.map(({ id, name, description, price, quantity, status, created_at }) => [
        id,
        name,
        description,
        parseFloat(price).toLocaleString(),
        quantity,
        status,
        new Date(created_at).toLocaleString(),
      ]),
    ];

    const csvData = csvContent.map((row) => row.join(',')).join('\n');
    exportCsv(csvData, 'products_report.csv');
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Product Report</h1>
          <button
            onClick={handleDownloadCsv}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          >
            Export CSV
          </button>
        </div>
        <TableDynamic columns={visibleColumns} data={products} />
      </div>
    </div>
  );
};

export default ReportProduct;
