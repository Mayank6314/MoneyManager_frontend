import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Income from "./pages/Income.jsx";
import Expense from "./pages/Expense.jsx";
import Category from "./pages/Category.jsx";
import Filter from "./pages/Filter.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import { Toaster } from "react-hot-toast";

const App = () => {
   return (
      <>
         <Toaster />
         <BrowserRouter>
            <Routes>
               <Route path="/" element={<Root />}></Route>
               <Route path="/" element={<Navigate to="/login" />} />
               <Route path="/dashboard" element={<Home />}></Route>
               <Route path="/income" element={<Income />}></Route>
               <Route path="/expense" element={<Expense />}></Route>
               <Route path="/category" element={<Category />}></Route>
               <Route path="/filter" element={<Filter />}></Route>
               <Route path="/login" element={<Login />}></Route>
               <Route path="/signup" element={<Signup />}></Route>
            </Routes>
         </BrowserRouter>
      </>

   )
}

const Root = () => {
   const isAuthenticated = !!localStorage.getItem("token");
   return isAuthenticated ? (
      <Navigate to="/dashboard" />
   ) : (
      <Navigate to="login" />
   )
}

export default App;