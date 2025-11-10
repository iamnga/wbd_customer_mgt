import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { useCustomerStore } from "@/store";
import { generateMockTimeSeriesData } from "@/lib/mock";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, DollarSign, Activity, Database } from "lucide-react";

type TimePeriod = "week" | "month" | "quarter" | "year";

export const Reports = () => {
  const customers = useCustomerStore((state) => state.customers);
  const [timePeriod, setTimePeriod] = useState<TimePeriod>("month");
  const [selectedCustomer, setSelectedCustomer] = useState<string>("Tất cả");

  const customerNames = ["Tất cả", ...customers.map((c) => c.name)];

  // Generate mock time series data
  const timeSeriesData = useMemo(
    () => generateMockTimeSeriesData(timePeriod, selectedCustomer),
    [timePeriod, selectedCustomer]
  );

  // Calculate summary stats
  const totalTransactions = timeSeriesData.reduce(
    (sum, d) => sum + d.transactions,
    0
  );
  const totalAmount = timeSeriesData.reduce((sum, d) => sum + d.amount, 0);
  const avgCasa = Math.round(
    timeSeriesData.reduce((sum, d) => sum + d.casa, 0) / timeSeriesData.length
  );

  // Count deployed customers in selected period
  const deployedInPeriod = customers.filter((c) => c.status === "Closure").length;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("vi-VN").format(value);
  };

  return (
    <>
      <Header title="Báo cáo" />
      <div className="p-6 space-y-6">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Bộ lọc báo cáo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timePeriod">Mốc thời gian</Label>
                <Select
                  id="timePeriod"
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value as TimePeriod)}
                >
                  <option value="week">Tuần</option>
                  <option value="month">Tháng</option>
                  <option value="quarter">Quý</option>
                  <option value="year">Năm</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer">Khách hàng</Label>
                <Select
                  id="customer"
                  value={selectedCustomer}
                  onChange={(e) => setSelectedCustomer(e.target.value)}
                >
                  {customerNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                KH đã triển khai
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{deployedInPeriod}</div>
              <p className="text-xs text-gray-500 mt-1">
                Theo thời gian đã chọn
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Tổng giao dịch
              </CardTitle>
              <Activity className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatNumber(totalTransactions)}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Tổng số giao dịch
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Giá trị giao dịch
              </CardTitle>
              <DollarSign className="h-5 w-5 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(totalAmount)}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Tổng giá trị
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                CASA bình quân
              </CardTitle>
              <Database className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(avgCasa)}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Trung bình
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Transactions Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Số lượng giao dịch</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={timeSeriesData.slice(-30)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return `${date.getDate()}/${date.getMonth() + 1}`;
                    }}
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(value: number) => formatNumber(value)}
                    labelFormatter={(label) => `Ngày: ${label}`}
                  />
                  <Legend />
                  <Bar
                    dataKey="transactions"
                    fill="var(--primary)"
                    name="Giao dịch"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Amount Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Giá trị giao dịch</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timeSeriesData.slice(-30)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return `${date.getDate()}/${date.getMonth() + 1}`;
                    }}
                  />
                  <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    labelFormatter={(label) => `Ngày: ${label}`}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="var(--secondary)"
                    strokeWidth={2}
                    name="Giá trị (VNĐ)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* CASA Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>CASA bình quân</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timeSeriesData.slice(-30)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return `${date.getDate()}/${date.getMonth() + 1}`;
                    }}
                  />
                  <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    labelFormatter={(label) => `Ngày: ${label}`}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="casa"
                    stroke="#9333ea"
                    strokeWidth={2}
                    name="CASA (VNĐ)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};
