import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useCustomerStore } from "@/store";
import type { Filters } from "@/store";
import type { ServiceType, Status, Region, Branch, PIC } from "@/types";
import { RotateCcw } from "lucide-react";

export const FiltersBar = () => {
  const filters = useCustomerStore((state) => state.filters);
  const setFilters = useCustomerStore((state) => state.setFilters);
  const resetFilters = useCustomerStore((state) => state.resetFilters);
  const customers = useCustomerStore((state) => state.customers);

  const customerNames = ["Tất cả", ...Array.from(new Set(customers.map((c) => c.name)))];

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters({ [key]: value });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Bộ lọc</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Đặt lại
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="customerName">Khách hàng</Label>
          <Select
            id="customerName"
            value={filters.customerName}
            onChange={(e) => handleFilterChange("customerName", e.target.value)}
          >
            {customerNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="region">Miền</Label>
          <Select
            id="region"
            value={filters.region}
            onChange={(e) => handleFilterChange("region", e.target.value as Region | "Tất cả")}
          >
            <option value="Tất cả">Tất cả</option>
            <option value="Miền Nam">Miền Nam</option>
            <option value="Miền Bắc">Miền Bắc</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="serviceType">Loại dịch vụ</Label>
          <Select
            id="serviceType"
            value={filters.serviceType}
            onChange={(e) => handleFilterChange("serviceType", e.target.value as ServiceType | "Tất cả")}
          >
            <option value="Tất cả">Tất cả</option>
            <option value="Chi hộ">Chi hộ</option>
            <option value="Thu hộ">Thu hộ</option>
            <option value="Thu & Chi">Thu & Chi</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Trạng thái</Label>
          <Select
            id="status"
            value={filters.status}
            onChange={(e) => handleFilterChange("status", e.target.value as Status | "Tất cả")}
          >
            <option value="Tất cả">Tất cả</option>
            <option value="Initiation">Khởi tạo</option>
            <option value="Planning">Lập kế hoạch</option>
            <option value="Execution">Thực hiện</option>
            <option value="MornitorNControl">Giám sát</option>
            <option value="Closure">Hoàn thành</option>
            <option value="Canceled">Đã hủy</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pic">Người xử lý</Label>
          <Select
            id="pic"
            value={filters.pic}
            onChange={(e) => handleFilterChange("pic", e.target.value as PIC | "Tất cả")}
          >
            <option value="Tất cả">Tất cả</option>
            <option value="Hoàng Phương Nhi">Hoàng Phương Nhi</option>
            <option value="Nguyễn Hữu Cường">Nguyễn Hữu Cường</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="branch">Chi nhánh</Label>
          <Select
            id="branch"
            value={filters.branch}
            onChange={(e) => handleFilterChange("branch", e.target.value as Branch | "Tất cả")}
          >
            <option value="Tất cả">Tất cả</option>
            <option value="Hội Sở">Hội Sở</option>
            <option value="Đô Thành">Đô Thành</option>
            <option value="Hà Nội">Hà Nội</option>
            <option value="Hoàn Kiếm">Hoàn Kiếm</option>
          </Select>
        </div>
      </div>
    </div>
  );
};
