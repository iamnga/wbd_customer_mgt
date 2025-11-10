import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Pipeline } from "@/components/customers/Pipeline";
import { Checklist } from "@/components/customers/Checklist";
import { useCustomerStore } from "@/store";
import { useToast } from "@/components/ui/toast";
import { customerFormSchema } from "@/lib/validation";
import { ArrowLeft, Edit, Save, X, StopCircle } from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { z } from "zod";

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    Initiation: "Khởi tạo",
    Planning: "Lập kế hoạch",
    Execution: "Thực hiện",
    MornitorNControl: "Giám sát",
    Closure: "Hoàn thành",
    Canceled: "Đã hủy",
  };
  return labels[status] || status;
};

export const CustomerDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const getCustomerById = useCustomerStore((state) => state.getCustomerById);
  const updateCustomer = useCustomerStore((state) => state.updateCustomer);
  const { addToast } = useToast();

  const [isEditMode, setIsEditMode] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [formData, setFormData] = useState<any>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const customer = id ? getCustomerById(id) : undefined;

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name,
        serviceType: customer.serviceType,
        status: customer.status,
        region: customer.region,
        branch: customer.branch,
        pic: customer.pic,
        startDate: customer.startDate.split("T")[0],
        expectedEndDate: customer.expectedEndDate.split("T")[0],
        goLiveDate: customer.goLiveDate?.split("T")[0] || "",
        notes: customer.notes || "",
      });
    }
  }, [customer]);

  if (!customer || !formData) {
    return (
      <>
        <Header title="Chi tiết khách hàng" />
        <div className="p-6">
          <p className="text-gray-500">Không tìm thấy khách hàng</p>
        </div>
      </>
    );
  }

  const handleSave = () => {
    try {
      customerFormSchema.parse(formData);

      updateCustomer(customer.id, {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        expectedEndDate: new Date(formData.expectedEndDate).toISOString(),
        goLiveDate: formData.goLiveDate ? new Date(formData.goLiveDate).toISOString() : undefined,
      });

      setIsEditMode(false);
      addToast("Cập nhật Khách hàng thành công", "success");
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
        addToast(error.issues[0].message, "error");
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      name: customer.name,
      serviceType: customer.serviceType,
      status: customer.status,
      region: customer.region,
      branch: customer.branch,
      pic: customer.pic,
      startDate: customer.startDate.split("T")[0],
      expectedEndDate: customer.expectedEndDate.split("T")[0],
      goLiveDate: customer.goLiveDate?.split("T")[0] || "",
      notes: customer.notes || "",
    });
    setIsEditMode(false);
    setErrors({});
  };

  const handleStopDeployment = () => {
    if (!cancelReason.trim()) {
      addToast("Vui lòng nhập lý do dừng triển khai", "error");
      return;
    }

    updateCustomer(customer.id, {
      status: "Canceled",
      notes: `${customer.notes || ""}\n\nLý do dừng: ${cancelReason}`,
    });

    setShowCancelDialog(false);
    setCancelReason("");
    addToast("Cập nhật trạng thái khách hàng thành công", "success");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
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
      <Header title="Chi tiết khách hàng" />
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate("/customers")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại
          </Button>

          <div className="flex gap-2">
            {!isEditMode ? (
              <Button onClick={() => setIsEditMode(true)} className="gap-2">
                <Edit className="h-4 w-4" />
                Chỉnh sửa
              </Button>
            ) : (
              <>
                <Button onClick={handleSave} className="gap-2">
                  <Save className="h-4 w-4" />
                  Xác nhận
                </Button>
                <Button variant="outline" onClick={handleCancel} className="gap-2">
                  <X className="h-4 w-4" />
                  Hủy bỏ
                </Button>
                {customer.status !== "Canceled" && customer.status !== "Closure" && (
                  <Button
                    variant="destructive"
                    onClick={() => setShowCancelDialog(true)}
                    className="gap-2"
                  >
                    <StopCircle className="h-4 w-4" />
                    Dừng triển khai
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Pipeline */}
        <Pipeline currentStatus={customer.status} />

        {/* Customer Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Thông tin khách hàng</CardTitle>
              <Badge variant={customer.status === "Closure" ? "success" : "secondary"}>
                {getStatusLabel(customer.status)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {isEditMode ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name">Tên khách hàng</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={errors.name ? "border-red-500" : ""}
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="serviceType">Loại dịch vụ</Label>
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
                    <Label htmlFor="status">Trạng thái</Label>
                    <Select
                      id="status"
                      value={formData.status}
                      onChange={(e) => handleChange("status", e.target.value)}
                    >
                      <option value="Initiation">Khởi tạo</option>
                      <option value="Planning">Lập kế hoạch</option>
                      <option value="Execution">Thực hiện</option>
                      <option value="MornitorNControl">Giám sát</option>
                      <option value="Closure">Hoàn thành</option>
                      <option value="Canceled">Đã hủy</option>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">Miền</Label>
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
                    <Label htmlFor="branch">Chi nhánh</Label>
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
                    <Label htmlFor="pic">Người xử lý</Label>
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
                    <Label htmlFor="startDate">Ngày bắt đầu</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleChange("startDate", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="expectedEndDate">Ngày kết thúc dự kiến</Label>
                    <Input
                      id="expectedEndDate"
                      type="date"
                      value={formData.expectedEndDate}
                      onChange={(e) => handleChange("expectedEndDate", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="goLiveDate">Ngày golive</Label>
                    <Input
                      id="goLiveDate"
                      type="date"
                      value={formData.goLiveDate}
                      onChange={(e) => handleChange("goLiveDate", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="notes">Ghi chú</Label>
                    <Textarea
                      id="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => handleChange("notes", e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <Label className="text-gray-500">Tên khách hàng</Label>
                    <p className="text-lg font-medium mt-1">{customer.name}</p>
                  </div>

                  <div>
                    <Label className="text-gray-500">Loại dịch vụ</Label>
                    <p className="text-lg mt-1">{customer.serviceType}</p>
                  </div>

                  <div>
                    <Label className="text-gray-500">Miền</Label>
                    <p className="text-lg mt-1">{customer.region}</p>
                  </div>

                  <div>
                    <Label className="text-gray-500">Chi nhánh</Label>
                    <p className="text-lg mt-1">{customer.branch}</p>
                  </div>

                  <div>
                    <Label className="text-gray-500">Người xử lý</Label>
                    <p className="text-lg mt-1">{customer.pic}</p>
                  </div>

                  <div>
                    <Label className="text-gray-500">Ngày bắt đầu</Label>
                    <p className="text-lg mt-1">
                      {format(new Date(customer.startDate), "dd/MM/yyyy", { locale: vi })}
                    </p>
                  </div>

                  <div>
                    <Label className="text-gray-500">Ngày kết thúc dự kiến</Label>
                    <p className="text-lg mt-1">
                      {format(new Date(customer.expectedEndDate), "dd/MM/yyyy", { locale: vi })}
                    </p>
                  </div>

                  {customer.goLiveDate && (
                    <div>
                      <Label className="text-gray-500">Ngày golive</Label>
                      <p className="text-lg mt-1">
                        {format(new Date(customer.goLiveDate), "dd/MM/yyyy", { locale: vi })}
                      </p>
                    </div>
                  )}

                  {customer.notes && (
                    <div className="md:col-span-2">
                      <Label className="text-gray-500">Ghi chú</Label>
                      <p className="text-base mt-1 whitespace-pre-wrap">{customer.notes}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Checklist */}
        <Checklist customer={customer} isEditMode={isEditMode} />
      </div>

      {/* Cancel Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dừng triển khai</DialogTitle>
            <DialogDescription>
              Vui lòng nhập lý do dừng triển khai khách hàng này
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label htmlFor="cancelReason">Lý do dừng triển khai *</Label>
            <Textarea
              id="cancelReason"
              rows={4}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Nhập lý do..."
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Hủy bỏ
            </Button>
            <Button variant="destructive" onClick={handleStopDeployment}>
              Xác nhận dừng
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
