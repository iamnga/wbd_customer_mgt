import type { Customer, PhaseChecklistItem } from "@/types";

// Default checklist templates cho mỗi phase
const createInitiationChecklist = (): PhaseChecklistItem[] => [
  { id: "init-1", title: "Đề xuất hợp tác", done: false },
  { id: "init-2", title: "Project Scope", done: false },
  { id: "init-3", title: "Contract & Legal", done: false },
  { id: "init-4", title: "NDA", done: false },
  { id: "init-5", title: "Virtual Account Contract", done: false },
];

const createPlanningChecklist = (): PhaseChecklistItem[] => [
  { id: "plan-1", title: "Requirements gathering", done: false },
  { id: "plan-2", title: "Technical spec", done: false },
  { id: "plan-3", title: "Project Management Plan", done: false },
  { id: "plan-4", title: "BRD", done: false },
];

const createExecutionChecklist = (): PhaseChecklistItem[] => [
  { id: "exec-1", title: "Connection Setup", done: false },
  { id: "exec-2", title: "Testing", done: false },
  { id: "exec-3", title: "System Integration", done: false },
  { id: "exec-4", title: "API Development", done: false },
  { id: "exec-5", title: "UAT", done: false },
];

const createMornitorNControlChecklist = (): PhaseChecklistItem[] => [
  { id: "monitor-1", title: "SIT/UAT Results", done: false },
  { id: "monitor-2", title: "Project Updates", done: false },
];

const createClosureChecklist = (): PhaseChecklistItem[] => [
  { id: "closure-1", title: "Acceptance Document", done: false },
  { id: "closure-2", title: "Golive Checklist", done: false },
  { id: "closure-3", title: "User Guideline", done: false },
];

// Helper function to create completed checklist items with attachment
const completeChecklistItems = (items: PhaseChecklistItem[], count: number): PhaseChecklistItem[] => {
  return items.map((item, index) => {
    if (index < count) {
      return {
        ...item,
        done: true,
        attachmentUrl: `https://example.com/attachments/${item.id}.pdf`,
      };
    }
    return item;
  });
};

