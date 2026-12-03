import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BillPage } from '@web/BillPage';
import '@web/styles.css';
import { install } from './shim';

install();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BillPage token="demo" />
  </StrictMode>,
);
