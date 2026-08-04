import { 
  createBrowserRouter, 
  RouterProvider 
} from "react-router-dom";


import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";



const router = createBrowserRouter([


{
    path:"/login",
    element:<Login/>
},


{
    path:"/",
    element:

    <ProtectedRoute>
        <Dashboard/>
    </ProtectedRoute>

}


]);



function App(){

return (

<RouterProvider router={router}/>

);

}


export default App;