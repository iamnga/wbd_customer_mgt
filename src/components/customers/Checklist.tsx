import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Customer, PhaseKey } from "@/types";
import { Check, Download, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChecklistProps {
  customer: Customer;
  onUpdate?: (customerId: string, updatedCustomer: Partial<Customer>) => void;
  isEditMode?: boolean;
}

const phaseLabels: Record<PhaseKey, string> = {
  Initiation: "Khởi tạo",
  Planning: "Lập kế hoạch",
  Execution: "Thực hiện",
  MornitorNControl: "Giám sát & Kiểm soát",
  Closure: "Hoàn thành",
};

export const Checklist = ({ customer }: ChecklistProps) => {
  const [expandedPhases, setExpandedPhases] = useState<PhaseKey[]>(["Initiation"]);

  const togglePhase = (phase: PhaseKey) => {
    setExpandedPhases((prev) =>
      prev.includes(phase)
        ? prev.filter((p) => p !== phase)
        : [...prev, phase]
    );
  };

  const handleDownload = (url: string, _fileName: string) => {
    // Giả lập download file
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Checklist theo từng giai đoạn</h3>

      {(Object.keys(customer.phases) as PhaseKey[]).map((phaseKey) => {
        const items = customer.phases[phaseKey];
        const completedCount = items.filter((item) => item.done).length;
        const totalCount = items.length;
        const isExpanded = expandedPhases.includes(phaseKey);
        const progress = (completedCount / totalCount) * 100;

        return (
          <Card key={phaseKey} className="overflow-hidden">
            <CardHeader
              className="cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => togglePhase(phaseKey)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-base">
                    {phaseLabels[phaseKey]}
                  </CardTitle>
                  <Badge variant={completedCount === totalCount ? "success" : "outline"}>
                    {completedCount}/{totalCount}
                  </Badge>
                </div>
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </div>

              {/* Progress bar */}
              <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </CardHeader>

            {isExpanded && (
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border",
                        item.done ? "bg-green-50 border-green-200" : "bg-gray-50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                            item.done
                              ? "bg-green-500 border-green-500"
                              : "border-gray-300"
                          )}
                        >
                          {item.done && <Check className="h-4 w-4 text-white" />}
                        </div>
                        <span
                          className={cn(
                            "text-sm",
                            item.done ? "text-gray-900" : "text-gray-700"
                          )}
                        >
                          {item.title}
                        </span>
                      </div>

                      {item.done && item.attachmentUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownload(item.attachmentUrl!, item.title)}
                          className="gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Tải file
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        );
      })}
    </div>
  );
};
