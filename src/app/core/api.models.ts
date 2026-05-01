export type EntityKey =
  | 'products'
  | 'categories'
  | 'subcategories'
  | 'orders'
  | 'customers'
  | 'providers'
  | 'users';

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'date'
  | 'textarea'
  | 'select'
  | 'multiselect';

export type EntityValue = string | number | number[] | null | undefined;

export interface EntityRecord {
  id?: number;
  [key: string]: EntityValue;
}

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  step?: string;
  optionsKey?: EntityKey;
  optionLabel?: string;
}

export interface EntityConfig {
  key: EntityKey;
  title: string;
  singular: string;
  endpoint: string;
  columns: string[];
  fields: FieldConfig[];
}

export type EntityStore = Partial<Record<EntityKey, EntityRecord[]>>;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest extends LoginRequest {
  name: string;
}

export interface JwtResponse {
  token: string;
  type: string;
  id: number;
  email: string;
}

export interface AuthSession {
  token: string;
  type: string;
  id: number;
  email: string;
}

export interface MessageResponse {
  message: string;
}

export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}
