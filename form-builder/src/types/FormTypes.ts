export type FormComponentType =
  | 'text'
  | 'email'
  | 'number'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'date'
  | 'button';

export interface FormComponent {
  id: string;
  type: FormComponentType;
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[]; // For select and radio
  defaultValue?: string | number | boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    minLength?: number;
    maxLength?: number;
  };
}

export interface FormDesign {
  components: FormComponent[];
  title: string;
  description?: string;
}

export interface DragItem {
  type: FormComponentType;
  isNew: boolean;
  id?: string;
  index?: number;
}
