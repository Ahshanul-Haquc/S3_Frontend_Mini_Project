export interface EventRegistrationRequest {
  studentId: string;
  name: string;
  department: string;
  category: "VIP" | "regular";
  paymentDate: string;
}

export interface EventRegistration {
  id: number;
  studentId: string;
  name: string;
  department: string;
  category: "VIP" | "regular";
  paymentAmount: number;
  paymentDate: string;
}

export interface EventRegistrationListResponse {
  success: boolean;
  count: number;
  data: EventRegistration[];
}
