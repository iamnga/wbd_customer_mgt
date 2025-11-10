import type { Status } from "@/types";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineProps {
  currentStatus: Status;
}

const steps = [
  { key: "Initiation", label: "Khởi tạo" },
  { key: "Planning", label: "Lập kế hoạch" },
  { key: "Execution", label: "Thực hiện" },
  { key: "MornitorNControl", label: "Giám sát" },
  { key: "Closure", label: "Hoàn thành" },
];

export const Pipeline = ({ currentStatus }: PipelineProps) => {
  const getStepStatus = (stepKey: string): "completed" | "current" | "upcoming" | "canceled" => {
    if (currentStatus === "Canceled") return "canceled";

    const currentIndex = steps.findIndex((s) => s.key === currentStatus);
    const stepIndex = steps.findIndex((s) => s.key === stepKey);

    if (stepIndex < currentIndex) return "completed";
    if (stepIndex === currentIndex) return "current";
    return "upcoming";
  };

  if (currentStatus === "Canceled") {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-6">Tiến độ triển khai</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-700 font-medium">Dự án đã dừng triển khai</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border">
      <h3 className="text-lg font-semibold mb-6">Tiến độ triển khai</h3>

      <div className="relative">
        {/* Progress line */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200">
          <div
            className="h-full bg-primary transition-all"
            style={{
              width: `${(steps.findIndex((s) => s.key === currentStatus) / (steps.length - 1)) * 100}%`,
            }}
          />
        </div>

        {/* Steps */}
        <div className="relative flex justify-between">
          {steps.map((step) => {
            const status = getStepStatus(step.key);

            return (
              <div key={step.key} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 bg-white z-10 transition-all",
                    {
                      "border-primary bg-primary": status === "completed",
                      "border-secondary bg-secondary": status === "current",
                      "border-gray-300 bg-white": status === "upcoming",
                    }
                  )}
                >
                  {status === "completed" && (
                    <Check className="h-5 w-5 text-white" />
                  )}
                  {status === "current" && (
                    <div className="w-3 h-3 rounded-full bg-white" />
                  )}
                </div>
                <span
                  className={cn("text-sm font-medium text-center max-w-24", {
                    "text-primary": status === "completed",
                    "text-secondary": status === "current",
                    "text-gray-500": status === "upcoming",
                  })}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
