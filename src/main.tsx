import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import App from '@/App.tsx';
import { BooksProvider } from '@/context/BooksContext.tsx';
import { Navbar } from '@/components/Navbar.tsx';
import { Search } from './components/Search';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BooksProvider>
      <Navbar />
      <Search />
      <App />
    </BooksProvider>
  </StrictMode>,
);
