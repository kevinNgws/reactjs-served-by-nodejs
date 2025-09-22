/**
 * Index of the project
 */
import React from 'react';
import ReactDOM from 'react-dom/client';

import Root from './app';
import registerServiceWorker from './registerServiceWorker';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'regenerator-runtime';

AOS.init({ duration: 1200 });
AOS.refresh();

if (module['hot']) {
  module['hot'].accept();
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Root />);
registerServiceWorker();
