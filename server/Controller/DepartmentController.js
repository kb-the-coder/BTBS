import Department from "../Model/DepartmentModel.js";


// Insert
export const insert = async(req,res)=>{
    try {
        const {dept_code,dept_name,gloss_salary} = req.body
        await Department.create({ dept_code, dept_name, gloss_salary });
        return res.json({success:true,message:"Department Created"})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}


// Get(Retrieve)
export const get = async(req,res)=>{
    try {
        const dept = await Department.find()
        return res.json({success:true,dept})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Update 
export const update = async(req,res)=>{
    try {
        const {id} = req.params
        const { dept_code, dept_name, gloss_salary }= req.body;
        await Department.findByIdAndUpdate(
          { _id: id },
          { dept_code, dept_name, gloss_salary },
        );
        return res.json({success:true,message:"Department Update Successfull"})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Delete 
export const remove = async(req,res)=>{
    try {
        const {id} = req.params;
        await Department.findByIdAndDelete({_id:id})
        return res.json({success:true,message:"Department Deleted Success"})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}