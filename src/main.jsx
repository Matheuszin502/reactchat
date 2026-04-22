import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ChatMenu from './components/ChatMenu.jsx'
import ChatBox from './components/ChatBox.jsx'
import Signin from './routes/Signin.jsx'
import Login from './routes/Login.jsx'

import { LoginContextProvider } from './context/LoginContext.jsx'

import { createBrowserRouter, RouterProvider, Route } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <ChatMenu />
      },
      {
        path: "/chat/:id/:title",
        element: <ChatBox />
      },
      {
        path: "signin",
        element: <Signin />
      },
      {
        path: "login",
        element: <Login />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LoginContextProvider>
      <RouterProvider router={router} />
    </LoginContextProvider>
  </StrictMode>,
)
