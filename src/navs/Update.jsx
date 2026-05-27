import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

export function Update() {
  const { handleSubmit, register, setValue } = useForm();

  const { id } = useParams();
  const nav = useNavigate();

  const getEmp = async () => {
    try {
      const record = await axios.get(
        "http://localhost:8080/getByRollno/" + id
      );

      for (let props in record.data) {
        setValue(props, record.data[props]);
      }
      
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getEmp();
  }, []);

  const setData = async (data) => {
    alert("data updated...");
    await axios.put("http://localhost:8080/put/" + data.id, data);
    nav("/emprecord");
  };

  return (
    <>
      <div
        style={{
          width: "400px",
          margin: "30px auto",
          padding: "20px",
          borderRadius: "10px",
          backgroundColor: "white",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          fontFamily: "Arial",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#333" }}>Update Employee</h1>

        <form onSubmit={handleSubmit(setData)}>
          
          <input type="hidden" {...register("id")} />

          <input
            type="text"
            placeholder="Name"
            {...register("name")}
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Phone"
            {...register("phone")}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Department"
            {...register("department")}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Designation"
            {...register("designation")}
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Salary"
            {...register("salary")}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="City"
            {...register("address.city")}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="State"
            {...register("address.state")}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Pincode"
            {...register("address.pincode")}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            UPDATE
          </button>
        </form>
      </div>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  boxSizing: "border-box",
};