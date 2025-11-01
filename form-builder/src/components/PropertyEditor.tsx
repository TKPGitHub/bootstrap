import type { FormComponent } from '../types/FormTypes';
import './PropertyEditor.css';

interface PropertyEditorProps {
  component: FormComponent | null;
  onUpdate: (updates: Partial<FormComponent>) => void;
}

export default function PropertyEditor({ component, onUpdate }: PropertyEditorProps) {
  if (!component) {
    return (
      <div className="property-editor">
        <div className="no-selection">
          <p>Select a component to edit its properties</p>
        </div>
      </div>
    );
  }

  const handleOptionsChange = (value: string) => {
    const options = value.split('\n').filter((opt) => opt.trim() !== '');
    onUpdate({ options });
  };

  const showOptions = component.type === 'select' || component.type === 'radio';

  return (
    <div className="property-editor">
      <h3>Properties</h3>

      <div className="property-section">
        <label className="property-label">
          Label
          <input
            type="text"
            value={component.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            className="property-input"
          />
        </label>
      </div>

      {component.type !== 'button' && (
        <>
          <div className="property-section">
            <label className="property-label">
              Placeholder
              <input
                type="text"
                value={component.placeholder || ''}
                onChange={(e) => onUpdate({ placeholder: e.target.value })}
                className="property-input"
              />
            </label>
          </div>

          <div className="property-section">
            <label className="property-checkbox">
              <input
                type="checkbox"
                checked={component.required || false}
                onChange={(e) => onUpdate({ required: e.target.checked })}
              />
              <span>Required</span>
            </label>
          </div>
        </>
      )}

      {showOptions && (
        <div className="property-section">
          <label className="property-label">
            Options (one per line)
            <textarea
              value={component.options?.join('\n') || ''}
              onChange={(e) => handleOptionsChange(e.target.value)}
              className="property-textarea"
              rows={5}
              placeholder="Option 1&#10;Option 2&#10;Option 3"
            />
          </label>
        </div>
      )}

      {(component.type === 'text' || component.type === 'textarea') && (
        <div className="property-section">
          <h4>Validation</h4>
          <label className="property-label">
            Min Length
            <input
              type="number"
              value={component.validation?.minLength || ''}
              onChange={(e) =>
                onUpdate({
                  validation: {
                    ...component.validation,
                    minLength: e.target.value ? parseInt(e.target.value) : undefined,
                  },
                })
              }
              className="property-input"
              min="0"
            />
          </label>
          <label className="property-label">
            Max Length
            <input
              type="number"
              value={component.validation?.maxLength || ''}
              onChange={(e) =>
                onUpdate({
                  validation: {
                    ...component.validation,
                    maxLength: e.target.value ? parseInt(e.target.value) : undefined,
                  },
                })
              }
              className="property-input"
              min="0"
            />
          </label>
        </div>
      )}

      {component.type === 'number' && (
        <div className="property-section">
          <h4>Validation</h4>
          <label className="property-label">
            Min Value
            <input
              type="number"
              value={component.validation?.min ?? ''}
              onChange={(e) =>
                onUpdate({
                  validation: {
                    ...component.validation,
                    min: e.target.value ? parseFloat(e.target.value) : undefined,
                  },
                })
              }
              className="property-input"
            />
          </label>
          <label className="property-label">
            Max Value
            <input
              type="number"
              value={component.validation?.max ?? ''}
              onChange={(e) =>
                onUpdate({
                  validation: {
                    ...component.validation,
                    max: e.target.value ? parseFloat(e.target.value) : undefined,
                  },
                })
              }
              className="property-input"
            />
          </label>
        </div>
      )}

      <div className="component-id">
        <small>ID: {component.id}</small>
      </div>
    </div>
  );
}
