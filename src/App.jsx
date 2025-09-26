import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Front from "./components/Front";
import User from "./components/UserSelection";
import { BrowserRouter as Router } from "react-router-dom";

export default function App() {
  const data = '{"id":1,"title":"System Update","message":"Planned downtime at 9 PM","read":false}';
  const alert = JSON.parse(data);

  return (
    <>
     <Navbar />
      <Router>
        <Routes>
        <Route path="/" element={<Front />} />
        <Route path="/user-selection" element={<User />} />
        </Routes>
      </Router>
    </>
  );
}
