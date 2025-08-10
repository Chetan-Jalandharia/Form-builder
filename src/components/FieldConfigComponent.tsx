import React, { useState } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  TextField, 
  FormControlLabel, 
  Checkbox, 
  Button, 
  IconButton,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  FormLabel,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Chip,
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import type { FormField, ValidationRule, Option } from '../redux/formBuilderSlice';

interface FieldConfigProps {
  field: FormField;
  availableFields: FormField[];
  onUpdate: (updatedField: FormField) => void;
  onDelete: (fieldId: string) => void;
}

export const FieldConfigComponent: React.FC<FieldConfigProps> = ({ 
  field, 
  availableFields, 
  onUpdate, 
  onDelete 
}) => {
  const [expandedSection, setExpandedSection] = useState<string | false>('basic');
  
  const handleBasicInfoChange = (property: keyof FormField, value: any) => {
    onUpdate({
      ...field,
      [property]: value,
    });
  };
  
  const handleOptionChange = (index: number, property: keyof Option, value: string) => {
    const updatedOptions = [...(field.options || [])];
    updatedOptions[index] = {
      ...updatedOptions[index],
      [property]: value,
    };
    
    onUpdate({
      ...field,
      options: updatedOptions,
    });
  };
  
  const addOption = () => {
    const updatedOptions = [...(field.options || []), { label: '', value: '' }];
    onUpdate({
      ...field,
      options: updatedOptions,
    });
  };
  
  const removeOption = (index: number) => {
    const updatedOptions = [...(field.options || [])];
    updatedOptions.splice(index, 1);
    
    onUpdate({
      ...field,
      options: updatedOptions,
    });
  };
  
  const handleValidationChange = (index: number, property: keyof ValidationRule, value: any) => {
    const updatedRules = [...field.validationRules];
    updatedRules[index] = {
      ...updatedRules[index],
      [property]: value,
    };
    
    onUpdate({
      ...field,
      validationRules: updatedRules,
    });
  };
  
  const addValidationRule = () => {
    const updatedRules = [...field.validationRules, { type: 'required' as const, message: 'This field is required' }];
    onUpdate({
      ...field,
      validationRules: updatedRules,
    });
  };
  
  const removeValidationRule = (index: number) => {
    const updatedRules = [...field.validationRules];
    updatedRules.splice(index, 1);
    
    onUpdate({
      ...field,
      validationRules: updatedRules,
    });
  };
  
  const handleDerivedFieldChange = (isDerived: boolean) => {
    if (isDerived && !field.derivedConfig) {
      onUpdate({
        ...field,
        isDerived,
        derivedConfig: {
          parentFields: [],
          formula: '',
        },
      });
    } else {
      onUpdate({
        ...field,
        isDerived,
      });
    }
  };
  
  const handleParentFieldsChange = (parentFieldIds: string[]) => {
    onUpdate({
      ...field,
      derivedConfig: {
        ...field.derivedConfig!,
        parentFields: parentFieldIds,
      },
    });
  };
  
  const handleFormulaChange = (formula: string) => {
    onUpdate({
      ...field,
      derivedConfig: {
        ...field.derivedConfig!,
        formula,
      },
    });
  };
  
  return (
    <Card 
      variant="outlined" 
      sx={{ 
        mb: 2, 
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: 3,
          transform: 'translateY(-2px)'
        },
        border: field.isDerived ? '2px solid #9c27b0' : undefined,
        borderRadius: 2,
        overflow: 'hidden'
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between', 
          alignItems: { xs: 'stretch', sm: 'flex-start' },
          gap: { xs: 2, sm: 0 },
          mb: 2 
        }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" sx={{ 
              mb: 1, 
              color: 'primary.main',
              fontSize: { xs: '1rem', md: '1.25rem' },
              wordBreak: 'break-word'
            }}>
              {field.label || 'New Field'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip 
                label={field.type}
                size="small"
                color="primary"
                variant="outlined"
              />
              {field.required && (
                <Chip 
                  label="Required"
                  size="small"
                  color="error"
                  variant="outlined"
                />
              )}
              {field.isDerived && (
                <Chip 
                  label="Derived"
                  size="small"
                  color="secondary"
                  variant="outlined"
                />
              )}
            </Box>
          </Box>
          <IconButton 
            onClick={() => onDelete(field.id)} 
            color="error"
            sx={{ 
              ml: { xs: 0, sm: 2 },
              alignSelf: { xs: 'flex-end', sm: 'flex-start' }
            }}
            title="Delete field"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
        
        <Accordion 
          expanded={expandedSection === 'basic'} 
          onChange={() => setExpandedSection(expandedSection === 'basic' ? false : 'basic')}
          sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" fontWeight="medium">Basic Information</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Field Label"
                value={field.label}
                onChange={(e) => handleBasicInfoChange('label', e.target.value)}
                variant="outlined"
                helperText="This is what users will see"
              />
              
              <TextField
                fullWidth
                label="Field Name"
                value={field.name}
                onChange={(e) => handleBasicInfoChange('name', e.target.value)}
                variant="outlined"
                helperText="Unique identifier for this field (used in formulas)"
              />
              
              <FormControl fullWidth variant="outlined">
                <InputLabel>Field Type</InputLabel>
                <Select
                  value={field.type}
                  onChange={(e) => handleBasicInfoChange('type', e.target.value)}
                  label="Field Type"
                  disabled={field.isDerived}
                >
                  <MenuItem value="text">Text Input</MenuItem>
                  <MenuItem value="number">Number Input</MenuItem>
                  <MenuItem value="textarea">Text Area</MenuItem>
                  <MenuItem value="select">Select Dropdown</MenuItem>
                  <MenuItem value="radio">Radio Buttons</MenuItem>
                  <MenuItem value="checkbox">Checkbox</MenuItem>
                  <MenuItem value="date">Date Picker</MenuItem>
                </Select>
              </FormControl>
              
              <TextField
                fullWidth
                label="Default Value"
                value={field.defaultValue || ''}
                onChange={(e) => handleBasicInfoChange('defaultValue', e.target.value)}
                variant="outlined"
                disabled={field.isDerived}
                helperText={field.isDerived ? "Default value is auto-calculated for derived fields" : "Optional initial value"}
              />
              
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.required}
                    onChange={(e) => handleBasicInfoChange('required', e.target.checked)}
                  />
                }
                label="Required Field"
              />
            </Stack>
          </AccordionDetails>
        </Accordion>
        
        {(field.type === 'select' || field.type === 'radio') && (
          <Accordion 
            expanded={expandedSection === 'options'} 
            onChange={() => setExpandedSection(expandedSection === 'options' ? false : 'options')}
            sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight="medium">Options ({field.options?.length || 0})</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                {field.options?.map((option, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex', 
                    alignItems: 'flex-end', 
                    gap: 1,
                    p: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    backgroundColor: 'grey.50'
                  }}>
                    <TextField
                      label="Label"
                      value={option.label}
                      onChange={(e) => handleOptionChange(index, 'label', e.target.value)}
                      size="small"
                      sx={{ flex: 1 }}
                    />
                    <TextField
                      label="Value"
                      value={option.value}
                      onChange={(e) => handleOptionChange(index, 'value', e.target.value)}
                      size="small"
                      sx={{ flex: 1 }}
                    />
                    <IconButton 
                      onClick={() => removeOption(index)} 
                      color="error" 
                      size="small"
                      title="Remove option"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
                <Button 
                  onClick={addOption} 
                  variant="outlined" 
                  size="small" 
                  startIcon={<ExpandMoreIcon />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Add Option
                </Button>
              </Stack>
            </AccordionDetails>
          </Accordion>
        )}
        
        <Accordion 
          expanded={expandedSection === 'validation'} 
          onChange={() => setExpandedSection(expandedSection === 'validation' ? false : 'validation')}
          sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" fontWeight="medium">
              Validation Rules ({field.validationRules.length})
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={3}>
              {field.validationRules.map((rule, index) => (
                <Box key={index} sx={{ 
                  p: 2, 
                  border: '1px solid', 
                  borderColor: 'divider', 
                  borderRadius: 1,
                  backgroundColor: 'grey.50'
                }}>
                  <Stack spacing={2}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Rule Type</InputLabel>
                      <Select
                        value={rule.type}
                        onChange={(e) => handleValidationChange(index, 'type', e.target.value)}
                        label="Rule Type"
                      >
                        <MenuItem value="required">Required</MenuItem>
                        <MenuItem value="minLength">Minimum Length</MenuItem>
                        <MenuItem value="maxLength">Maximum Length</MenuItem>
                        <MenuItem value="email">Email Format</MenuItem>
                        <MenuItem value="password">Password Format</MenuItem>
                        <MenuItem value="custom">Custom</MenuItem>
                      </Select>
                    </FormControl>
                    
                    {(rule.type === 'minLength' || rule.type === 'maxLength') && (
                      <TextField
                        fullWidth
                        label="Length Value"
                        type="number"
                        value={rule.value || ''}
                        onChange={(e) => handleValidationChange(index, 'value', Number(e.target.value))}
                        size="small"
                      />
                    )}
                    
                    <TextField
                      fullWidth
                      label="Error Message"
                      value={rule.message}
                      onChange={(e) => handleValidationChange(index, 'message', e.target.value)}
                      size="small"
                      multiline
                      rows={2}
                    />
                    
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <IconButton 
                        onClick={() => removeValidationRule(index)} 
                        color="error" 
                        size="small"
                        title="Remove rule"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Stack>
                  {index < field.validationRules.length - 1 && <Divider sx={{ my: 1 }} />}
                </Box>
              ))}
              <Button 
                onClick={addValidationRule} 
                variant="outlined" 
                size="small"
                startIcon={<ExpandMoreIcon />}
                sx={{ alignSelf: 'flex-start' }}
              >
                Add Validation Rule
              </Button>
            </Stack>
          </AccordionDetails>
        </Accordion>
        
        <Accordion 
          expanded={expandedSection === 'derived'} 
          onChange={() => setExpandedSection(expandedSection === 'derived' ? false : 'derived')}
          sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" fontWeight="medium">Derived Field Configuration</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={3}>
              <Alert severity="info" sx={{ mb: 2 }}>
                Derived fields automatically calculate their values based on other fields in the form.
              </Alert>
              
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.isDerived}
                    onChange={(e) => handleDerivedFieldChange(e.target.checked)}
                  />
                }
                label="This is a derived field"
              />
              
              {field.isDerived && (
                <>
                  <FormControl fullWidth>
                    <FormLabel sx={{ mb: 1 }}>Parent Fields</FormLabel>
                    <Select
                      multiple
                      value={field.derivedConfig?.parentFields || []}
                      onChange={(e) => handleParentFieldsChange(e.target.value as string[])}
                      renderValue={(selected) => {
                        const selectedFields = availableFields
                          .filter(f => selected.includes(f.id))
                          .map(f => f.label)
                          .join(', ');
                        return selectedFields;
                      }}
                    >
                      {availableFields
                        .filter(f => f.id !== field.id && !f.isDerived)
                        .map((f) => (
                          <MenuItem key={f.id} value={f.id}>
                            <Checkbox checked={(field.derivedConfig?.parentFields || []).indexOf(f.id) > -1} />
                            <Box sx={{ ml: 1 }}>
                              <Typography>{f.label}</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {f.name} ({f.type})
                              </Typography>
                            </Box>
                          </MenuItem>
                        ))
                      }
                    </Select>
                  </FormControl>
                  
                  <TextField
                    fullWidth
                    label="Formula"
                    multiline
                    rows={4}
                    value={field.derivedConfig?.formula || ''}
                    onChange={(e) => handleFormulaChange(e.target.value)}
                    helperText="Enter a formula using parent field names. Example: calculateAge(birthDate)"
                    placeholder="Enter your formula here..."
                  />
                  
                  <Alert severity="warning">
                    <Typography variant="body2" gutterBottom>
                      Available functions:
                    </Typography>
                    <Typography variant="caption" component="div">
                      • <strong>calculateAge(dateField)</strong> - Calculate age from birthdate<br/>
                      • <strong>concat(field1, field2)</strong> - Concatenate text values<br/>
                      • <strong>add(field1, field2)</strong> - Add numeric values<br/>
                      • <strong>subtract(field1, field2)</strong> - Subtract numeric values<br/>
                      • <strong>multiply(field1, field2)</strong> - Multiply numeric values<br/>
                      • <strong>divide(field1, field2)</strong> - Divide numeric values
                    </Typography>
                  </Alert>
                </>
              )}
            </Stack>
          </AccordionDetails>
        </Accordion>
      </CardContent>
    </Card>
  );
};
