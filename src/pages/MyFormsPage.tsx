import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider,
} from '@mui/material';
import PreviewIcon from '@mui/icons-material/Preview';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { format } from 'date-fns';

import { loadForm, createForm, deleteForm } from '../redux/formBuilderSlice';
import type { Form } from '../redux/formBuilderSlice';

export const MyFormsPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const forms = useSelector((state: any) => state.formBuilder.forms);
  
  // Handle creating a new form
  const handleCreateForm = () => {
    dispatch(createForm());
    navigate('/create');
  };
  
  // Handle loading a form for preview
  const handlePreviewForm = (formId: string) => {
    dispatch(loadForm(formId));
    navigate('/preview');
  };
  
  // Handle deleting a form
  const handleDeleteForm = (formId: string) => {
    if (window.confirm('Are you sure you want to delete this form?')) {
      dispatch(deleteForm(formId));
    }
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy, h:mm a');
    } catch (error) {
      return 'Invalid date';
    }
  };
  
  return (
    <Container maxWidth="lg" sx={{ py: 3, px: { xs: 2, sm: 3 } }}>
      {/* Header Section with Modern Design */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'stretch', sm: 'center' },
        gap: { xs: 2, sm: 3 },
        mb: 4,
        p: { xs: 3, sm: 4 },
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 3,
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Box sx={{ flex: 1, zIndex: 1 }}>
          <Typography variant="h3" gutterBottom sx={{ 
            fontWeight: 'bold', 
            fontSize: { xs: '1.8rem', md: '2.5rem' },
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            mb: 1
          }}>
            My Forms
          </Typography>
          <Typography variant="body1" sx={{ 
            opacity: 0.9, 
            fontSize: '1.1rem',
            textShadow: '0 1px 2px rgba(0,0,0,0.3)'
          }}>
            Manage and organize all your created forms in one place
          </Typography>
        </Box>
        
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={handleCreateForm}
          size="large"
          sx={{
            bgcolor: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)',
            color: 'white',
            fontWeight: 'bold',
            py: 1.5,
            px: { xs: 2, sm: 4 },
            borderRadius: 2,
            fontSize: { xs: '0.9rem', sm: '1rem' },
            minWidth: { xs: 'auto', sm: 'auto' },
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.3)',
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
            },
            transition: 'all 0.3s ease'
          }}
        >
          Create New Form
        </Button>
      </Box>
        
      <Paper elevation={3} sx={{ 
        borderRadius: 3, 
        overflow: 'hidden',
        maxWidth: '100%',
        '& .MuiListItem-root': {
          maxWidth: '100%',
          overflow: 'hidden'
        }
      }}>
        {forms.length === 0 ? (
          <Box sx={{ 
            p: 8, 
            textAlign: 'center',
            background: 'linear-gradient(145deg, #f8f9ff 0%, #ffffff 100%)'
          }}>
            <Box sx={{ 
              width: 80, 
              height: 80, 
              mx: 'auto', 
              mb: 3,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
            }}>
              <AddIcon sx={{ fontSize: 40, color: 'white' }} />
            </Box>
            <Typography variant="h5" gutterBottom sx={{ 
              color: 'primary.main',
              fontWeight: 'bold',
              mb: 2
            }}>
              No Forms Yet!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
              You haven't created any forms yet. Start building your first form to collect data, surveys, or feedback.
            </Typography>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              onClick={handleCreateForm}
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
              Create Your First Form
            </Button>
          </Box>
        ) : (
          <List sx={{ p: 0 }}>
            {forms.map((form: Form, index: number) => (
              <React.Fragment key={form.id}>
                <ListItem sx={{ 
                  py: 3, 
                  px: { xs: 2, sm: 4 },
                  pr: { xs: 2, sm: 10 }, // Extra right padding to accommodate buttons
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'stretch', sm: 'center' },
                  gap: { xs: 2, sm: 0 },
                  position: 'relative',
                  '&:hover': {
                    bgcolor: 'rgba(102, 126, 234, 0.05)',
                    '& .action-buttons': {
                      opacity: 1,
                      transform: { xs: 'none', sm: 'translateY(-50%)' }
                    }
                  },
                  transition: 'all 0.3s ease'
                }}>
                  <ListItemText 
                    primary={
                      <Typography variant="h6" sx={{ 
                        fontWeight: 'bold',
                        color: 'primary.main',
                        mb: 0.5
                      }}>
                        {form.name}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                          Created: {formatDate(form.createdAt)}
                        </Typography>
                        <Box sx={{ 
                          width: 4, 
                          height: 4, 
                          borderRadius: '50%', 
                          bgcolor: 'text.secondary', 
                          opacity: 0.5 
                        }} />
                        <Typography variant="body2" color="text.secondary">
                          {form.fields.length} fields
                        </Typography>
                      </Box>
                    }
                  />
                  <ListItemSecondaryAction 
                    className="action-buttons" 
                    sx={{
                      position: { xs: 'static', sm: 'absolute' },
                      right: { xs: 'auto', sm: 8 },
                      top: { xs: 'auto', sm: '50%' },
                      transform: { xs: 'none', sm: 'translateY(-50%)' },
                      display: 'flex',
                      gap: 0.5,
                      justifyContent: { xs: 'center', sm: 'flex-end' },
                      width: { xs: '100%', sm: 'auto' },
                      opacity: 0.8,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <IconButton 
                      edge="end" 
                      onClick={() => handlePreviewForm(form.id)}
                      title="Preview Form"
                      size="small"
                      sx={{ 
                        mr: 0.5,
                        bgcolor: 'primary.main',
                        color: 'white',
                        width: 36,
                        height: 36,
                        '&:hover': {
                          bgcolor: 'primary.dark',
                          transform: 'scale(1.05)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <PreviewIcon />
                    </IconButton>
                    <IconButton 
                      edge="end" 
                      onClick={() => handleDeleteForm(form.id)}
                      title="Delete Form"
                      size="small"
                      sx={{
                        bgcolor: 'error.main',
                        color: 'white',
                        width: 36,
                        height: 36,
                        '&:hover': {
                          bgcolor: 'error.dark',
                          transform: 'scale(1.05)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
                {index < forms.length - 1 && <Divider sx={{ mx: { xs: 2, sm: 4 } }} />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>
    </Container>
  );
};
