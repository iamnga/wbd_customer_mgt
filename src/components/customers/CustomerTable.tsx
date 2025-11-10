import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Customer } from "@/types";
import { ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";

interface CustomerTableProps {
  customers: Customer[];
}

type SortField = "name" | "serviceType" | "status" | "region" | "branch" | "pic";
type SortOrder = "asc" | "desc";

const getStatusLabel = (status: Customer["status"]) => {
  const labels: Record<Customer["status"], string> = {
    Initiation: "Khởi tạo",
    Planning: "Lập kế hoạch",
    Execution: "Thực hiện",
    MornitorNControl: "Giám sát",
    Closure: "Hoàn thành",
    Canceled: "Đã hủy",
  };
  return labels[status];
};

const getStatusVariant = (status: Customer["status"]) => {
  switch (status) {
    case "Closure":
      return "success";
    case "Canceled":
      return "gray";
    case "Execution":
    case "MornitorNControl":
      return "secondary";
    default:
      return "default";
  }
};

export const CustomerTable = ({ customers }: CustomerTableProps) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const itemsPerPage = 10;

  // Sort customers
  const sortedCustomers = [...customers].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedCustomers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCustomers = sortedCustomers.slice(startIndex, endIndex);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  if (customers.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border p-12">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Chưa có khách hàng phù hợp với bộ lọc</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button
                  onClick={() => handleSort("name")}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  Tên khách hàng
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("serviceType")}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  Loại dịch vụ
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("status")}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  Trạng thái
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("region")}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  Miền
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("branch")}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  Chi nhánh
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => handleSort("pic")}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  Người xử lý
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentCustomers.map((customer) => (
              <TableRow
                key={customer.id}
                className="cursor-pointer"
                onClick={() => navigate(`/customers/${customer.id}`)}
              >
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>{customer.serviceType}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(customer.status)}>
                    {getStatusLabel(customer.status)}
                  </Badge>
                </TableCell>
                <TableCell>{customer.region}</TableCell>
                <TableCell>{customer.branch}</TableCell>
                <TableCell>{customer.pic}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t">
          <div className="text-sm text-gray-500">
            Hiển thị {startIndex + 1}-{Math.min(endIndex, sortedCustomers.length)} trong{" "}
            {sortedCustomers.length} khách hàng
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm">
              Trang {currentPage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
