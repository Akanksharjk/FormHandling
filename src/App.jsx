import React, { useState } from "react";
import Navbaar from "./componenet/Navbaar";
import EmployeeCord from "./componenet/EmployeeCord";
import Form from "./componenet/Form";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [employee, setEmployee] = useState([
    {
      emp_name: "Akanksha",
      emp_email: "ak@gmail.com",
      emp_mobile: "Sweeper",
      emp_role: "Employee",
    },
  ]);
  const [editEmployee, setEditEmployee] = useState(null);
  return (
    <div className="h-screen p-4">
      <Navbaar toggle={toggle} setToggle={setToggle} />
      <div className="h-[90%] px-10 py-4 bg-gray-200">
        {toggle ? (
          <div className="h-full">
            <Form
              editEmployee={editEmployee}
              setEmployee={setEmployee}
              setToggle={setToggle}
            />
          </div>
        ) : (
          <div className="h-full flex gap-4 flex-wrap">
            {employee.map((elem)=>(
              <EmployeeCord 
                 setToggle={setToggle}
                 setEditEmployee={setEditEmployee}
                 employee={elem}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
