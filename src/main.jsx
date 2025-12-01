import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import ErrorBoundary from './Components/ErrorBoundary/errorBoundary.jsx';
import{QueryClient, QueryClientProvider} from "@tanstack/react-query"

const queryClient=queryClient();


createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
  <ErrorBoundary>
    <StrictMode>
      <App />
    </StrictMode>
  </ErrorBoundary>

  </QueryClientProvider>
);