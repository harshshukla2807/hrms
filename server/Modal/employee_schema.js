import mongoose from "mongoose";


const employeeSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true
    },

    name: {
      type: String,
      required: true
    },

    empEmail: {
      type: String,
      required: true,
      unique: true
    },

    empPhone: {
      type: String,
      required: true
    },

    empAddress: {
      type: String,
      required: true
    },

    empDOB: {
      type: Date,
      required: true
    },

    empJoiningDate: {
      type: Date,
      required: true
    },

    empDepartment: {
      type: String,
      required: true
    },

    empDesignation: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
)

const EmployeeData = mongoose.model("Employee",employeeSchema)

export default EmployeeData
