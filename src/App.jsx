import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navebare from './compnanet/Navebare/Navbar'
import Home from './compnanet/Navebare/Home/Home'
import Fotter from './compnanet/foter/Fotter'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './compnanet/layout/Layout'
import About from './compnanet/about/About'
import Portfolio from './compnanet/portfolio/portfolio'
import Contact from './compnanet/Contact/Contact'

function App() {
  
  let routes = createBrowserRouter ([
    { path: '/' ,element: <Layout/> , children:[
      {path: '/' , element: <Home/>},
      {path: 'about' , element: <About/>},
      {path: 'Portfolio' , element: <Portfolio/>},
      { path: 'contact', element: <Contact/> }

      
    ]}

    
  ])

  return (<>
  <RouterProvider router= {routes}></RouterProvider>
  
  </>
 
  )
}

export default App
