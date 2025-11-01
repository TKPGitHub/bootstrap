import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { v4 as uuidv4 } from 'uuid';
import ComponentPalette from './ComponentPalette';
import FormComponent from './FormComponent';
import PropertyEditor from './PropertyEditor';
import type { FormComponent as FormComponentType, DragItem } from '../types/FormTypes';
import './FormBuilder.css';

export default function FormBuilder() {
  const [components, setComponents] = useState<FormComponentType[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const selectedComponent = components.find((c) => c.id === selectedId) || null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeData = active.data.current as DragItem;

    // Adding new component from palette
    if (activeData.isNew) {
      const newComponent: FormComponentType = {
        id: uuidv4(),
        type: activeData.type,
        label: `${activeData.type.charAt(0).toUpperCase() + activeData.type.slice(1)} Field`,
        placeholder: `Enter ${activeData.type}...`,
        required: false,
        ...(activeData.type === 'select' || activeData.type === 'radio'
          ? { options: ['Option 1', 'Option 2', 'Option 3'] }
          : {}),
      };

      if (over.id === 'dropzone') {
        setComponents([...components, newComponent]);
      } else {
        const overIndex = components.findIndex((c) => c.id === over.id);
        const newComponents = [...components];
        newComponents.splice(overIndex + 1, 0, newComponent);
        setComponents(newComponents);
      }

      setSelectedId(newComponent.id);
      return;
    }

    // Reordering existing components
    if (active.id !== over.id) {
      const oldIndex = components.findIndex((c) => c.id === active.id);
      const newIndex = components.findIndex((c) => c.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        setComponents(arrayMove(components, oldIndex, newIndex));
      }
    }
  };

  const handleUpdateComponent = (updates: Partial<FormComponentType>) => {
    if (!selectedId) return;

    setComponents(
      components.map((comp) =>
        comp.id === selectedId ? { ...comp, ...updates } : comp
      )
    );
  };

  const handleDeleteComponent = (id: string) => {
    setComponents(components.filter((c) => c.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const handleExportJSON = () => {
    const formDesign = {
      title: 'My Form',
      description: 'Form created with Form Builder',
      components,
    };
    const dataStr = JSON.stringify(formDesign, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'form-design.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearForm = () => {
    if (confirm('Are you sure you want to clear the entire form?')) {
      setComponents([]);
      setSelectedId(null);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="form-builder">
        <div className="form-builder-sidebar">
          <ComponentPalette />
        </div>

        <div className="form-builder-canvas">
          <div className="canvas-header">
            <h2>Form Canvas</h2>
            <div className="canvas-actions">
              <button onClick={handleExportJSON} className="action-button">
                Export JSON
              </button>
              <button onClick={handleClearForm} className="action-button danger">
                Clear All
              </button>
            </div>
          </div>

          <SortableContext
            items={components.map((c) => c.id)}
            strategy={verticalListSortingStrategy}
          >
            <div
              className={`drop-zone ${components.length === 0 ? 'empty' : ''}`}
              id="dropzone"
            >
              {components.length === 0 ? (
                <div className="empty-state">
                  <p>Drag components here to start building your form</p>
                </div>
              ) : (
                components.map((component) => (
                  <FormComponent
                    key={component.id}
                    component={component}
                    isSelected={component.id === selectedId}
                    onSelect={() => setSelectedId(component.id)}
                    onDelete={() => handleDeleteComponent(component.id)}
                  />
                ))
              )}
            </div>
          </SortableContext>
        </div>

        <div className="form-builder-properties">
          <PropertyEditor
            component={selectedComponent}
            onUpdate={handleUpdateComponent}
          />
        </div>
      </div>

      <DragOverlay>
        {activeId ? (
          <div className="drag-overlay">
            Dragging component...
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
