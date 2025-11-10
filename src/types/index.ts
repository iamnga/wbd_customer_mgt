// Customer types as specified
export type ServiceType = "Chi hộ" | "Thu hộ" | "Thu & Chi";
export type Status = "Initiation" | "Planning" | "Execution" | "MornitorNControl" | "Closure" | "Canceled";
export type Region = "Miền Nam" | "Miền Bắc";
export type Branch = "Hội Sở" | "Đô Thành" | "Hà Nội" | "Hoàn Kiếm";
export type PIC = "Hoàng Phương Nhi" | "Nguyễn Hữu Cường";

export type PhaseKey = "Initiation" | "Planning" | "Execution" | "MornitorNControl" | "Closure";

export interface PhaseChecklistItem {
  id: string;
  title: string;
  done: boolean;
  attachmentUrl?: string; // có nếu done
}

export interface Customer {
  id: string;
  name: string;
  serviceType: ServiceType;
  status: Status;
  region: Region;
  branch: Branch;
  pic: PIC;
  startDate: string; // ISO
  expectedEndDate: string; // ISO
  goLiveDate?: string; // ISO (dự kiến)
  notes?: string;
  phases: Record<PhaseKey, PhaseChecklistItem[]>;
  createdAt: string;
  updatedAt: string;
}
