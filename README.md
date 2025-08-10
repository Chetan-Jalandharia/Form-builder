# Form Builder Application

A dynamic form builder using React, TypeScript, Material UI, and Redux. This application allows users to create custom forms with various field types, validation rules, and derived fields.

## Features

- **Create dynamic forms** with customizable fields and validations
- **Preview forms** to see how they behave for end users
- **View saved forms** in a list
- **Store form configurations** in localStorage
- **Support for derived fields** that compute values based on other fields

## Field Types

- Text
- Number
- Textarea
- Select
- Radio
- Checkbox
- Date

## Validation Rules

- Required fields
- Minimum/maximum length
- Email format
- Custom password rules

## Pages

- **/create** - Build forms by adding and configuring fields
- **/preview** - Interact with forms as an end user
- **/myforms** - View all saved forms

## Technologies Used

- React 19
- TypeScript
- Redux Toolkit
- Material UI (MUI)
- React Router
- localStorage for persistence

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

## How to Use

### Creating a Form

1. Navigate to the Create page
2. Click "Add Field" to add a new field
3. Configure field properties including:
   - Label
   - Field type
   - Required/optional
   - Validation rules
4. For derived fields, select parent fields and define a formula
5. Save your form with a name

### Previewing a Form

1. Click "Preview" to see how your form will appear to users
2. Test the validation by submitting the form
3. Observe how derived fields update as you change parent field values

### Managing Forms

1. Go to "My Forms" to see all saved forms
2. Click on a form to preview it
3. Delete forms you no longer need

## Implementation Details

- Forms and field configurations are stored in Redux state
- All data is persisted in localStorage
- The app uses Material UI components for consistent styling
- Validation is implemented with custom logic
- Derived fields are calculated using a formula evaluator utility
