import mongoose from "mongoose";

const DepartmentSchema = mongoose.Schema({
  dept_code: { type: String, required: true },
  dept_name: { type: String, required: true },
  gloss_salary: { type: Number, required: true },
});

const Department = mongoose.model('department',DepartmentSchema)

export default Department;