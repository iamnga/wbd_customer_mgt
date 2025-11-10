import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCustomerStore } from "@/store";
import { useToast } from "@/components/ui/toast";
import { customerFormSchema } from "@/lib/validation";
import type { Customer } from "@/types";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";

// Helper để tạo checklist mới
const createDefaultChecklist = (): Customer["phases"] => {
  return {
    Initiation: [
      { id: "init-1", title: "Đề xuất hợp tác", done: false },
      { id: "init-2", title: "Project Scope", done: false },
      { id: "init-3", title: "Contract & Legal", done: false },
      { id: "init-4", title: "NDA", done: false },
      { id: "init-5", title: "Virtual Account Contract", done: false },
    ],
    Planning: [
      { id: "plan-1", title: "Requirements gathering", done: false },
      { id: "plan-2", title: "Technical spec", done: false },
      { id: "plan-3", title: "Project Management Plan", done: false },
      { id: "plan-4", title: "BRD", done: false },
    ],
    Execution: [
      { id: "exec-1", title: "Connection Setup", done: false },
      { id: "exec-2", title: "Testing", done: false },
      { id: "exec-3", title: "System Integration", done: false },
      { id: "exec-4", title: "API Development", done: false },
      { id: "exec-5", title: "UAT", done: false },
    ],
    MornitorNControl: [
      { id: "monitor-1", title: "SIT/UAT Results", done: false },
      { id: "monitor-2", title: "Project Updates", done: false },
    ],
    Closure: [
      { id: "closure-1", title: "Acceptance Document", done: false },
      { id: "closure-2", title: "Golive Checklist", done: false },
      { id: "closure-3", title: "User Guideline", done: false },
    ],
  };
};

export const CustomerNew = () => {
  const navigate = useNavigate();
  const addCustomer = useCustomerStore((state) => state.addCustomer);
  const customers = useCustomerStore((state) => state.customers);
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    serviceType: "Chi hộ" as const,
    status: "Initiation" as const, // Mặc định và không cho đổi
    region: "Miền Nam" as const,
    branch: "Hội Sở" as const,
    pic: "Hoàng Phương Nhi" as const,
    startDate: "",
    expectedEndDate: "",
    goLiveDate: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    try {
      customerFormSchema.parse(formData);

      // Kiểm tra tên trùng
      const isDuplicate = customers.some(
        (c) => c.name.toLowerCase() === formData.name.toLowerCase()
      );

      if (isDuplicate) {
        setErrors({ name: "Tên khách hàng đã tồn tại" });
        addToast("Tên khách hàng đã tồn tại", "error");
        return;
      }

      // Tạo customer mới
      const newCustomer: Customer = {
        id: `cust-${Date.now()}`,
        ...formData,
        phases: createDefaultChecklist(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addCustomer(newCustomer);
      addToast("Thêm mới Khách hàng thành công", "success");
      navigate(`/customers/${newCustomer.id}`);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);

        // Show first error in toast
        const firstError = error.issues[0];
        addToast(firstError.message, "error");
      }
    }
  };

  const handleChange = (
    field: string,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <>
      <Header title="Thêm mới Khách hàng" />
      <div className="p-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/customers")}
          className="mb-4 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Thông tin khách hàng</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Tên khách hàng <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceType">
                    Loại dịch vụ <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    id="serviceType"
                    value={formData.serviceType}
                    onChange={(e) => handleChange("serviceType", e.target.value)}
                  >
                    <option value="Chi hộ">Chi hộ</option>
                    <option value="Thu hộ">Thu hộ</option>
                    <option value="Thu & Chi">Thu & Chi</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="region">
                    Miền <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    id="region"
                    value={formData.region}
                    onChange={(e) => handleChange("region", e.target.value)}
                  >
                    <option value="Miền Nam">Miền Nam</option>
                    <option value="Miền Bắc">Miền Bắc</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="branch">
                    Chi nhánh <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    id="branch"
                    value={formData.branch}
                    onChange={(e) => handleChange("branch", e.target.value)}
                  >
                    <option value="Hội Sở">Hội Sở</option>
                    <option value="Đô Thành">Đô Thành</option>
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="Hoàn Kiếm">Hoàn Kiếm</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pic">
                    Người xử lý <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    id="pic"
                    value={formData.pic}
                    onChange={(e) => handleChange("pic", e.target.value)}
                  >
                    <option value="Hoàng Phương Nhi">Hoàng Phương Nhi</option>
                    <option value="Nguyễn Hữu Cường">Nguyễn Hữu Cường</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">
                    Trạng thái <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    id="status"
                    value={formData.status}
                    disabled
                    className="bg-gray-50 cursor-not-allowed"
                  >
                    <option value="Initiation">Khởi tạo</option>
                  </Select>
                  <p className="text-xs text-gray-500">
                    Trạng thái mặc định khi tạo mới
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startDate">
                    Ngày bắt đầu <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleChange("startDate", e.target.value)}
                    className={errors.startDate ? "border-red-500" : ""}
                  />
                  {errors.startDate && (
                    <p className="text-sm text-red-500">{errors.startDate}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expectedEndDate">
                    Ngày kết thúc dự kiến <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="expectedEndDate"
                    type="date"
                    value={formData.expectedEndDate}
                    onChange={(e) => handleChange("expectedEndDate", e.target.value)}
                    className={errors.expectedEndDate ? "border-red-500" : ""}
                  />
                  {errors.expectedEndDate && (
                    <p className="text-sm text-red-500">{errors.expectedEndDate}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goLiveDate">Ngày golive dự kiến</Label>
                  <Input
                    id="goLiveDate"
                    type="date"
                    value={formData.goLiveDate}
                    onChange={(e) => handleChange("goLiveDate", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Ghi chú</Label>
                <Textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  placeholder="Nhập ghi chú về khách hàng..."
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit">Tạo mới</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/customers")}
                >
                  Hủy bỏ
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
