import { useEffect, useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Employees = () => {
  const [empData, setEmpData] = useState({});
  let [openModal, setOpenModal] = useState(false);
  let [openEditModal, setOpenEditModal] = useState(false);
  let [empFormData, setEmpFormData] = useState([]);
  let [error, setError] = useState({});
  let [filteredData, setFilteredData] = useState([{}]);
  let [editData,setEditData]=useState({})

  console.log(filteredData);

  let handleEditClick = (_id) => {
    // console.log(_id);
    let id = editData._id
    
    axios.put(`http://localhost:3000/api/update/byid/${id}`,editData).then((res)=>{
      let {success, message}= res.data
      alert(message)
    }).catch((err)=>{
      let {success, message}= err.response.data
      if(success===false){
        alert(message)
      }
    })
  };

  let handleChange = (event) => {
    let { name, value } = event.target;

    setEmpData((empData) => ({
      ...empData,
      [name]: value,
    }));
  };
  
  let handleValidate = () => {
    let formError = {};
    // console.log(empData)
    if (!empData.id) {
      formError.id = "Employee ID is Required";
    }

    if (!empData.name) {
      formError.name = "Employee Name is Required";
    }

    if (!empData.empEmail) {
      formError.empEmail = "Employee Email is Required";
    }

    if (!empData.empDOB) {
      formError.empDOB = "Employee DOB is Required";
    }

    if (!empData.empPhone) {
      formError.empPhone = "Employee Phone is Required";
    }

    if (!empData.empAddress) {
      formError.empAddress = "Employee Address is Required";
    }

    if (!empData.empJoiningDate) {
      formError.empJoiningDate = "Joining Date is Required";
    }

    if (!empData.empDepartment) {
      formError.empDepartment = "Department is Required";
    }

    if (!empData.empDesignation) {
      formError.empDesignation = "Designation is Required";
    }

    setError(formError);

    return Object.keys(formError).length === 0;
  };

  const handleClick = () => {
    console.log(empData);
    if (!handleValidate()) {
      console.log("formvalidation failed");
      return;
    }

    axios
      .post("http://localhost:3000/api/post/employee", empData)
      .then((res) => {
        console.log(res);
        const { success, message, token } = res.data;

        if (success) {
          alert(message);
        }
      })
      .catch((err) => {
        console.log(err);
        const { message } = err.response.data;
        alert(message);
      });
  };
  
  
  let handleEditChange = (e)=>{
    let {name,value}= e.target
    setEditData((filteredData) => ({
      ...filteredData,
      [name]: value,
    }));
  }

  let handleEdit = () => {
    setEmpFormData(empData);
    setOpenEditModal(false);
  };

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/get/employee")
      .then((res) => {
        let { success, message, data } = res.data;
        // console.log(success)
        // console.log(message)
        // console.log(data)

        setEmpFormData(data);
      })
      .catch((err) => {
        console.log(err.response.data);
      });
  }, []);
  console.log("skdfnl", filteredData[0].empDOB);

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Employee Information</CardTitle>
          <CardDescription>Employee Details</CardDescription>

          <CardAction>
            <Dialog
              open={openModal}
              onOpenChange={(open) => {
                setOpenModal(open);
              }}
            >
              <div className="text-end">
                <DialogTrigger className="h-10 px-4 text-white bg-blue-600 rounded-2xl">
                  Add Employee
                </DialogTrigger>
              </div>
            </Dialog>

            {/* Employee Details */}
            <Dialog open={openModal}>
              <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Employee Form</DialogTitle>

                  <DialogDescription>
                    <div>
                      <label className="font-bold text-black">Emp Id</label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="text"
                        name="id"
                        value={empData.id}
                        onChange={handleChange}
                        placeholder="Enter Employee ID"
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">Emp Name</label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="text"
                        name="name"
                        value={empData.name}
                        onChange={handleChange}
                        placeholder="Enter Employee Name"
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">Emp Email</label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="email"
                        name="empEmail"
                        value={empData.empEmail}
                        onChange={handleChange}
                        placeholder="Enter Employee Email"
                        className="w-full h-10 border-2 p-2 rounded overflow-hidden"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">Emp DOB</label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="date"
                        name="empDOB"
                        value={empData.empDOB}
                        onChange={handleChange}
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">Emp Phone</label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="text"
                        name="empPhone"
                        value={empData.empPhone}
                        onChange={handleChange}
                        placeholder="Enter Employee Phone"
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">
                        Emp Address
                      </label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="text"
                        name="empAddress"
                        value={empData.empAddress}
                        onChange={handleChange}
                        placeholder="Enter Employee Address"
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">
                        Emp Joining Date
                      </label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="date"
                        name="empJoiningDate"
                        value={empData.empJoiningDate}
                        onChange={handleChange}
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">
                        Emp Department
                      </label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="text"
                        name="empDepartment"
                        value={empData.empDepartment}
                        onChange={handleChange}
                        placeholder="Enter Employee Department"
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-black">
                        Emp Designation
                      </label>
                    </div>

                    <div className="mb-5">
                      <input
                        type="text"
                        name="empDesignation"
                        value={empData.empDesignation}
                        onChange={handleChange}
                        placeholder="Enter Employee Designation"
                        className="w-full h-8 border-2 p-2 rounded"
                      />
                    </div>

                    <div className="flex justify-end gap-3 mt-4">
                      <button
                        type="button"
                        className="px-4 py-2 bg-red-700 rounded-md text-white hover:bg-red-500"
                        onClick={() => {
                          setOpenModal(false);
                        }}
                      >
                        Close
                      </button>

                      <button
                        type="button"
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        onClick={handleClick}
                      >
                        Submit
                      </button>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>

        <CardContent>
          {/* Table jsx */}
          <table className="w-full  table-auto">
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
                <th className="border border-gray-300 p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {empFormData.map((item, key) => {
                // console.log(item._id)
                return (
                  <tr key={item.id}>
                    <td className="border border-gray-300 p-2">{item.id}</td>
                    <td className="border border-gray-300 p-2">{item.name}</td>
                    <td className="border border-gray-300 p-2">
                      {item.empEmail}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {item.empDOB}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {item.empPhone}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {item.empAddress}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {item.empJoiningDate}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {item.empDepartment}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {item.empDesignation}
                    </td>

                    <td>
                      <Dialog
                        open={openEditModal}
                        onOpenChange={(open) => {
                          setOpenEditModal(open);
                          setFilteredData(
                            empFormData.filter((data) => data._id === item._id),
                          );
                        }}
                      >
                        <DialogTrigger asChild>
                          <button className="h-8 w-20 text-white bg-blue-800 rounded-2xl">
                            Edit
                          </button>
                        </DialogTrigger>
                      </Dialog>

                      <button className="h-8 w-20 bg-red-600 text-white rounded-2xl">
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Edit Employee Record Dialogue/Modal */}
      <Dialog open={openEditModal}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Employee Form</DialogTitle>

            <DialogDescription>
              <div>
                <label className="font-bold text-black">Emp Id</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="id"
                  value={empData.id}
                  onChange={handleEditChange}
                  placeholder="Enter Employee ID"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].id}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Name</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="name"
                  value={empData.name}
                  onChange={handleEditChange}
                  placeholder="Enter Employee Name"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].name}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Email</label>
              </div>

              <div className="mb-5">
                <input
                  type="email"
                  name="empEmail"
                  // value={empData.empEmail}
                  onChange={handleEditChange}
                  placeholder="Enter Employee Email"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].empEmail}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp DOB</label>
              </div>

              <div className="mb-5">
                <input
                  type="date"
                  name="empDOB"
                  onChange={handleEditChange}
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0]?.empDOB?.slice(0, 10)}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Phone</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empPhone"
                  onChange={handleEditChange}
                  placeholder="Enter Employee Phone"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].empPhone}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Address</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empAddress"
                  value={empData.empAddress}
                  onChange={handleEditChange}
                  placeholder="Enter Employee Address"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].empAddress}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Joining Date</label>
              </div>

              <div className="mb-5">
                <input
                  type="date"
                  name="empJoiningDate"
                  onChange={handleEditChange}
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].empJoiningDate}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Department</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empDepartment"
                  onChange={handleEditChange}
                  placeholder="Enter Employee Department"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].empDepartment}
                />
              </div>

              <div>
                <label className="font-bold text-black">Emp Designation</label>
              </div>

              <div className="mb-5">
                <input
                  type="text"
                  name="empDesignation"
                  value={empData.empDesignation}
                  onChange={handleEditChange}
                  placeholder="Enter Employee Designation"
                  className="w-full h-8 border-2 p-2 rounded"
                  defaultValue={filteredData[0].empDesignation}
                />
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="px-4 py-2 bg-red-700 rounded-md text-white hover:bg-red-500"
                  onClick={() => {
                    setOpenEditModal(false);
                  }}
                >
                  Close
                </button>

                <button
                  type="button"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={handleEditClick}
                >
                  Submit
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Employees;
