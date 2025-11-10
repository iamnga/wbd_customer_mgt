import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { FiltersBar } from "@/components/customers/FiltersBar";
import { CustomerTable } from "@/components/customers/CustomerTable";
import { useCustomerStore } from "@/store";
import { Plus } from "lucide-react";

export const CustomersList = () => {
  const navigate = useNavigate();
  const getFilteredCustomers = useCustomerStore(
    (state) => state.getFilteredCustomers
  );

  const filteredCustomers = getFilteredCustomers();

  return (
    <>
      <Header title="Quản lý khách hàng" showSearch />
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Danh sách khách hàng</h3>
          <Button onClick={() => navigate("/customers/new")} className="gap-2">
            <Plus className="h-4 w-4" />
            Thêm mới Khách hàng
          </Button>
        </div>

        <FiltersBar />
        <CustomerTable customers={filteredCustomers} />
      </div>
    </>
  );
};
