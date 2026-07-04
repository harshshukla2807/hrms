import EmployeeData from "../Modal/employee_schema.js";

export const getEmployeeAPI = async (req, res) => {
  try {
    const employeeData = await EmployeeData.find();
    console.log(employeeData);

    return res
      .status(200)
      .json({
        success: true,
        message: "data fetched successfully",
        data: employeeData,
      });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "error fetching the data" });
  }
};

export const UpdateEmployeeAPIByEmail = async (req, res) => {
  const {
    id,
    name,
    empEmail,
    empPhone,
    empAddress,
    empDOB,
    empJoiningDate,
    empDepartment,
    empDesignation,
  } = req.body;

  try {
    const existingEmployee = await EmployeeData.findOne({ empEmail });

    if (!existingEmployee) {
      return res.status(400).json({
        success: false,
        message: "Record not found",
      });
    }

    await EmployeeData.updateOne(
      { empEmail },
      {
        $set: {
          id,
          name,
          empEmail,
          empPhone,
          empAddress,
          empDOB,
          empJoiningDate,
          empDepartment,
          empDesignation,
        },
      },
    );

    return res.status(200).json({
      success: true,
      message: "Data updated successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const UpdateEmployeeAPIById = async (req, res) => {
  const {
    id,
    name,
    empEmail,
    empPhone,
    empAddress,
    empDOB,
    empJoiningDate,
    empDepartment,
    empDesignation,
  } = req.body;

  const { _id } = req.params;
  console.log(req.params);
  // console.log(id)

  try {
    let update_employee = await EmployeeData.findByIdAndUpdate(_id, {
      id:id,
      name:name,
      empEmail:empEmail,
      empPhone:empPhone,
      empAddress:empAddress,
      empDOB:empDOB,
      empJoiningDate:empJoiningDate,
      empDepartment:empDepartment,
      empDesignation:empDesignation
    });

    if (!update_employee) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Data updated successfully",
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Something went wrong" });
  }
};

export const postEmployeeAPI = async (req, res) => {
  const {
    id,
    name,
    empEmail,
    empPhone,
    empAddress,
    empDOB,
    empJoiningDate,
    empDepartment,
    empDesignation,
  } = req.body;

  try {
    let existingData = await EmployeeData.findOne({ empEmail });

    if (existingData) {
      return res
        .status(409)
        .json({ success: false, message: "User Data already exist" });
    }

    let data = await EmployeeData.create({
      id,
      name,
      empEmail,
      empPhone,
      empAddress,
      empDOB,
      empJoiningDate,
      empDepartment,
      empDesignation,
    });

    console.log(data);
    return res.status(201).json({
      success: true,
      message: "Data Added Successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "something went wrong" });
    console.log(error);
  }
};
