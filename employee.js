localStorage.getItem("employeeData");
var data = [
        { empName: "Nisheeth", empDesig: "IT", salary: 50000 },
        { empName: "Rohit", empDesig: "Admin", salary: 30000 },
        { empName: "Risheeth", empDesig: "HR", salary: 40000 }
    ];
localStorage.setItem("employeeData", JSON.stringify(data));