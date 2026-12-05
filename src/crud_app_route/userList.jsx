import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function UserList() {
    const [userData, setuserData] = useState([])
    const navigate = useNavigate()
    async function getUserDetails() {
        const url = "http://localhost:3000/users"
        let response = await fetch(url)
        response = await response.json();
        console.log("Get User Details ===========>>.", response)
        setuserData(response)
    }
    useEffect(() => {
        getUserDetails();
    }, [])

    const deleteUser = async (id) => {
        console.log("-----------> ", id)
        const deleteURL = "http://localhost:3000/users"
        let response = await fetch(deleteURL + "/" + id, {
            method: 'DELETE'
        })
        response = await response.json()
        if (response) {
            alert("User Deleted!!!");
            getUserDetails();
        }
    }

    const editUser = (id) => {
        console.log("-------> edit user Id ===>", id)
        navigate("/updateuser/" + id)
    }
    return (
        <>
            <h1>User Details In Crud Main APP</h1>
            <table border="2"
                style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    marginTop: "16px",
                    fontFamily: "Arial, sans-serif",
                }}
            >
                <thead>
                    <tr style={{ backgroundColor: "#2563eb", color: "#fff", textAlign: "left" }}>
                        <th style={{ padding: "10px 14px" }}>Name</th>
                        <th style={{ padding: "10px 14px" }}>Age</th>
                        <th style={{ padding: "10px 14px" }}>Email</th>
                        <th style={{ padding: "10px 14px" }}>Actions</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        userData.map((item, index) => {
                            return (
                                <tr key={item.id ?? index} style={{ borderBottom: "1px solid #e5e7eb" }}>
                                    <td style={{ padding: "10px 14px" }}>{item.name}</td>
                                    <td style={{ padding: "10px 14px" }}>{item.age}</td>
                                    <td style={{ padding: "10px 14px" }}>{item.email}</td>
                                    <td><button style={{ padding: "10px 14px" }} onClick={(e) => deleteUser(item.id)}>Delete</button></td>
                                    <td><button style={{ padding: "10px 14px" }} onClick={(e) => editUser(item.id)}>Edit</button></td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </>
    )
}