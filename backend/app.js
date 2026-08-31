const express = require("express");

const app = express();

const PORT = 5000;



const employees = [
    {   
        id: 1,
        name: "Rahul",
        role: "Frontend Developer",
    },
    {
        id: 2,
        name: "Amit",
        role: "Backend Developer",
    },
];

app.use(express.json());
app.post("/api/employees",(req,res)=>{
    const {name,role} = req.body;

    if (!name || !name.trim() || !role || !role.trim()) {
        return res.status(400).json({
            success: false,
            message: "Name and role are required",
        }); 
    }
    const newEmployee = {
        id: employees.length + 1,
        name: name,
        role: role,
    };

    employees.push(newEmployee);
    
    res.status(201).json({
        success:true,
        message:"Employee received successfully",
        data: newEmployee,
    });
});

app.get("/api/employees",(req, res)=>{
    res.status(200).json({
        success: true,
        count: employees.length,
        data: employees,
    });
}); 
app.get("/api/employees/:id",(req,res)=>{
    const id = Number(req.params.id);

    const employee = employees.find((employee)=>{
        return employee.id === id;
    });

    if(!employee) {
        return res.status(404).json({
            success:false,
            message:"Employee not found",
        });
    }
    return res.status(200).json({
        success: true,
        data: employee,
    });
});

app.get("/api/health",(req,res) => {
    res.json({
        success: true,
        message: "WorkFlow Pro Api is Running",
    });
});
app.get("/api/about",(req,res) => {
    res.status(200).json({
        success: true,
        project:"WorkFlow pro",
        version:"1.0.0",
    });
});

app.get("/api/test-error",(req,res)=>{
    res.status(404).json({
        success:false,
        message:"This resourse was not found",
    });
});

app.patch("/api/employees/:id", (req, res) => {
    const id = Number(req.params.id);
  
    const employee = employees.find((employee) => {
      return employee.id === id;
    });
  
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }
  
    const { name, role } = req.body;
  
    if (name !== undefined) {
      employee.name = name;
    }
  
    if (role !== undefined) {
      employee.role = role;
    }
  
    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee,
    });
  });


app.delete("/api/employees/:id", (req, res) => {
    const id = Number(req.params.id);
  
    const employeeIndex = employees.findIndex((employee) => {
      return employee.id === id;
    });
  
    if (employeeIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }
  
    const deletedEmployee = employees[employeeIndex];
  
    employees.splice(employeeIndex, 1);
  
    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      data: deletedEmployee,
    });
  });
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});