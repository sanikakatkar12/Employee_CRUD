import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function EmpRecord() {

const [emp, setemp] = useState([]);

const getEmp = async () => {
    try{
        const employee = await axios.get("http://localhost:8080/getall");
        setemp(employee.data);
    }
    catch(error){
        console.error(error);
    }
}

useEffect(()=>{
    getEmp();
},[]);

const deletedata = async(id) =>{
    try{
        if(window.confirm("Sure! Delete " + id)){
            await axios.delete("http://localhost:8080/delete/" + id);
            getEmp();
        }
    }
    catch(error){
        console.error(error);
    }
}

const nav = useNavigate();

const update = (id) =>{
    nav("/update/" + id);
}

return(
    <>
        <h1 style={{
            textAlign:"center",
            fontFamily:"Arial",
            marginTop:"20px"
        }}>
            EmpRecord
        </h1>

        <table style={{
            width:"100%",
            borderCollapse:"collapse",
            fontFamily:"Arial",
            marginTop:"20px"
        }}>

            <thead>
                <tr style={{backgroundColor:"#f2f2f2"}}>

                    <th style={thStyle}>Id</th>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Email</th>
                    <th style={thStyle}>Phone No</th>
                    <th style={thStyle}>Department</th>
                    <th style={thStyle}>Designation</th>
                    <th style={thStyle}>Salary</th>
                    <th style={thStyle}>Address</th>
                    <th style={thStyle}>Action</th>

                </tr>
            </thead>

            <tbody>
                {
                    emp.map((x)=>(
                        <tr key={x.id}>

                            <td style={tdStyle}>{x.id}</td>
                            <td style={tdStyle}>{x.name}</td>
                            <td style={tdStyle}>{x.email}</td>
                            <td style={tdStyle}>{x.phone}</td>
                            <td style={tdStyle}>{x.department}</td>
                            <td style={tdStyle}>{x.designation}</td>
                            <td style={tdStyle}>{x.salary}</td>

                            <td style={tdStyle}>
                                {x.address.city},
                                {x.address.state},
                                {x.address.pincode}
                            </td>

                            <td style={tdStyle}>
                                <button
                                    onClick={()=>deletedata(x.id)}
                                    style={{
                                        backgroundColor:"crimson",
                                        color:"white",
                                        border:"none",
                                        padding:"6px 12px",
                                        borderRadius:"5px",
                                        marginRight:"5px",
                                        cursor:"pointer"
                                    }}
                                >
                                    Delete
                                </button>

                                <button
                                    onClick={()=>update(x.id)}
                                    style={{
                                        backgroundColor:"teal",
                                        color:"white",
                                        border:"none",
                                        padding:"6px 12px",
                                        borderRadius:"5px",
                                        cursor:"pointer"
                                    }}
                                >
                                    Update
                                </button>
                            </td>

                        </tr>
                    ))
                }
            </tbody>

        </table>
    </>
)
}

const thStyle = {
    border:"1px solid #ccc",
    padding:"10px"
}

const tdStyle = {
    border:"1px solid #ccc",
    padding:"10px",
    textAlign:"center"
}