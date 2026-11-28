import type { ReactNode, ChangeEvent } from "react";
/** Table */
export type TableRow = {
  id: string;
  [key: string]: ReactNode;
};

export type TableProps = {
  title: string[];
  data: TableRow[];
};
/* SelectBox */
export type SelectOption = {
  label: string;
  value: string;
};

export type SelectBoxProps = {
  option: (string | SelectOption)[];
  label?: string;
  icon?: React.ReactNode;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
};

/*Login */
export type Usuario = {
  email: string;
  password: string;
};

export type ResetStep = "email" | "code" | "password";

export type ResetRequestBody = Record<string, string>;

export type ResetResponse = {
  message?: string;
  error?: string;
};
