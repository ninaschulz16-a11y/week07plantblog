import {BrowserRouter, Routes, Route} from "react-router";
import { useState } from 'react';
import PostList from "./components/PostList"
import DetailedPost from "./components/DetailedPost";
import CommentForm from "./components/CommentForm";
import HomePage from "./components/HomePage";
import CategoryPage from "./components/CategoryPage";
import './App.css'


function App() {
  return (
  
      <Routes>
        <Route path="/posts" element={<PostList/>}/>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/posts/:id" element={<DetailedPost/>}/>
         <Route path="/posts/category/:categoryName" element={<CategoryPage />} />
      </Routes>
   
  );
  

}

export default App
