import type { KeyboardEvent, RefObject } from "react";

export type ServiceLevel = "REGULER" | "EXPRESS";

export type PlatePart = "p1" | "p2" | "p3";

export interface PlateParts {
  p1: string;
  p2: string;
  p3: string;
}

export interface PlateNumberInputState {
  parts: PlateParts;
  p1Ref: RefObject<HTMLInputElement | null>;
  p2Ref: RefObject<HTMLInputElement | null>;
  p3Ref: RefObject<HTMLInputElement | null>;
  isComplete: boolean | null;
  plateNumber: string;
  handlePartChange: (part: PlatePart, value: string) => void;
  handleKeyDown: (part: PlatePart, event: KeyboardEvent<HTMLInputElement>) => void;
}

export interface NewCustomerForm {
  fullname: string;
  phone_number: string;
  nik: string;
  email: string;
  address: string;
}

export interface NewVehicleForm {
  model_id: string;
  year: string;
}
