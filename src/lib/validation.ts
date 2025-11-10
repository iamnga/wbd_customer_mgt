import { z } from "zod";

export const customerFormSchema = z.object({
  name: z.string().min(1, "Tên khách hàng là bắt buộc"),
  serviceType: z.enum(["Chi hộ", "Thu hộ", "Thu & Chi"], {
    message: "Loại dịch vụ là bắt buộc",
  }),
  status: z.enum(["Initiation", "Planning", "Execution", "MornitorNControl", "Closure", "Canceled"], {
    message: "Trạng thái là bắt buộc",
  }),
  region: z.enum(["Miền Nam", "Miền Bắc"], {
    message: "Miền là bắt buộc",
  }),
  branch: z.enum(["Hội Sở", "Đô Thành", "Hà Nội", "Hoàn Kiếm"], {
    message: "Chi nhánh là bắt buộc",
  }),
  pic: z.enum(["Hoàng Phương Nhi", "Nguyễn Hữu Cường"], {
    message: "Người xử lý là bắt buộc",
  }),
  startDate: z.string().min(1, "Ngày bắt đầu là bắt buộc"),
  expectedEndDate: z.string().min(1, "Ngày kết thúc dự kiến là bắt buộc"),
  goLiveDate: z.string().optional(),
  notes: z.string().optional(),
}).refine(
  (data) => {
    if (data.startDate && data.expectedEndDate) {
      return new Date(data.expectedEndDate) >= new Date(data.startDate);
    }
    return true;
  },
  {
    message: "Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu",
    path: ["expectedEndDate"],
  }
);

export type CustomerFormData = z.infer<typeof customerFormSchema>;
