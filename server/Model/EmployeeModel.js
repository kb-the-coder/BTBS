import mongoose from "mongoose";

const EmployeeSchema = mongoose.Schema({
  full_name: { type: String, required: true },
  address: { type: String, required: true },
  telephone: { type: String, required: true },
  gender: { type: String, required: true },
  date_hire: { type: Date, required: true },
  dept_id: { type: mongoose.Schema.Types.ObjectId, ref:'department' },
});

const Employee = mongoose.model('employee',EmployeeSchema)

export default Employee; 