import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Button, 
  TextField, 
  Container, 
  Paper, 
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Chip,
  Fab,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PreviewIcon from '@mui/icons-material/Preview';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import SaveIcon from '@mui/icons-material/Save';

import { 
  addField, 
  updateField, 
  deleteField, 
  reorderFields, 
  setFormName, 
  saveForm,
  createForm,
} from '../redux/formBuilderSlice';
import type { FormField } from '../types';
import { FieldConfigComponent } from '../components/FieldConfigComponent';


export const FormBuilderPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentForm = useSelector((state: any) => state.formBuilder.currentForm);
  
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [newFieldType, setNewFieldType] = useState<FormField['type']>('text');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [saveError, setSaveError] = useState<string>('');
  
  // Handle adding a new field
  const handleAddField = () => {
    dispatch(addField({
      type: newFieldType,
      label: `New ${newFieldType.charAt(0).toUpperCase() + newFieldType.slice(1)} Field`,
      name: `field_${Date.now()}`,
      required: false,
      defaultValue: newFieldType === 'checkbox' ? false : '',
      options: ['select', 'radio'].includes(newFieldType) ? [{ label: 'Option 1', value: 'option1' }] : undefined,
      validationRules: [],
      isDerived: false,
    }));
    setShowAddDialog(false);
  };
  
  // Handle updating an existing field
  const handleUpdateField = (updatedField: FormField) => {
    dispatch(updateField(updatedField));
  };
  
  // Handle deleting a field
  const handleDeleteField = (fieldId: string) => {
    if (window.confirm('Are you sure you want to delete this field?')) {
      dispatch(deleteField(fieldId));
    }
  };
  
  // Handle form name change
  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setFormName(event.target.value));
    setSaveError('');
  };
  
  // Handle moving a field up
  const handleMoveUp = (index: number) => {
    if (index > 0) {
      dispatch(reorderFields({ sourceIndex: index, destinationIndex: index - 1 }));
    }
  };
  
  // Handle moving a field down
  const handleMoveDown = (index: number) => {
    if (currentForm && index < currentForm.fields.length - 1) {
      dispatch(reorderFields({ sourceIndex: index, destinationIndex: index + 1 }));
    }
  };
  
  // Handle saving the form
  const handleSaveForm = () => {
    if (!currentForm?.name?.trim()) {
      setSaveError('Form name is required');
      return;
    }
    
    if (currentForm.fields.length === 0) {
      setSaveError('Form must have at least one field');
      return;
    }
    
    dispatch(saveForm());
    setShowSaveDialog(false);
    setSaveError('');
  };
  
  // Handle previewing the form
  const handlePreviewForm = () => {
    if (!currentForm?.name?.trim()) {
      alert('Please save the form first by providing a form name');
      setShowSaveDialog(true);
      return;
    }
    // Navigate to preview page instead of changing Redux state
    navigate('/preview');
  };
  
  // Menu handlers
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  
  const getFieldTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      text: '#2196F3',
      number: '#4CAF50',
      textarea: '#FF9800',
      select: '#9C27B0',
      radio: '#F44336',
      checkbox: '#795548',
      date: '#607D8B'
    };
    return colors[type] || '#757575';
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
            No Form Selected
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Please create a new form or select an existing one from the My Forms page.
          </Typography>
          <Button 
            variant="contained" 
            size="large"
            startIcon={<AddIcon />}
            onClick={() => dispatch(createForm())}
          >
            Create New Form
          </Button>
        </Box>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header Section with Enhanced Design */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'stretch', md: 'flex-start' },
        gap: 3,
        mb: 4,
        p: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 3,
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          transform: 'scale(2) translate(-30%, -30%)',
          opacity: 0.1
        }
      }}>
        <Box sx={{ flex: 1, zIndex: 1 }}>
          <Typography variant="h3" gutterBottom sx={{ 
            fontWeight: 'bold', 
            fontSize: { xs: '1.8rem', md: '2.5rem' },
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            mb: 1
          }}>
            🚀 Form Builder
          </Typography>
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          minWidth: { sm: 'auto', md: '350px' },
          zIndex: 1
        }}>
          <Button 
            variant="contained" 
            color="secondary"
            startIcon={<SaveIcon />}
            onClick={() => setShowSaveDialog(true)}
            sx={{ 
              flex: 1,
              bgcolor: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              fontWeight: 'bold',
              py: 1.5,
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.3)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
              },
              transition: 'all 0.3s ease'
            }}
          >
          Save
          </Button>
          <Button 
            variant="outlined" 
            startIcon={<PreviewIcon />}
            onClick={handlePreviewForm}
            sx={{ 
              flex: 1,
              borderColor: 'rgba(255,255,255,0.5)',
              color: 'white',
              fontWeight: 'bold',
              py: 1.5,
              backdropFilter: 'blur(10px)',
              '&:hover': {
                borderColor: 'white',
                bgcolor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
              },
              transition: 'all 0.3s ease'
            }}
          >
        Preview
          </Button>
          <IconButton 
            onClick={handleMenuClick}
            sx={{ 
              alignSelf: 'center',
              color: 'white',
              bgcolor: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.3)',
                transform: 'rotate(90deg)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Box>
      
      {/* Form Configuration Section */}
      <Paper elevation={3} sx={{ 
        p: { xs: 2, sm: 3, md: 4 }, 
        mb: { xs: 3, md: 4 }, 
        borderRadius: 3,
        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)',
        border: '1px solid rgba(102, 126, 234, 0.1)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
          borderRadius: '50%',
          transform: 'translate(30px, -30px)'
        }
      }}>
        <Box sx={{ position: 'relative', zIndex: 1, minWidth: 0 }}>
          <Typography variant="h5" gutterBottom sx={{ 
            mb: { xs: 2, md: 3 }, 
            color: 'primary.main',
            fontWeight: 'bold',
            fontSize: { xs: '1.2rem', md: '1.5rem' },
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexWrap: 'wrap'
          }}>
            ⚙️ Form Configuration
          </Typography>
          <TextField
            label="Form Name"
            value={currentForm.name}
            onChange={handleNameChange}
            fullWidth
            variant="outlined"
            placeholder="Enter a descriptive name for your form"
            error={!!saveError && !currentForm.name}
            helperText={saveError && !currentForm.name ? saveError : 'Give your form a meaningful name'}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: 'primary.main',
                },
                '&.Mui-focused fieldset': {
                  borderWidth: '2px',
                },
              },
            }}
          />
        </Box>
      </Paper>
        
      {/* Form Stats */}
      <Box sx={{ 
        display: 'flex', 
        gap: { xs: 1, md: 2 }, 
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
          label={`${currentForm.fields.filter((f: FormField) => f.required).length} Required`} 
          color="error" 
          variant="outlined"
          size="small"
        />
        <Chip 
          label={`${currentForm.fields.filter((f: FormField) => f.isDerived).length} Derived`} 
          color="secondary" 
          variant="outlined"
          size="small"
        />
      </Box>
      
      {/* Fields Section */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 3 
        }}>
          <Typography variant="h6" sx={{ color: 'primary.main' }}>
            Form Fields
          </Typography>
          <Fab
            color="primary"
            aria-label="add field"
            size="medium"
            onClick={() => setShowAddDialog(true)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                transform: 'scale(1.1)',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              },
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
            }}
          >
            <AddIcon />
          </Fab>
        </Box>
        
        {saveError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {saveError}
          </Alert>
        )}
        
        <Box>
          {currentForm.fields.length === 0 ? (
            <Paper 
              elevation={0}
              sx={{ 
                p: 8, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, #f8f9ff 0%, #ffffff 100%)',
                border: '2px dashed #667eea',
                borderRadius: 3,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '200px',
                  height: '200px',
                  background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%'
                }
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography variant="h5" gutterBottom sx={{ 
                  fontWeight: 'bold', 
                  color: 'primary.main',
                  mb: 1
                }}>
                  🎨 Ready to Create?
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
                  Start building your form by adding fields. Mix and match different field types to create the perfect form for your needs.
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setShowAddDialog(true)}
                  size="large"
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    py: 1.5,
                    px: 4,
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  ✨ Add Your First Field
                </Button>
              </Box>
            </Paper>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {currentForm.fields.map((field: FormField, index: number) => (
                <Box key={field.id} sx={{ position: 'relative' }}>
                  {/* Field Order Controls */}
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1,
                    px: 1
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip 
                        label={`#${index + 1}`}
                        size="small"
                        sx={{ minWidth: 40 }}
                      />
                      <Chip 
                        label={field.type}
                        size="small"
                        sx={{ 
                          backgroundColor: getFieldTypeColor(field.type),
                          color: 'white',
                          fontWeight: 'bold'
                        }}
                      />
                      {field.isDerived && (
                        <Chip 
                          label="Derived"
                          size="small"
                          color="secondary"
                        />
                      )}
                      {field.required && (
                        <Chip 
                          label="Required"
                          size="small"
                          color="error"
                        />
                      )}
                    </Box>
                    
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {index > 0 && (
                        <IconButton 
                          size="small" 
                          onClick={() => handleMoveUp(index)}
                          color="primary"
                          title="Move up"
                        >
                          <ArrowUpwardIcon fontSize="small" />
                        </IconButton>
                      )}
                      {index < currentForm.fields.length - 1 && (
                        <IconButton 
                          size="small" 
                          onClick={() => handleMoveDown(index)}
                          color="primary"
                          title="Move down"
                        >
                          <ArrowDownwardIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </Box>
                  
                  <FieldConfigComponent
                    field={field}
                    availableFields={currentForm.fields}
                    onUpdate={handleUpdateField}
                    onDelete={handleDeleteField}
                  />
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>
      
      {/* Add Field Dialog */}
      <Dialog 
        open={showAddDialog} 
        onClose={() => setShowAddDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h6">Add New Field</Typography>
          <Typography variant="body2" color="text.secondary">
            Choose the type of field you want to add to your form
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            select
            label="Field Type"
            value={newFieldType}
            onChange={(e) => setNewFieldType(e.target.value as FormField['type'])}
            fullWidth
            variant="outlined"
            SelectProps={{
              native: false,
            }}
          >
            <MenuItem value="text">
              <Box>
                <Typography variant="body1">Text Input</Typography>
                <Typography variant="caption" color="text.secondary">
                  Single line text field
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem value="number">
              <Box>
                <Typography variant="body1">Number Input</Typography>
                <Typography variant="caption" color="text.secondary">
                  Numeric input with validation
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem value="textarea">
              <Box>
                <Typography variant="body1">Text Area</Typography>
                <Typography variant="caption" color="text.secondary">
                  Multi-line text input
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem value="select">
              <Box>
                <Typography variant="body1">Select Dropdown</Typography>
                <Typography variant="caption" color="text.secondary">
                  Dropdown with predefined options
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem value="radio">
              <Box>
                <Typography variant="body1">Radio Buttons</Typography>
                <Typography variant="caption" color="text.secondary">
                  Single choice from options
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem value="checkbox">
              <Box>
                <Typography variant="body1">Checkbox</Typography>
                <Typography variant="caption" color="text.secondary">
                  Yes/No or True/False input
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem value="date">
              <Box>
                <Typography variant="body1">Date Picker</Typography>
                <Typography variant="caption" color="text.secondary">
                  Date selection input
                </Typography>
              </Box>
            </MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setShowAddDialog(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleAddField} 
            variant="contained" 
            color="primary"
            startIcon={<AddIcon />}
          >
            Add Field
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Save Form Dialog */}
      <Dialog 
        open={showSaveDialog} 
        onClose={() => setShowSaveDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6">Save Form</Typography>
          <Typography variant="body2" color="text.secondary">
            Provide a name for your form to save it
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {saveError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {saveError}
            </Alert>
          )}
          <TextField
            label="Form Name"
            value={currentForm.name}
            onChange={handleNameChange}
            fullWidth
            variant="outlined"
            error={!!saveError}
            helperText="Enter a descriptive name for your form"
            autoFocus
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setShowSaveDialog(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleSaveForm} 
            variant="contained" 
            color="primary"
            startIcon={<SaveIcon />}
            disabled={!currentForm.name?.trim() || currentForm.fields.length === 0}
          >
            Save Form
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* More options menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => { handlePreviewForm(); handleMenuClose(); }}>
          <ListItemIcon>
            <PreviewIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Preview Form</ListItemText>
        </MenuItem>
      </Menu>
    </Container>
  );
};
