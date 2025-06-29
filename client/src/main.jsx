import { StrictMode } from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import UserContext from './context/UserContext'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './components/RootLayout'
import Home from './components/common/Home' 
import Signin from './components/common/Signin'
import Signup from './components/common/Signup'
import Category from "./components/user-profile/Category";
import Daily from "./components/user-profile/Daily";
import Expense from "./components/user-profile/Expense";
import Monthly from "./components/user-profile/Monthly";
import UserProfile from "./components/user-profile/UserProfile";
import Weekly from "./components/user-profile/Weekly";
import RestoreCategories from './components/user-profile/RestoreCategories'


const browserRoutObj = createBrowserRouter([
  {
    path:"/",
    element:<RootLayout />,
    children:[
      {
        path:"",
        element:<Home />
      },
      {
        path:"signin",
        element:<Signin />
      },
      {
        path:"signup",
        element:<Signup />
      },
      {
        path:"user-profile/:email",
        element:<UserProfile />,
        children:[
          {
            path:'',
            element:<Expense />
          },
          {
            path:'category',
            element:<Category/>
          },
          {
            path:'restore',
            element:<RestoreCategories />
          },
          {
            path:'daily',
            element:<Daily/>
          },
          {
            path:'weekly',
            element:<Weekly/>
          },
          {
            path:'monthly',
            element:<Monthly/>
          },
        ]
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContext>
      <RouterProvider router={browserRoutObj} />  
    </UserContext>
  </StrictMode>,
)
