import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Export state type for TypeScript

export type ValidationRule = {
  type: 'required' | 'minLength' | 'maxLength' | 'email' | 'password' | 'custom';
  value?: any;
  message: string;
};

export type Option = {
  label: string;
  value: string;
};

export type DerivedFieldConfig = {
  parentFields: string[];
  formula: string;
};

export type FormField = {
  id: string;
  type: 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';
  label: string;
  name: string;
  required: boolean;
  defaultValue: any;
  options?: Option[];
  validationRules: ValidationRule[];
  isDerived: boolean;
  derivedConfig?: DerivedFieldConfig;
};

export type Form = {
  id: string;
  name: string;
  createdAt: string;
  fields: FormField[];
};

export interface FormBuilderState {
  forms: Form[];
  currentForm: Form | null;
  currentFormMode: 'create' | 'preview';
}

const initialState: FormBuilderState = {
  forms: [],
  currentForm: null,
  currentFormMode: 'create',
};

// Load forms from localStorage on initialization
const loadFormsFromStorage = (): Form[] => {
  try {
    const storedForms = localStorage.getItem('forms');
    return storedForms ? JSON.parse(storedForms) : [];
  } catch (error) {
    console.error('Error loading forms from localStorage:', error);
    return [];
  }
};

// Initialize state with stored forms
const preloadedState: FormBuilderState = {
  ...initialState,
  forms: loadFormsFromStorage(),
};

export const formBuilderSlice = createSlice({
  name: 'formBuilder',
  initialState: preloadedState,
  reducers: {
    // Create a new form
    createForm: (state) => {
      state.currentForm = {
        id: uuidv4(),
        name: '',
        createdAt: new Date().toISOString(),
        fields: [],
      };
      state.currentFormMode = 'create';
    },
    
    // Set form name
    setFormName: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        state.currentForm.name = action.payload;
      }
    },
    
    // Add field to current form
    addField: (state, action: PayloadAction<Omit<FormField, 'id'>>) => {
      if (state.currentForm) {
        const newField = {
          ...action.payload,
          id: uuidv4(),
        };
        state.currentForm.fields.push(newField);
      }
    },
    
    // Update field in current form
    updateField: (state, action: PayloadAction<FormField>) => {
      if (state.currentForm) {
        const index = state.currentForm.fields.findIndex(field => field.id === action.payload.id);
        if (index !== -1) {
          state.currentForm.fields[index] = action.payload;
        }
      }
    },
    
    // Delete field from current form
    deleteField: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        state.currentForm.fields = state.currentForm.fields.filter(field => field.id !== action.payload);
      }
    },
    
    // Reorder fields in current form
    reorderFields: (state, action: PayloadAction<{ sourceIndex: number; destinationIndex: number }>) => {
      if (state.currentForm) {
        const { sourceIndex, destinationIndex } = action.payload;
        const [movedField] = state.currentForm.fields.splice(sourceIndex, 1);
        state.currentForm.fields.splice(destinationIndex, 0, movedField);
      }
    },
    
    // Save current form
    saveForm: (state) => {
      if (state.currentForm) {
        const formToSave = { ...state.currentForm, createdAt: new Date().toISOString() };
        
        // Check if form already exists (editing an existing form)
        const existingFormIndex = state.forms.findIndex(form => form.id === formToSave.id);
        
        if (existingFormIndex !== -1) {
          state.forms[existingFormIndex] = formToSave;
        } else {
          state.forms.push(formToSave);
        }
        
        // Save to localStorage
        try {
          localStorage.setItem('forms', JSON.stringify(state.forms));
        } catch (error) {
          console.error('Error saving forms to localStorage:', error);
        }
      }
    },
    
    // Load form for preview or editing
    loadForm: (state, action: PayloadAction<string>) => {
      const form = state.forms.find(form => form.id === action.payload);
      if (form) {
        state.currentForm = { ...form };
      }
    },
    
    // Set form mode (create or preview)
    setFormMode: (state, action: PayloadAction<'create' | 'preview'>) => {
      state.currentFormMode = action.payload;
    },
    
    // Delete a form
    deleteForm: (state, action: PayloadAction<string>) => {
      state.forms = state.forms.filter(form => form.id !== action.payload);
      
      // Update localStorage
      try {
        localStorage.setItem('forms', JSON.stringify(state.forms));
      } catch (error) {
        console.error('Error saving forms to localStorage:', error);
      }
    },
  },
});

export const {
  createForm,
  setFormName,
  addField,
  updateField,
  deleteField,
  reorderFields,
  saveForm,
  loadForm,
  setFormMode,
  deleteForm,
} = formBuilderSlice.actions;

export default formBuilderSlice.reducer;
