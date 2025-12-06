import { createBrowserRouter } from "react-router-dom";
import Home from "./routes/Home";
import NotFound from "./routes/NotFound";
import Signup from "./routes/Signup";
import Post from "./routes/Post"; 
import Create from "./routes/Create";
import Login from "./routes/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/signup",
    element: <Signup />
  },
  {
    path: "/post/:id",     
    element: <Post />
  },
  {
    path: "/create",    
    element: <Create />
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

export default router;
