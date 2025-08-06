// src/pages/role/admin/data/person/List.tsx
import React, { useEffect, useState } from 'react';
import { read_person, update_person } from '../../../../../services/personService';
import Navbar from '../../../../../components/navbar/Navbar';
import TableDynamic from '../../../../../components/table/TableDynamic';
import SweetAlert2 from '../../../../../components/alert/SweetAlert2';

interface Person {
  id: number;
  prefix?: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  affiliation?: string;
  person_type?: string;
  person_code?: string;
  status: string;
  participated_status: string;
  created_at: string;
  updated_at: string;
}

const List: React.FC = () => {
  const [persons, setPersons] = useState<Person[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    fetchPersons();
  }, []);

  const fetchPersons = async () => {
    try {
      const data = await read_person();
      setPersons(data);
    } catch (error) {
      console.error('Failed to fetch persons:', error);
    }
  };

  const handleStatusToggle = async (person: Person) => {
    const newStatus = person.status === 'active' ? 'inactive' : 'active';

    SweetAlert2.show(
      'Change Status',
      `Are you sure you want to change the status to "${newStatus}"?`,
      'warning',
      'Yes, change it!',
      'Cancel',
      true,
      async () => {
        try {
          await update_person(person.id, { status: newStatus });
          SweetAlert2.show('Success', `Status changed to "${newStatus}"`, 'success');
          setPersons((prev) =>
            prev.map((p) =>
              p.id === person.id ? { ...p, status: newStatus, updated_at: new Date().toISOString() } : p
            )
          );
        } catch (error) {
          SweetAlert2.show('Error', 'Failed to update status.', 'error');
        }
      }
    );
  };

  const handleParticipatedToggle = async (person: Person) => {
    const newStatus = person.participated_status === '1' ? '0' : '1';

    SweetAlert2.show(
      'Change Participated Status',
      `Are you sure you want to change the participated status to "${newStatus === '1' ? 'ลงทะเบียนแล้ว' : 'ยังไม่ลงทะเบียน'}"?`,
      'warning',
      'Yes, change it!',
      'Cancel',
      true,
      async () => {
        try {
          await update_person(person.id, { participated_status: newStatus });
          SweetAlert2.show('Success', `Participated status changed to "${newStatus === '1' ? 'ลงทะเบียนแล้ว' : 'ยังไม่ลงทะเบียน'}"`, 'success');
          setPersons((prev) =>
            prev.map((p) =>
              p.id === person.id ? { ...p, participated_status: newStatus, updated_at: new Date().toISOString() } : p
            )
          );
        } catch (error) {
          SweetAlert2.show('Error', 'Failed to update participated status.', 'error');
        }
      }
    );
  };

  const allColumns = [
    { key: 'id', header: 'ID', align: 'left' as const, show: true },
    { key: 'prefix', header: 'Prefix', align: 'left' as const, show: true },
    { key: 'name', header: 'Name', align: 'left' as const, show: true },
    { key: 'phone', header: 'เบอร์โทร', align: 'center' as const, show: true },
    { key: 'email', header: 'Email', align: 'left' as const, show: true },
    { key: 'address', header: 'Address', align: 'left' as const, show: true },
    { key: 'affiliation', header: 'Affiliation', align: 'left' as const, show: true },
    { key: 'person_type', header: 'Person Type', align: 'center' as const, show: true },
    { key: 'person_code', header: 'Person Code', align: 'center' as const, show: true },
    {
      key: 'participated_status',
      header: 'Participated',
      align: 'center' as const,
      show: true,
      render: (val: string, row: Person) => {
        const status = parseInt(val);
        return (
          <span
            className={`font-semibold cursor-pointer ${
              status === 1 ? 'text-green-600 hover:text-green-800' : 'text-red-600 hover:text-red-800'
            }`}
            onClick={() => handleParticipatedToggle(row)}
          >
            {status === 1 ? 'ลงทะเบียนแล้ว' : 'ยังไม่ลงทะเบียน'}
          </span>
        );
      },
    },
    {
      key: 'created_at',
      header: 'Created At',
      align: 'center' as const,
      show: true,
      render: (val: string) => new Date(val).toLocaleString(),
    },
    {
      key: 'updated_at',
      header: 'Updated At',
      align: 'center' as const,
      show: true,
      render: (val: string) => new Date(val).toLocaleString(),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center' as const,
      show: true,
      render: (val: string, row: Person) => (
        <span
          className={`font-semibold cursor-pointer ${
            val === 'active' ? 'text-green-600 hover:text-green-800' : 'text-red-600 hover:text-red-800'
          }`}
          onClick={() => handleStatusToggle(row)}
        >
          {val}
        </span>
      ),
    },
  ];

  const visibleColumns = allColumns.filter((col) => col.show);

  const filteredPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">Person List</h1>
        </div>

        {/* Search Input */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍 Search by name..."
            className="w-full max-w-sm p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <TableDynamic columns={visibleColumns} data={filteredPersons} />
      </div>
    </div>
  );
};

export default List;
