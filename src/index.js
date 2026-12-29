import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Home from './Home';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Star from './componets/Star';
import Products from './componets/Products';
import FiveStar from './componets/Fivestar';
// Lazy Loading
const Loop = lazy(() => import('./Loop/Loop'));

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Router>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loop" element={<Loop />} />
          <Route path="/star" element={<Star />} />
          <Route path="/Products" element={<Products />} />
          <Route path="/FiveStar" element={<FiveStar />} />
        </Routes>
      </Suspense>
    </Router>
  </React.StrictMode>
);

reportWebVitals();