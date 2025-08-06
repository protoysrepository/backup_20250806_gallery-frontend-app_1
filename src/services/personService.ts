// src/services/personService.ts
import axios from 'axios';

const URL_BACKEND = import.meta.env.VITE_BACKEND_URL;

// CREATE
export const create_person = async (personData: {
  prefix?: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  affiliation?: string;
  person_type?: string;
  person_code?: string;
  status: string;
  participated_status?: string;
}) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/persons`;
    const response = await axios.post(url, personData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });

    console.log('✅ Person created:', response.data.data);
    return response.data.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// READ ALL
export const read_person = async () => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/persons`;
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });
    return response.data.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// READ by ID
export const read_person_by_id = async (id: number) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/persons/${id}`;
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });
    return response.data.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// UPDATE
export const update_person = async (
  id: number,
  personData: {
    prefix?: string;
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    affiliation?: string;
    person_type?: string;
    person_code?: string;
    status?: string;
    participated_status?: string;
  }
) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/persons/${id}`;
    const response = await axios.put(url, personData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });

    console.log('✅ Person updated:', response.data.data);
    return response.data.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// DELETE
export const delete_person = async (id: number) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/persons/${id}`;
    await axios.delete(url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });

    console.log('✅ Person deleted');
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// ✅ Common error handler
const handleAxiosError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error('❌ Axios error:', error);
    console.error('Message:', error.response?.data.message || 'Unknown error');
  } else {
    console.error('❌ Unknown error:', error);
  }
};
