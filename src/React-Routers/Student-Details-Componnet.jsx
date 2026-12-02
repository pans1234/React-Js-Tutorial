import { Link, useParams } from "react-router"

export default function StudentDetails() {
    const incomingStudentId = useParams()
    console.log("User Id ==========> from studnet detais ", incomingStudentId)
    return (
        <>
            <h1>Students Details Page Load</h1>
            <h4>Student Details are of Id no : {incomingStudentId.studentId}</h4>
            <button><Link to="/College">Back to Student List</Link></button>
        </>
    )
}