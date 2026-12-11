import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, type LoaderFunctionArgs } from 'react-router-dom'
import AuthPage from './pages/AuthPage.tsx'
import SingInPage from './pages/SingInPage.tsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import SignUpPage from './pages/SignUpPage.tsx'
import Root from './pages/Root.tsx'
import ItemsPage from './pages/ItemsPage.tsx'
import ItemPage from './pages/ItemPage.tsx'
import AddItemPage from './pages/AddItemPage.tsx'
import EditItemPage from './pages/EditItemPage.tsx'
import axios from 'axios'

const getItems = async() => {
  const response = await axios.get("https://dashboard-back-api.wasmer.app/api/items",{
    headers :{
      "Accept" : "application/json",
      "Authorization" : localStorage.getItem("token")
    }
  })
  return response.data
}

async function getItem({params} : LoaderFunctionArgs) {
  if (params.id) {
    const id : string = params.id
    const response = (await axios.get(`https://dashboard-back-api.wasmer.app/api/items/${id}`,{  
      headers :{
      "Accept" : "application/json",
      "Authorization" : localStorage.getItem("token")
    }})).data
    return response
  }
}

const routes =createBrowserRouter ([
  {
    path : "/",
    element : <AuthPage/>,
    children : [
      {
        path : "",
        element :<SingInPage/>
      },
      {
        path : "SingUpPage",
        element :<SignUpPage/>
      }
    ]
  },
  {
    path :"/dashboard",
    element : <Root/>,
    children : [
      {
        path : "",
        element : <ItemsPage/>,
        loader : getItems
      },
      {
        path : "item/:id",
        element : <ItemPage/>,
        loader : getItem
      },
      {
        path : "addItem",
        element : <AddItemPage/>
      },
      {
        path : "editItem/:id",
        element : <EditItemPage/>,
        loader : getItem
      },


    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router ={routes}/>
  </StrictMode>,
)
