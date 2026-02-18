
/**
 * supported data types for the dynamic fields
 */
export type FieldType = 'string' | 'number' | 'boolean';

/**
 * Interface representing a single field in the dynamic form
 */
export interface FormField {
  fieldName: string;
  type: FieldType;
  value: string | number | boolean;
}

/**
 * Interface for the payload sent to the mock API
 */
export interface FormPayload {
  fields: FormField[];
}
