import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [data, setData] = useState({
    dept_code: "",
    dept_name: "",
    gloss_salary: "",
  });

  const [bData, setbData] = useState([]);

  const handleData = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(data);
    try {
      const res = await axios.post("http://localhost:3021/api/add", data);
      if (!res.data.success) {
        alert(res.data.message);
      }
      setData({ dept_code: "", dept_name: "", gloss_salary: "" });
      alert(res.data.message);
    } catch (error) {
      alert(error.message);
    }
  };

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3021/api/get");
      setbData(res.data.dept);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [data]);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete("http://localhost:3021/api/delete/" + id);
      alert(res.data.message);
      fetchData()
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="p-2">
      <div className="p-2 bg-taupe-200 rounded-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <h1 className="text-blue-500 text-center text-2xl font-semibold">
            Create Department
          </h1>
          <input
            value={data.dept_code}
            className="p-1.5 border border-blue-500 rounded-md"
            type="text"
            name="dept_code"
            onChange={handleData}
            placeholder="Enter Department Code"
            required
          />
          <input
            value={data.dept_name}
            className="p-1.5 border border-blue-500 rounded-md"
            type="text"
            name="dept_name"
            onChange={handleData}
            placeholder="Enter Department Name"
            required
          />
          <input
            value={data.gloss_salary}
            className="p-1.5 border border-blue-500 rounded-md"
            type="number"
            name="gloss_salary"
            onChange={handleData}
            placeholder="Enter Gloss Salary"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-1.5 rounded-md"
          >
            Create Department
          </button>
        </form>
      </div>
      <div className="">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-500 text-white">
              <th>#</th>
              <th>Department Code</th>
              <th>Department Name</th>
              <th>Gloss Salary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="bg-taupe-100">
            {bData.map((d, i) => (
              <tr className="text-center" key={i}>
                <td>{i + 1}</td>
                <td>{d.dept_code}</td>
                <td>{d.dept_name}</td>
                <td>{d.gloss_salary}</td>
                <td>
                  <button onClick={()=>{
                    if(!confirm('Are You Sure You want To Delete')) return;
                    handleDelete(d._id)
                  }} className="text-red-500">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
