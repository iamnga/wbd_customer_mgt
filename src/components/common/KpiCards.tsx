import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CheckCircle, Clock } from "lucide-react";

interface KpiCardsProps {
  totalCustomers: number;
  deployedCustomers: number;
  inProgressCustomers: number;
}

export const KpiCards = ({
  totalCustomers,
  deployedCustomers,
  inProgressCustomers,
}: KpiCardsProps) => {
  const kpis = [
    {
      title: "Tổng số khách hàng",
      value: totalCustomers,
      icon: Users,
      bgColor: "bg-blue-50",
      iconColor: "text-primary",
    },
    {
      title: "Đã triển khai",
      value: deployedCustomers,
      icon: CheckCircle,
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Đang triển khai",
      value: inProgressCustomers,
      icon: Clock,
      bgColor: "bg-orange-50",
      iconColor: "text-secondary",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <Card key={kpi.title} className="card-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {kpi.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                <Icon className={`h-5 w-5 ${kpi.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{kpi.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
