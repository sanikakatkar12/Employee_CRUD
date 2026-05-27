import axios from "axios";
import { useForm } from "react-hook-form";

export function Register(){

    const { register, handleSubmit, reset } = useForm();

    const saveData = async(data) =>{
        try{
            await axios.post("http://localhost:8080/add", data);
            alert("Data Added Successfully");
            reset();
        }
        catch(error){
            console.error(error);
        }
    }

    return(
        <div style={{
            height:"90vh",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            backgroundColor:"#f4f4f4",
            fontFamily:"Arial"
        }}>

            <form
                onSubmit={handleSubmit(saveData)}
                style={{
                    width:"700px",
                    padding:"20px",
                    backgroundColor:"white",
                    borderRadius:"10px",
                    boxShadow:"0 0 10px rgba(0,0,0,0.1)"
                }}
            >

                <h2 style={{
                    textAlign:"center",
                    marginBottom:"20px"
                }}>
                    Register
                </h2>

                <div style={{
                    display:"grid",
                    gridTemplateColumns:"1fr 1fr",
                    gap:"15px"
                }}>

                    <input type="text" placeholder="Name"
                        {...register("name")} style={inputStyle}/>

                    <input type="email" placeholder="Email"
                        {...register("email")} style={inputStyle}/>

                    <input type="number" placeholder="Phone No"
                        {...register("phone")} style={inputStyle}/>

                    <input type="text" placeholder="Department"
                        {...register("department")} style={inputStyle}/>

                    <input type="text" placeholder="Designation"
                        {...register("designation")} style={inputStyle}/>

                    <input type="number" placeholder="Salary"
                        {...register("salary")} style={inputStyle}/>

                    <input type="text" placeholder="City"
                        {...register("address.city")} style={inputStyle}/>

                    <input type="text" placeholder="State"
                        {...register("address.state")} style={inputStyle}/>

                    <input type="text" placeholder="Pincode"
                        {...register("address.pincode")} style={inputStyle}/>

                </div>

                <button
                    type="submit"
                    style={{
                        width:"100%",
                        padding:"10px",
                        marginTop:"20px",
                        backgroundColor:"teal",
                        color:"white",
                        border:"none",
                        borderRadius:"5px",
                        cursor:"pointer",
                        fontSize:"16px"
                    }}
                >
                    SUBMIT
                </button>

            </form>
        </div>
    )
}

const inputStyle = {
    padding:"10px",
    border:"1px solid #ccc",
    borderRadius:"5px",
    width:"100%"
}