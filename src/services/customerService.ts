import api from './api';
import { API_ROUTES } from './apiRoutes';

export interface CustomerRecord {
  customerid: string;
  customername: string;
  mobile: string;
  email: string;
  addressline: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface CustomerPayload {
  customername: string;
  mobile: string;
  email: string;
  addressline: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  status: 'active' | 'inactive';
}

interface CustomerApiResponse {
  status: number;
  message: string;
}

interface CustomerListResponse extends CustomerApiResponse {
  totalcusomers: number;
  activecustomers: number;
  inactivecustomers: number;
  data: CustomerRecord[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export const customerService = {
  async getCustomers(page: number, limit = 30): Promise<CustomerListResponse> {
    const { data } = await api.post<CustomerListResponse>(API_ROUTES.customers.all, { page, limit });
    if (data.status !== 200) {
      throw new Error(data.message || 'Unable to load customers.');
    }
    return data;
  },

  async addCustomer(customer: CustomerPayload): Promise<CustomerApiResponse> {
    const { data } = await api.post<CustomerApiResponse>(API_ROUTES.customers.add, customer);
    if (data.status !== 201 && data.status !== 200) {
      throw new Error(data.message || 'Unable to add customer.');
    }
    return data;
  },

  async updateCustomer(customerId: string, customer: CustomerPayload): Promise<CustomerApiResponse> {
    const { data } = await api.put<CustomerApiResponse>(
      API_ROUTES.customers.update(customerId),
      customer,
    );
    if (data.status !== 200) {
      throw new Error(data.message || 'Unable to update customer.');
    }
    return data;
  },
};
