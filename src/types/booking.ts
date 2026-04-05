export interface BookingSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface BookingDay {
  date: Date;
  dateStr: string;
  available: boolean;
  slots: BookingSlot[];
}

export interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  medicareNumber?: string;
  paymentMethod: "upfront" | "zip";
  selectedDate?: string;
  selectedTime?: string;
  referralSource?: string;
}
