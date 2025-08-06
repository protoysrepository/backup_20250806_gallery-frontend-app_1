// src/services/productService.ts
import axios from 'axios';

const URL_BACKEND = import.meta.env.VITE_BACKEND_URL;

// CREATE
export const create_product = async (productData: {
  name: string;
  description?: string;
  price: number;
  quantity: number;
  status: string;
}) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/products`;
    const response = await axios.post(url, productData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });

    console.log('✅ Product created:', response.data.data);
    return response.data.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// READ
export const read_product = async () => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/products`;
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
export const read_product_by_id = async (id: number) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/products/${id}`;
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
export const update_product = async (id: number, productData: {
  name?: string;
  description?: string;
  price?: number;
  quantity?: number;
  status?: string;
}) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/products/${id}`;
    const response = await axios.put(url, productData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });

    console.log('✅ Product updated:', response.data.data);
    return response.data.data;
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// DELETE
export const delete_product = async (id: number) => {
  try {
    const url = `${URL_BACKEND}/api/role/admin/products/${id}`;
    await axios.delete(url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
    });

    console.log('✅ Product deleted');
  } catch (error) {
    handleAxiosError(error);
    throw error;
  }
};

// ✅ Centralized error logging
const handleAxiosError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error("❌ Axios error:", error);
    console.error('Message:', error.response?.data.message || 'Unknown error occurred.');
  } else {
    console.error("❌ Unknown error:", error);
  }
};
