import Employee from "../Model/EmployeeModel.js";

//lnsert
export const insert = async (req,res) => {
  try {
    const { full_name, address, telephone, gender, date_hire, dept_id } = req.body;
    await Employee.create({full_name,address,telephone,gender,date_hire, dept_id});
    return res.json({success:true,message: "Employee created"})
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}


//get
export const get= async (req,res)=>{
    try {
        const emplo = await Employee.find();
        return res.json({ success: true, emplo });
    } catch (error) {
       res.json({ success: false, message: error.message });
    }
}


//update

export const update=async (req,res)=>{
    try {
        const {id} = req.params
        const{full_name,address,telephone,gender,data_hire,dept_id}= req.body;
        await Employee.findByAndUpdate(
        {_id:id},
        {full_name,address,telephone,gender,date_hire,dept_id},
        );
        return res.json({success:true,message:"Employee Update Success"})
 } catch (error) {
    res.json({ success: false, message: error.message });
        
    }
}

//delete

export const remove = async(req,res)=>{
    try {
        const {id} = req.params;
        await Employee.findByIdAndDelete({_id:id})
        return res.json({success:true,message:"Employee Deleted Success"})
    } catch (error) {
        res.json({ success: false, message: error.message });

    }}    