import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { KpiCards } from "@/components/common/KpiCards";
import { TaskCards } from "@/components/common/TaskCards";
import { useCustomerStore } from "@/store";

export const Home = () => {
  const customers = useCustomerStore((state) => state.customers);
  const initializeWithMockData = useCustomerStore(
    (state) => state.initializeWithMockData
  );

  useEffect(() => {
    initializeWithMockData();
  }, [initializeWithMockData]);

  // Calculate KPIs
  const totalCustomers = customers.length;
  const deployedCustomers = customers.filter(
    (c) => c.status === "Closure"
  ).length;
  const inProgressCustomers = customers.filter(
    (c) =>
      c.status === "Initiation" ||
      c.status === "Planning" ||
      c.status === "Execution" ||
      c.status === "MornitorNControl"
  ).length;

  return (
    <>
      <Header title="Trang chủ" showSearch />
      <div className="p-6 space-y-8">
        <section>
          <h3 className="text-lg font-semibold mb-4">Tổng quan</h3>
          <KpiCards
            totalCustomers={totalCustomers}
            deployedCustomers={deployedCustomers}
            inProgressCustomers={inProgressCustomers}
          />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Tác vụ của tôi</h3>
          <TaskCards customers={customers} />
        </section>
      </div>
    </>
  );
};
