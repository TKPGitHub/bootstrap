import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { FormComponent as FormComponentType } from '../types/FormTypes';
import './FormComponent.css';

interface FormComponentProps {
  component: FormComponentType;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export default function FormComponent({
  component,
  isSelected,
  onSelect,
  onDelete,
}: FormComponentProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: component.id,
    data: {
      type: component.type,
      isNew: false,
      id: component.id,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const renderInput = () => {
    switch (component.type) {
      case 'text':
      case 'email':
      case 'number':
      case 'date':
        return (
          <input
            type={component.type}
            placeholder={component.placeholder}
            required={component.required}
            disabled
            className="form-input"
          />
        );
      case 'textarea':
        return (
          <textarea
            placeholder={component.placeholder}
            required={component.required}
            disabled
            className="form-input"
            rows={4}
          />
        );
      case 'select':
        return (
          <select disabled className="form-input" required={component.required}>
            <option value="">Select an option...</option>
            {component.options?.map((option, idx) => (
              <option key={idx} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      case 'checkbox':
        return (
          <div className="checkbox-wrapper">
            <input
              type="checkbox"
              disabled
              required={component.required}
              id={`cb-${component.id}`}
            />
            <label htmlFor={`cb-${component.id}`}>{component.placeholder || 'Checkbox option'}</label>
          </div>
        );
      case 'radio':
        return (
          <div className="radio-group">
            {component.options?.map((option, idx) => (
              <div key={idx} className="radio-wrapper">
                <input
                  type="radio"
                  name={component.id}
                  value={option}
                  disabled
                  id={`radio-${component.id}-${idx}`}
                />
                <label htmlFor={`radio-${component.id}-${idx}`}>{option}</label>
              </div>
            ))}
          </div>
        );
      case 'button':
        return (
          <button type="button" disabled className="form-button">
            {component.label}
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`form-component ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      <div className="form-component-header" {...listeners}>
        <span className="drag-handle">⋮⋮</span>
        <span className="component-type">{component.type}</span>
        <button
          className="delete-button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          ✕
        </button>
      </div>
      <div className="form-component-body">
        <label className="form-label">
          {component.label}
          {component.required && <span className="required">*</span>}
        </label>
        {renderInput()}
      </div>
    </div>
  );
}
