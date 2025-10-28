import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import UserView from "./components/UserView";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/users" />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/new" element={<UserForm />} />
        <Route path="/users/:id/edit" element={<UserForm />} />
        <Route path="/users/:id" element={<UserView />} />
      </Routes>
    </>
  );
}

export default App;
