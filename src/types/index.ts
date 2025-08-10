import type { FormField, ValidationRule, Option } from '../redux/formBuilderSlice';
export type { FormField, ValidationRule, Option };

// Types for react-beautiful-dnd
export interface DroppableProvided {
  innerRef: React.RefCallback<HTMLElement>;
  droppableProps: {
    [key: string]: any;
  };
  placeholder?: React.ReactElement<HTMLElement> | null;
}

export interface DraggableProvided {
  innerRef: React.RefCallback<HTMLElement>;
  draggableProps: {
    [key: string]: any;
  };
  dragHandleProps: {
    [key: string]: any;
  } | null;
}

export interface DragDropResult {
  destination?: {
    droppableId: string;
    index: number;
  };
  source: {
    droppableId: string;
    index: number;
  };
  draggableId: string;
}
