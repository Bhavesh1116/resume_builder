import React from 'react';
import { useResume } from '../../store/useResume';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

type Props = {
  resumeState: ReturnType<typeof useResume>;
};

const SECTION_NAMES: Record<string, string> = {
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  languages: 'Languages',
  achievements: 'Achievements',
  hobbies: 'Hobbies',
  custom: 'Custom Section',
};

const SortableItem: React.FC<{ id: string }> = ({ id }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-3 p-3 bg-white border rounded-lg shadow-sm mb-2">
      <button {...attributes} {...listeners} className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing">
        <GripVertical size={18} />
      </button>
      <span className="font-medium text-gray-700">{SECTION_NAMES[id]}</span>
    </div>
  );
};

export const ReorderSections: React.FC<Props> = ({ resumeState }) => {
  const { data, updateSettings } = resumeState;
  const { sectionOrder } = data.settings;

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = sectionOrder.indexOf(active.id as string);
      const newIndex = sectionOrder.indexOf(over.id as string);
      
      updateSettings({
        sectionOrder: arrayMove(sectionOrder, oldIndex, newIndex),
      });
    }
  };

  return (
    <div className="p-4 bg-gray-50 rounded-xl border">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Reorder Sections</h3>
      <p className="text-xs text-gray-500 mb-4">Drag and drop to reorder how sections appear on your resume.</p>
      
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sectionOrder} strategy={verticalListSortingStrategy}>
          {sectionOrder.map((id) => (
            <SortableItem key={id} id={id as string} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};
