import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { store } from './redux/store';
import { Layout } from './components/Layout';
import { FormBuilderPage } from './pages/FormBuilderPage';
import { FormPreviewPage } from './pages/FormPreviewPage';
import { MyFormsPage } from './pages/MyFormsPage';
import { useSelector, useDispatch } from 'react-redux';
import { createForm } from './redux/formBuilderSlice';
import './App.css';

// Define theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

// Route guard to check if a form is selected
const FormGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const currentForm = useSelector((state: any) => state.formBuilder.currentForm);
  const dispatch = useDispatch();
  
  useEffect(() => {
    if (!currentForm) {
      dispatch(createForm());
    }
  }, [currentForm, dispatch]);
  
  return <>{children}</>;
};

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <CssBaseline />
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route 
                  path="/create" 
                  element={
                    <FormGuard>
                      <FormBuilderPage />
                    </FormGuard>
                  } 
                />
                <Route 
                  path="/preview" 
                  element={
                    <FormGuard>
                      <FormPreviewPage />
                    </FormGuard>
                  } 
                />
                <Route path="/myforms" element={<MyFormsPage />} />
                <Route path="*" element={<Navigate to="/myforms" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </LocalizationProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
