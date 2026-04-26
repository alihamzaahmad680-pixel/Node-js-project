import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Users from "./Users.jsx";
import CreateUser from "./CreateUser.jsx";
import UpdateUser from "./UpdateUser.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/create" element={<CreateUser />} />
        <Route path="/update" element={<UpdateUser />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
