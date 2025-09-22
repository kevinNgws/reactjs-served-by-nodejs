/**
 * For Routes declaration and setting of theme
 */
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

/**
 * Importing Views
 */
import LandingView from '../modules/landing';
import NotFoundView from '../modules/404';

const MyRoutes = (props) => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/404" element={<NotFoundView />} />
        <Route path="/" element={<LandingView />} />
        <Route path="*" element={<NotFoundView />} />
      </Routes>
    </BrowserRouter>
  );
};

export default MyRoutes;
