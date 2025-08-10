import React, { useState } from 'react';
import { 
  TextField, 
  Checkbox, 
  FormControlLabel, 
  FormControl, 
  RadioGroup, 
  Radio, 
  Select, 
  MenuItem, 
  InputLabel,
  FormHelperText,
  Typography,
  Box
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import type { FormField, Option } from '../redux/formBuilderSlice';

interface FormFieldComponentProps {
  field: FormField;
  value: any;
  onChange: (value: any) => void;
  error?: string;
  disabled?: boolean;
}

export const FormFieldComponent: React.FC<FormFieldComponentProps> = ({ 
  field, 
  value, 
  onChange, 
  error,
  disabled = false
}) => {
  // For fields with options, if no value is set, use the first option as default
  const [localValue, setLocalValue] = useState<any>(
    value !== undefined ? value : (field.defaultValue || '')
  );
  
  const handleChange = (newValue: any) => {
    setLocalValue(newValue);
    onChange(newValue);
  };
  
  const commonProps = {
    fullWidth: true,
    margin: 'normal' as const,
    required: field.required,
    disabled,
    error: !!error,
    helperText: error || '',
    sx: {
      mb: 2,
      '& .MuiOutlinedInput-root': {
        borderRadius: 2,
      },
      '& .MuiInputLabel-root': {
        fontSize: '1rem',
      }
    }
  };
  
  switch (field.type) {
    case 'text':
      return (
        <TextField
          {...commonProps}
          label={field.label}
          value={localValue}
          onChange={(e) => handleChange(e.target.value)}
        />
      );
      
    case 'number':
      return (
        <TextField
          {...commonProps}
          label={field.label}
          type="number"
          value={localValue}
          onChange={(e) => handleChange(e.target.value ? Number(e.target.value) : '')}
        />
      );
      
    case 'textarea':
      return (
        <TextField
          {...commonProps}
          label={field.label}
          multiline
          minRows={4}
          value={localValue}
          onChange={(e) => handleChange(e.target.value)}
        />
      );
      
    case 'select':
      return (
        <FormControl 
          fullWidth 
          margin="normal" 
          required={field.required}
          error={!!error}
          disabled={disabled}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
            },
            '& .MuiInputLabel-root': {
              fontSize: '1rem',
            }
          }}
        >
          <InputLabel>{field.label}</InputLabel>
          <Select
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            label={field.label}
          >
            {field.options?.map((option: Option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
      );
      
    case 'radio':
      return (
        <Box sx={{ mb: 2, width: '100%' }}>
          <Typography 
            variant="body1" 
            component="label"
            sx={{ 
              fontSize: '1rem',
              fontWeight: 500,
              color: 'text.primary',
              mb: 1.5,
              display: 'block'
            }}
          >
            {field.label}
            {field.required && (
              <Typography component="span" color="error.main" sx={{ ml: 0.5 }}>
                *
              </Typography>
            )}
          </Typography>
          
          <RadioGroup
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            sx={{ 
              ml: 0,
              gap: 1
            }}
          >
            {field.options?.map((option: Option) => (
              <FormControlLabel 
                key={option.value} 
                value={option.value} 
                control={
                  <Radio 
                    size="small"
                    sx={{ 
                      alignSelf: 'flex-start',
                      mt: -0.5 // Align radio with text baseline
                    }}
                  />
                } 
                label={
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      fontSize: '0.95rem',
                      lineHeight: 1.4,
                      color: 'text.primary'
                    }}
                  >
                    {option.label}
                  </Typography>
                }
                sx={{
                  alignItems: 'flex-start',
                  ml: 0,
                  mr: 0,
                  '& .MuiFormControlLabel-label': {
                    paddingLeft: 1
                  }
                }}
              />
            ))}
          </RadioGroup>
          
          {error && (
            <FormHelperText error sx={{ ml: 0, mt: 1 }}>
              {error}
            </FormHelperText>
          )}
        </Box>
      );
      
    case 'checkbox':
      // Handle single checkbox only
      return (
        <Box sx={{ mb: 2, width: '100%' }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={!!localValue}
                onChange={(e) => handleChange(e.target.checked)}
                size="small"
                sx={{ 
                  alignSelf: 'flex-start',
                  mt: -0.5 // Align checkbox with text baseline
                }}
              />
            }
            label={
              <Typography 
                variant="body1" 
                sx={{ 
                  fontSize: '1rem',
                  lineHeight: 1.4,
                  color: field.required ? 'text.primary' : 'text.primary'
                }}
              >
                {field.label}
                {field.required && (
                  <Typography component="span" color="error.main" sx={{ ml: 0.5 }}>
                    *
                  </Typography>
                )}
              </Typography>
            }
            sx={{ 
              alignItems: 'flex-start',
              ml: 0,
              mr: 0,
              width: '100%',
              '& .MuiFormControlLabel-label': {
                paddingLeft: 1,
                width: '100%'
              }
            }}
          />
          {error && (
            <FormHelperText error sx={{ ml: 4, mt: 0.5 }}>
              {error}
            </FormHelperText>
          )}
        </Box>
      );
      
    case 'date':
      return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Box sx={{ mb: 2, width: '100%' }}>
            <DatePicker
              label={field.label}
              value={localValue ? new Date(localValue) : null}
              onChange={(date) => handleChange(date)}
              disabled={disabled}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: !!error,
                  helperText: error,
                  required: field.required,
                  sx: {
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '1rem',
                    }
                  }
                }
              }}
            />
          </Box>
        </LocalizationProvider>
      );
      
    default:
      return <div>Unsupported field type</div>;
  }
};
