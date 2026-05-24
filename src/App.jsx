import { Routes, Route } from "react-router-dom";
import Signup from "../src/pages/signup";
import Login from "../src/pages/login";
import GetAllPosts from "../src/pages/getAllPosts";
import GetPost from "../src/pages/getPost";
import CreatePost from "../src/pages/createPost";
import Feed from "../src/pages/feed";
import Profile from "../src/pages/profile";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/getAllPosts" element={<GetAllPosts />} />
        <Route path="/getPost" element={<GetPost />} />
        <Route path="/CreatePost" element={<CreatePost />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App;
