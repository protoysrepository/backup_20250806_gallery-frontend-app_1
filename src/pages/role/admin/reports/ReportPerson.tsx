// src/pages/role/admin/reports/ReportPerson.tsx
import React, { useEffect, useState, useCallback } from 'react';
import { read_person } from '../../../../services/personService';
import Navbar from '../../../../components/navbar/Navbar';
import TableDynamic from '../../../../components/table/TableDynamic';
import exportCsv from '../../../../utils/exportCsv';

interface Person {
  id: number;
  prefix?: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  affiliation?: string;
  person_type?: string;
  person_code?: string;
  status: string;
  participated_status: string;
  created_at: string;
  updated_at: string;
}

// **Table Columns**
const allColumns = [
  { key: 'id', header: 'ID', align: 'left' as const, show: true },
  { key: 'prefix', header: 'คำนำหน้า', align: 'left' as const, show: false },
  { key: 'name', header: 'Name', align: 'left' as const, show: true },
  { key: 'email', header: 'Email', align: 'left' as const, show: false },
  { key: 'phone', header: 'เบอร์โทร', align: 'center' as const, show: true },
  { key: 'address', header: 'ที่อยู่', align: 'left' as const, show: false },
  { key: 'affiliation', header: 'สังกัด/บริษัท', align: 'left' as const, show: false },
  { key: 'person_type', header: 'ประเภทผู้เข้าร่วม', align: 'center' as const, show: true },
  { key: 'person_code', header: 'รหัส', align: 'center' as const, show: false },
  {
    key: 'participated_status',
    header: 'สถานะลงทะเบียน',
    align: 'center' as const,
    show: true,
    render: (val: string) => {
      const status = parseInt(val);
      return (
        <span className={`font-semibold ${status === 1 ? 'text-green-600' : 'text-red-600'}`}>
          {status === 1 ? 'ลงทะเบียนแล้ว' : 'ยังไม่ลงทะเบียน'}
        </span>
      );
    },
  },
  {
    key: 'created_at',
    header: 'Created At',
    align: 'center' as const,
    show: false,
    render: (val: string) => new Date(val).toLocaleString(),
  },
  {
    key: 'updated_at',
    header: 'Updated At',
    align: 'center' as const,
    show: false,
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
const csvHeaders = [
  'Person ID',
  'Prefix',
  'Full Name',
  'Email Address',
  'Phone Number',
  'Address',
  'Affiliation',
  'Person Type',
  'Person Code',
  'Participated Status',
  'Created At',
  'Updated At',
  'Status',
];

const ReportPerson: React.FC = () => {
  const [persons, setPersons] = useState<Person[]>([]);
  const visibleColumns = allColumns.filter((col) => col.show);

  const fetchPersons = useCallback(async () => {
    try {
      const data = await read_person();
      const filtered = data.filter(
        (person: Person) => person.status === 'active' && person.participated_status === '1'
      );
      setPersons(filtered);
    } catch (error) {
      console.error('Failed to fetch persons:', error);
    }
  }, []);

  useEffect(() => {
    fetchPersons();
  }, [fetchPersons]);

  const handleDownloadCsv = () => {
    const csvContent = [
      csvHeaders,
      ...persons.map(
        ({
          id,
          prefix,
          name,
          phone,
          email,
          address,
          affiliation,
          person_type,
          person_code,
          participated_status,
          created_at,
          updated_at,
          status,
        }) => [
          id,
          prefix || '-',
          name,
          phone || '-',
          email || '-',
          address || '-',
          affiliation || '-',
          person_type || '-',
          person_code || '-',
          participated_status === '1' ? 'ลงทะเบียนแล้ว' : 'ยังไม่ลงทะเบียน',
          new Date(created_at).toLocaleString(),
          new Date(updated_at).toLocaleString(),
          status,
        ]
      ),
    ];

    const csvData = csvContent.map((row) => row.join(',')).join('\n');
    exportCsv(csvData, 'registered_active_persons_report.csv');
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Registered & Active Person Report
          </h1>
          <button
            onClick={handleDownloadCsv}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          >
            Export CSV
          </button>
        </div>

        {/* Summary Counts */}
        <p className="text-white text-lg font-medium">
          จำนวนผู้ลงทะเบียนทั้งหมด: {persons.length.toLocaleString()} คน
        </p>
        <p className="text-white text-lg font-medium">
          จำนวนผู้ลงทะเบียนรอบเช้า: {persons.filter(p => p.phone === '0000000000').length.toLocaleString()} คน
        </p>
        <p className="text-white text-lg font-medium mb-4">
          จำนวนผู้ลงทะเบียนรอบเย็น: {persons.filter(p => p.phone === '9999999999').length.toLocaleString()} คน
        </p>

        <TableDynamic columns={visibleColumns} data={persons} />
      </div>
    </div>
  );
};

export default ReportPerson;
