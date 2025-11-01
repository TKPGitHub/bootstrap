import { useDraggable } from '@dnd-kit/core';
import type { FormComponentType } from '../types/FormTypes';
import './ComponentPalette.css';

interface PaletteItemProps {
  type: FormComponentType;
  label: string;
  icon: string;
}

function PaletteItem({ type, label, icon }: PaletteItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: {
      type,
      isNew: true,
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="palette-item"
    >
      <span className="palette-icon">{icon}</span>
      <span className="palette-label">{label}</span>
    </div>
  );
}

export default function ComponentPalette() {
  const components: Array<{ type: FormComponentType; label: string; icon: string }> = [
    { type: 'text', label: 'Text Input', icon: '📝' },
    { type: 'email', label: 'Email', icon: '📧' },
    { type: 'number', label: 'Number', icon: '🔢' },
    { type: 'textarea', label: 'Text Area', icon: '📄' },
    { type: 'select', label: 'Select', icon: '📋' },
    { type: 'checkbox', label: 'Checkbox', icon: '☑️' },
    { type: 'radio', label: 'Radio', icon: '🔘' },
    { type: 'date', label: 'Date', icon: '📅' },
    { type: 'button', label: 'Button', icon: '🔲' },
  ];

  return (
    <div className="component-palette">
      <h3>Form Components</h3>
      <div className="palette-grid">
        {components.map((component) => (
          <PaletteItem
            key={component.type}
            type={component.type}
            label={component.label}
            icon={component.icon}
          />
        ))}
      </div>
    </div>
  );
}
