import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  Button,
  Paper,
  Stack,
  Alert,
  Chip,
  LinearProgress,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { FormFieldComponent } from '../components/FormFieldComponent';
import { validateField } from '../utils/validation';
import { evaluateDerivedField } from '../utils/formulaEvaluator';

export const FormPreviewPage: React.FC = () => {
  // const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentForm = useSelector((state: any) => state.formBuilder.currentForm);
  
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Calculate completion percentage
  const requiredFields = currentForm?.fields.filter((field: any) => field.required && !field.isDerived) || [];
  const requiredFieldsCompleted = requiredFields.filter((field: any) => {
    const value = formValues[field.name];
    return value !== '' && value !== undefined && value !== null;
  }).length;
  
  const completionPercentage = requiredFields.length > 0 
    ? Math.round((requiredFieldsCompleted / requiredFields.length) * 100)
    : 100;
  
  // Initialize form values with default values from fields
  useEffect(() => {
    if (currentForm) {
      const initialValues: Record<string, any> = {};
      currentForm.fields.forEach((field: any) => {
        if (!field.isDerived) {
          initialValues[field.name] = field.defaultValue || '';
        }
      });
      setFormValues(initialValues);
    }
  }, [currentForm]);
  
  // Update derived fields whenever their parent field values change
  useEffect(() => {
    if (!currentForm) return;
    
    const updatedValues = { ...formValues };
    let hasChanges = false;
    
    // Process derived fields
    currentForm.fields.forEach((field: any) => {
      if (field.isDerived && field.derivedConfig) {
        const { parentFields, formula } = field.derivedConfig;
        
        // Collect parent field values
        const parentValues: Record<string, any> = {};
        parentFields.forEach((parentId: string) => {
          const parentField = currentForm.fields.find((f: any) => f.id === parentId);
          if (parentField) {
            parentValues[parentField.name] = formValues[parentField.name];
          }
        });
        
        // Skip evaluation if any parent value is missing
        const hasAllParentValues = parentFields.every((parentId: string) => {
          const parentField = currentForm.fields.find((f: any) => f.id === parentId);
          return parentField && formValues[parentField.name] !== undefined;
        });
        
        if (hasAllParentValues) {
          // Evaluate the formula
          const derivedValue = evaluateDerivedField(formula, parentValues);
          
          // Update only if value has changed
          if (updatedValues[field.name] !== derivedValue) {
            updatedValues[field.name] = derivedValue;
            hasChanges = true;
          }
        }
      }
    });
    
    // Update state if any derived values changed
    if (hasChanges) {
      setFormValues(updatedValues);
    }
  }, [formValues, currentForm]);
  
  // Handle field change
  const handleFieldChange = (fieldName: string, value: any) => {
    setFormValues(prev => ({
      ...prev,
      [fieldName]: value,
    }));
    
    // Validate field if form was already submitted
    if (isSubmitted) {
      const field = currentForm!.fields.find((f: any) => f.name === fieldName);
      if (field) {
        const error = validateField(value, field);
        setFormErrors(prev => ({
          ...prev,
          [fieldName]: error,
        }));
      }
    }
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentForm) return;
    
    setIsSubmitting(true);
    
    // Validate all fields
    const errors: Record<string, string> = {};
    let hasErrors = false;
    
    currentForm.fields.forEach((field: any) => {
      const error = validateField(formValues[field.name], field);
      if (error) {
        errors[field.name] = error;
        hasErrors = true;
      }
    });
    
    setFormErrors(errors);
    setIsSubmitted(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    
    if (!hasErrors) {
      setSubmitSuccess(true);
      console.log('Form submitted successfully:', formValues);
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    }
  };
  
  // Return to form builder
  const handleBackToBuilder = () => {
    navigate('/create');
  };
  
  // If no current form, show message
  if (!currentForm) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ 
          textAlign: 'center',
          py: 8,
          backgroundColor: 'background.paper',
          borderRadius: 2,
          boxShadow: 1
        }}>
          <Typography variant="h4" gutterBottom>
            No Form to Preview
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Please create or select a form first.
          </Typography>
          <Button 
            variant="contained"
            onClick={handleBackToBuilder}
          >
            Go to Form Builder
          </Button>
        </Box>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 3 } }}>
      {/* Header Section */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'stretch', sm: 'center' },
        gap: { xs: 2, sm: 3 },
        mb: { xs: 3, md: 4 },
        p: { xs: 2, sm: 3, md: 4 },
        backgroundColor: 'background.paper',
        borderRadius: 2,
        boxShadow: 1
      }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={handleBackToBuilder}
            sx={{ mb: 2 }}
            size="small"
          >
            Back to Editor
          </Button>
          <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
              color: 'primary.main',
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' },
              wordBreak: 'break-word'
            }}
          >
            {currentForm.name || 'Form Preview'}
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
          >
            Fill out the form below to test its functionality and validation
          </Typography>
        </Box>
        
        {/* Progress Section */}
        <Box sx={{ 
          minWidth: { sm: 200, md: 250 },
          width: { xs: '100%', sm: 'auto' }
        }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Completion Progress
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LinearProgress 
              variant="determinate" 
              value={completionPercentage} 
              sx={{ flex: 1, height: 8, borderRadius: 1 }}
              color={completionPercentage === 100 ? 'success' : 'primary'}
            />
            <Typography variant="body2" fontWeight="bold" sx={{ minWidth: 40 }}>
              {completionPercentage}%
            </Typography>
          </Box>
        </Box>
      </Box>
      
      {/* Form Stats */}
      <Box sx={{ 
        display: 'flex', 
        gap: { xs: 1, sm: 2 }, 
        mb: { xs: 2, md: 3 }, 
        flexWrap: 'wrap',
        justifyContent: { xs: 'center', sm: 'flex-start' }
      }}>
        <Chip 
          label={`${currentForm.fields.length} Fields`} 
          color="primary" 
          variant="outlined"
          size="small"
        />
        <Chip 
          label={`${currentForm.fields.filter((f: any) => f.required).length} Required`} 
          color="error" 
          variant="outlined"
          size="small"
        />
        <Chip 
          label={`${currentForm.fields.filter((f: any) => f.isDerived).length} Auto-calculated`} 
          color="secondary" 
          variant="outlined"
          size="small"
        />
      </Box>
      
      {/* Success Message */}
      {submitSuccess && (
        <Alert 
          severity="success" 
          sx={{ mb: { xs: 2, md: 3 } }}
          icon={<CheckCircleIcon />}
        >
          <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
            Form Submitted Successfully!
          </Typography>
          <Typography variant="body2">
            Your form data has been processed. Check the console for submitted values.
          </Typography>
        </Alert>
      )}
      
      {/* Form Container */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: { xs: 2, sm: 3, md: 4 }, 
          borderRadius: 2,
          maxWidth: '100%',
          overflow: 'hidden'
        }}
      >
        <form onSubmit={handleSubmit}>
          <Stack spacing={{ xs: 2, md: 3 }}>
            {currentForm.fields.map((field: any) => (
              <Box 
                key={field.id}
                sx={{
                  width: '100%',
                  minWidth: 0, // Prevents overflow
                  '& .MuiTextField-root': {
                    width: '100%'
                  },
                  '& .MuiFormControl-root': {
                    width: '100%'
                  }
                }}
              >
                <FormFieldComponent
                  field={field}
                  value={formValues[field.name]}
                  onChange={(value) => handleFieldChange(field.name, value)}
                  error={formErrors[field.name]}
                  disabled={field.isDerived}
                />
              </Box>
            ))}
            
            <Box sx={{ 
              pt: { xs: 2, md: 3 }, 
              borderTop: '1px solid', 
              borderColor: 'divider',
              mt: { xs: 2, md: 3 }
            }}>
              <Button 
                type="submit"
                variant="contained" 
                color="primary"
                fullWidth
                size="large"
                disabled={isSubmitting}
                sx={{ 
                  py: { xs: 1.5, md: 2 }, 
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  borderRadius: 2
                }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Form'}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};
