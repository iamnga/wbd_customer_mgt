import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Customer, ServiceType, Status, Region, Branch, PIC } from "@/types";
import { mockCustomers } from "@/lib/mock";

export interface Filters {
  customerName: string;
  region: Region | "Tất cả";
  serviceType: ServiceType | "Tất cả";
  status: Status | "Tất cả";
  pic: PIC | "Tất cả";
  branch: Branch | "Tất cả";
}

interface CustomerStore {
  customers: Customer[];
  filters: Filters;

  // Customer CRUD operations
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, customer: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  getCustomerById: (id: string) => Customer | undefined;

  // Filter operations
  setFilters: (filters: Partial<Filters>) => void;
  resetFilters: () => void;
  getFilteredCustomers: () => Customer[];

  // Initialize with mock data
  initializeWithMockData: () => void;
}

const defaultFilters: Filters = {
  customerName: "Tất cả",
  region: "Tất cả",
  serviceType: "Tất cả",
  status: "Tất cả",
  pic: "Tất cả",
  branch: "Tất cả",
};

export const useCustomerStore = create<CustomerStore>()(
  persist(
    (set, get) => ({
      customers: [],
      filters: defaultFilters,

      addCustomer: (customer) => {
        set((state) => ({
          customers: [...state.customers, customer],
        }));
      },

      updateCustomer: (id, updatedCustomer) => {
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id
              ? { ...c, ...updatedCustomer, updatedAt: new Date().toISOString() }
              : c
          ),
        }));
      },

      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
        }));
      },

      getCustomerById: (id) => {
        return get().customers.find((c) => c.id === id);
      },

      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }));
      },

      resetFilters: () => {
        set({ filters: defaultFilters });
      },

      getFilteredCustomers: () => {
        const { customers, filters } = get();

        return customers.filter((customer) => {
          const matchName =
            filters.customerName === "Tất cả" ||
            customer.name.toLowerCase().includes(filters.customerName.toLowerCase());
          const matchRegion = filters.region === "Tất cả" || customer.region === filters.region;
          const matchServiceType =
            filters.serviceType === "Tất cả" || customer.serviceType === filters.serviceType;
          const matchStatus = filters.status === "Tất cả" || customer.status === filters.status;
          const matchPIC = filters.pic === "Tất cả" || customer.pic === filters.pic;
          const matchBranch = filters.branch === "Tất cả" || customer.branch === filters.branch;

          return (
            matchName &&
            matchRegion &&
            matchServiceType &&
            matchStatus &&
            matchPIC &&
            matchBranch
          );
        });
      },

      initializeWithMockData: () => {
        const { customers } = get();
        // Only initialize if empty
        if (customers.length === 0) {
          set({ customers: mockCustomers });
        }
      },
    }),
    {
      name: "crm-app-state",
    }
  )
);
