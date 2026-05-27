export function Home() {
    return (
        <>
            <div
                style={{
                    maxWidth: "900px",
                    margin: "40px auto",
                    padding: "30px",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    fontFamily: "Arial"
                }}
            >
                <h1 style={{ color: "#2c3e50" }}>
                    Employee Management System
                </h1>

                <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                    This is a Full Stack Web Application developed using
                    <b> ReactJS </b> for the frontend and
                    <b> Spring Boot + Spring Data JPA </b> for the backend.
                    The application is connected with a database to store and
                    manage user data efficiently.
                </p>

                <h3>Project Features</h3>

                <ul style={{ lineHeight: "2", fontSize: "17px" }}>
                    <li>User can add/register data</li>
                    <li>User can view all records</li>
                    <li>User can update existing data</li>
                    <li>User can delete records</li>
                    <li>CRUD operations are implemented successfully</li>
                    <li>One-to-One Mapping is used between entities</li>
                    <li>REST APIs are used for frontend-backend communication</li>
                </ul>

                <p style={{ marginTop: "20px", fontSize: "17px" }}>
                    This project demonstrates the integration of frontend,
                    backend, and database technologies in a real-time full stack
                    application.
                </p>
            </div>
        </>
    );
}