// Mock customers data (12 customers as required)
export const mockCustomers: Customer[] = [
  {
    id: "cust-001",
    name: "Thegioididong",
    serviceType: "Thu & Chi",
    status: "Execution",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Hoàng Phương Nhi",
    startDate: "2024-01-15T00:00:00Z",
    expectedEndDate: "2025-06-30T00:00:00Z",
    goLiveDate: "2025-06-15T00:00:00Z",
    notes: "Khách hàng lớn, ưu tiên cao",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 3),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2025-03-20T00:00:00Z",
  },
  {
    id: "cust-002",
    name: "Viettel",
    serviceType: "Chi hộ",
    status: "Planning",
    region: "Miền Bắc",
    branch: "Hà Nội",
    pic: "Nguyễn Hữu Cường",
    startDate: "2024-03-01T00:00:00Z",
    expectedEndDate: "2025-08-31T00:00:00Z",
    goLiveDate: "2025-08-15T00:00:00Z",
    notes: "Tập đoàn viễn thông lớn",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 2),
      Execution: createExecutionChecklist(),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-02-20T00:00:00Z",
    updatedAt: "2025-04-10T00:00:00Z",
  },
  {
    id: "cust-003",
    name: "Sabeco",
    serviceType: "Thu hộ",
    status: "Closure",
    region: "Miền Nam",
    branch: "Đô Thành",
    pic: "Hoàng Phương Nhi",
    startDate: "2023-06-01T00:00:00Z",
    expectedEndDate: "2024-12-31T00:00:00Z",
    goLiveDate: "2024-12-01T00:00:00Z",
    notes: "Đã hoàn thành triển khai thành công",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 5),
      MornitorNControl: completeChecklistItems(createMornitorNControlChecklist(), 2),
      Closure: completeChecklistItems(createClosureChecklist(), 3),
    },
    createdAt: "2023-05-15T00:00:00Z",
    updatedAt: "2024-12-15T00:00:00Z",
  },
  {
    id: "cust-004",
    name: "Shopee",
    serviceType: "Thu & Chi",
    status: "MornitorNControl",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Nguyễn Hữu Cường",
    startDate: "2024-02-01T00:00:00Z",
    expectedEndDate: "2025-07-31T00:00:00Z",
    goLiveDate: "2025-07-01T00:00:00Z",
    notes: "E-commerce platform, transaction volume cao",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 5),
      MornitorNControl: completeChecklistItems(createMornitorNControlChecklist(), 1),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-01-20T00:00:00Z",
    updatedAt: "2025-05-10T00:00:00Z",
  },
  {
    id: "cust-005",
    name: "Sendo",
    serviceType: "Chi hộ",
    status: "Initiation",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Hoàng Phương Nhi",
    startDate: "2025-01-10T00:00:00Z",
    expectedEndDate: "2025-12-31T00:00:00Z",
    goLiveDate: "2025-11-30T00:00:00Z",
    notes: "Dự án mới bắt đầu",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 2),
      Planning: createPlanningChecklist(),
      Execution: createExecutionChecklist(),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2025-01-05T00:00:00Z",
    updatedAt: "2025-02-01T00:00:00Z",
  },
  {
    id: "cust-006",
    name: "Momo",
    serviceType: "Thu & Chi",
    status: "Execution",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Nguyễn Hữu Cường",
    startDate: "2024-04-01T00:00:00Z",
    expectedEndDate: "2025-09-30T00:00:00Z",
    goLiveDate: "2025-09-15T00:00:00Z",
    notes: "Fintech platform, yêu cầu bảo mật cao",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 2),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-03-20T00:00:00Z",
    updatedAt: "2025-05-15T00:00:00Z",
  },
  {
    id: "cust-007",
    name: "VNPTPay",
    serviceType: "Thu hộ",
    status: "Closure",
    region: "Miền Bắc",
    branch: "Hà Nội",
    pic: "Hoàng Phương Nhi",
    startDate: "2023-08-01T00:00:00Z",
    expectedEndDate: "2024-10-31T00:00:00Z",
    goLiveDate: "2024-10-01T00:00:00Z",
    notes: "Hoàn thành đúng tiến độ",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 5),
      MornitorNControl: completeChecklistItems(createMornitorNControlChecklist(), 2),
      Closure: completeChecklistItems(createClosureChecklist(), 3),
    },
    createdAt: "2023-07-15T00:00:00Z",
    updatedAt: "2024-11-01T00:00:00Z",
  },
  {
    id: "cust-008",
    name: "FPT",
    serviceType: "Chi hộ",
    status: "Planning",
    region: "Miền Bắc",
    branch: "Hà Nội",
    pic: "Nguyễn Hữu Cường",
    startDate: "2024-05-01T00:00:00Z",
    expectedEndDate: "2025-10-31T00:00:00Z",
    goLiveDate: "2025-10-01T00:00:00Z",
    notes: "Tập đoàn công nghệ lớn",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 3),
      Execution: createExecutionChecklist(),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-04-20T00:00:00Z",
    updatedAt: "2025-06-01T00:00:00Z",
  },
  {
    id: "cust-009",
    name: "VNG",
    serviceType: "Thu & Chi",
    status: "Canceled",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Hoàng Phương Nhi",
    startDate: "2024-01-01T00:00:00Z",
    expectedEndDate: "2024-12-31T00:00:00Z",
    notes: "Dự án đã dừng do thay đổi chiến lược",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 2),
      Execution: createExecutionChecklist(),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2023-12-15T00:00:00Z",
    updatedAt: "2024-06-01T00:00:00Z",
  },
  {
    id: "cust-010",
    name: "Tiki",
    serviceType: "Thu hộ",
    status: "MornitorNControl",
    region: "Miền Nam",
    branch: "Đô Thành",
    pic: "Nguyễn Hữu Cường",
    startDate: "2024-03-15T00:00:00Z",
    expectedEndDate: "2025-08-15T00:00:00Z",
    goLiveDate: "2025-07-30T00:00:00Z",
    notes: "E-commerce platform",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 5),
      MornitorNControl: completeChecklistItems(createMornitorNControlChecklist(), 1),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-03-01T00:00:00Z",
    updatedAt: "2025-06-20T00:00:00Z",
  },
  {
    id: "cust-011",
    name: "PNJ",
    serviceType: "Chi hộ",
    status: "Execution",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Hoàng Phương Nhi",
    startDate: "2024-06-01T00:00:00Z",
    expectedEndDate: "2025-11-30T00:00:00Z",
    goLiveDate: "2025-11-01T00:00:00Z",
    notes: "Công ty vàng bạc đá quý",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 5),
      Planning: completeChecklistItems(createPlanningChecklist(), 4),
      Execution: completeChecklistItems(createExecutionChecklist(), 4),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2024-05-20T00:00:00Z",
    updatedAt: "2025-07-10T00:00:00Z",
  },
  {
    id: "cust-012",
    name: "Grab",
    serviceType: "Thu & Chi",
    status: "Initiation",
    region: "Miền Nam",
    branch: "Hội Sở",
    pic: "Nguyễn Hữu Cường",
    startDate: "2025-02-01T00:00:00Z",
    expectedEndDate: "2026-01-31T00:00:00Z",
    goLiveDate: "2026-01-15T00:00:00Z",
    notes: "Super app, phạm vi dự án rộng",
    phases: {
      Initiation: completeChecklistItems(createInitiationChecklist(), 3),
      Planning: createPlanningChecklist(),
      Execution: createExecutionChecklist(),
      MornitorNControl: createMornitorNControlChecklist(),
      Closure: createClosureChecklist(),
    },
    createdAt: "2025-01-25T00:00:00Z",
    updatedAt: "2025-03-01T00:00:00Z",
  },
];

// Mock time series data for reports
export const generateMockTimeSeriesData = (
  period: "week" | "month" | "quarter" | "year",
  _customerName?: string
) => {
  const dataPoints = period === "week" ? 7 : period === "month" ? 30 : period === "quarter" ? 90 : 365;

  return Array.from({ length: dataPoints }, (_, i) => ({
    date: new Date(2025, 0, 1 + i).toISOString().split("T")[0],
    transactions: Math.floor(Math.random() * 1000) + 500,
    amount: Math.floor(Math.random() * 10000000) + 5000000,
    casa: Math.floor(Math.random() * 50000000) + 20000000,
  }));
};
