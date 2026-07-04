import React from "react";
import Login from "./components/Login";
import SignUp from "./components/Signup";

import { Routes, Route } from "react-router-dom";
import Panel from "./components/Admin/Panel";
import Dashboard from "./components/Admin/Dashboard";
import Employees from "./components/Admin/Pages/Employees";
import Payroll from "./components/Admin/Pages/Payroll";
import Attendance from "./components/Admin/Pages/Attendance";
import Setting from "./components/Admin/Pages/Setting";
import Performance from "./components/Admin/Pages/Performance";
import Reports from "./components/Admin/Pages/Reports";
import LeaveRequest from "./components/Admin/Pages/LeaveRequest";
import RequireAuth from "./components/RequireAuth";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      <Route path="/panel" element={
        <RequireAuth>
          <Panel />
        </RequireAuth>
        }>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="employees" element={<Employees />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="performance" element={<Performance />} />
        <Route path="leaveRequest" element={<LeaveRequest />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Setting />} />
      </Route>
    </Routes>
  );
};

export default App;