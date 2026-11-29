import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/public/Home.jsx';
import NotFound from '../pages/public/NotFound.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
