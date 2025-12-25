import { createBrowserRouter } from 'react-router'

import App from './App'
import Home from './screens/Home'
import Destination from './screens/Destination'
import Crew from './screens/Crew'
import Technology from './screens/Technology'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element:

          <Home />

      },
      {
        path: '/destinations',
        element:

          <Destination />

      },
      {
        path: '/crew',
        element:

          <Crew />

      },
      {
        path: '/technology',
        element:

          <Technology />

      },
      

    ]
  }
])