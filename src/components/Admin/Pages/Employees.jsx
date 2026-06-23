import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const Employees = () => {
  let [empData, setEmpData] = useState({});

  let handleChange = (e) => {
    let {name,value} = e.target;
    
    setEmpData({...empData, [name]:value})
  };
  
  let handleClick=(e)=>{
  }
  // console.log(empData)

  return (
    <>
      <Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
    <CardAction>
      <div className="text-end">
      <Dialog>
        <DialogTrigger className="h-10 w-50 border-2 text-white border-white bg-blue-600 rounded-2xl">
          Add Employee
        </DialogTrigger>
        <DialogContent className="h-150 scroll-auto overflow-scroll">
          <DialogHeader>
            <DialogTitle>Employee Form</DialogTitle>
            <DialogDescription>
              <div>
                <label className="font-bold text-black">Emp.Id</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee id"
                  name="empId"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp Name</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee name"
                  name="empName"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp Email</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee email"
                  name="empEmail"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp phone</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee phone"
                  name="empPhone"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp Address</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee address"
                  name="empAddress"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp DateofBirth</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="date"
                  placeholder="Enter the employee Dateofbirth"
                  name="empDateofbirth"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp Joining Date</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="date"
                  placeholder="Enter the employee Joining Date"
                  name="empJoiningdate"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp Department</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee Depeartment"
                  name="empDepartment"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-bold text-black">Emp Designation</label>
              </div>
              <div>
                <input
                  className="w-full h-8 border-2 p-2 rounded-2xl mb-4"
                  type="text"
                  placeholder="Enter the employee Designation"
                  name="empDesignation"
                  onChange={handleChange}
                />
              </div>
              <div>
                <button className="h-10 w-25 border-2 bg-red-500 rounded-3xl text-white cursor-pointer">
                  Close
                </button>
                <button className="h-10 w-25 border-2 bg-purple-800 rounded-3xl text-white cursor-pointer" onClick={handleClick}>
                  Submit
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
    </CardAction>
  </CardHeader>
  <CardContent>
      
<table class="w-full table-fixed">
  <thead>
   <tr className="bg-gray-100">
      <th className="border border-gray-300 p-2">Emp ID</th>
      <th className="border border-gray-300 p-2">Emp Name</th>
      <th className="border border-gray-300 p-2">Email</th>
      <th className="border border-gray-300 p-2">DOB</th>
      <th className="border border-gray-300 p-2">Phone</th>
      <th className="border border-gray-300 p-2">Address</th>
      <th className="border border-gray-300 p-2">Joining Date</th>
      <th className="border border-gray-300 p-2">Department</th>
      <th className="border border-gray-300 p-2">Designation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="border border-gray-300 p-2">
        {empData.empId}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empName}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empEmail}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empDob}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empPhone}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empAddress}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empJoiningDate}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empDepartment}
      </td>
      <td className="border border-gray-300 p-2">
        {empData.empDesignation}
      </td>
    </tr>
  </tbody>
</table>
    
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>
    
    </>
  );
};

export default Employees;
