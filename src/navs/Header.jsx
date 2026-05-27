import { Link } from "react-router-dom";

export function Header() {
  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "25px",
          listStyle: "none",
          padding: "15px",
          backgroundColor: "#f0f0f0",
        }}
      >
        <li style={{ listStyle: "none" }}>
          <Link to="/home" style={{ textDecoration: "none" }}>
            HOME
          </Link>
        </li>

        {/* <li style={{ listStyle: "none" }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            LOGIN
          </Link>
        </li> */}

        <li style={{ listStyle: "none" }}>
          <Link to="/register" style={{ textDecoration: "none" }}>
            REGISTER
          </Link>
        </li>

        <li style={{ listStyle: "none" }}>
          <Link to="/emprecord" style={{ textDecoration: "none" }}>
            EmpRecord
          </Link>
        </li>
      </nav>
    </>
  );
}