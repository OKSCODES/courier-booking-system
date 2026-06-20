export type User = {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  token: string;
};

export type ShipmentActivity = {
  status: string;
  message: string;
  date: string;
};

export type Shipment = {
  _id: string;
  trackingNumber: string;
  currentStatus: "Approved" | "In Transit" | "Delivered";
  activityTimeline: ShipmentActivity[];
  createdAt: string;
  booking?: Booking;
};

export type Booking = {
  _id: string;
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  packageType: string;
  packageWeight: number;
  status: "Pending" | "Approved" | "Rejected";
  shipment?: Shipment | null;
  createdAt: string;
  user?: {
    name: string;
    email: string;
  };
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
};
