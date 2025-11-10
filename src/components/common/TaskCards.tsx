import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Customer } from "@/types";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar, User } from "lucide-react";

interface TaskCardsProps {
  customers: Customer[];
}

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

export const TaskCards = ({ customers }: TaskCardsProps) => {
  const navigate = useNavigate();

  // Chỉ hiển thị khách hàng không ở trạng thái Closure và Canceled
  const activeTasks = customers.filter(
    (c) => c.status !== "Closure" && c.status !== "Canceled"
  );

  if (activeTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Không có tác vụ nào đang hoạt động</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {activeTasks.map((customer) => (
        <Card
          key={customer.id}
          className="card-shadow cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => navigate(`/customers/${customer.id}`)}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg">{customer.name}</CardTitle>
              <Badge variant={getStatusVariant(customer.status)}>
                {getStatusLabel(customer.status)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-gray-500" />
              <span className="text-gray-700">{customer.pic}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="outline" className="text-xs">
                {customer.serviceType}
              </Badge>
            </div>
            {customer.goLiveDate && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  Golive:{" "}
                  {format(new Date(customer.goLiveDate), "dd/MM/yyyy", {
                    locale: vi,
                  })}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
