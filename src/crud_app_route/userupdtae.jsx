import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router";

export default function UpdateUser() {
    const { id } = useParams()
    // this above id is sae as mentioned in the Route while deigining update 
    // <Route path="/updateuser/:id" element={<UpdateUser />} />
    const navigate = useNavigate()
    const [name, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const getUserData = async () => {
        const url = "http://localhost:3000/users/" + id;
        let response = await fetch(url);
        response = await response.json();
        setAge(response.age);
        setEmail(response.email);
        setUserName(response.name);
    }

    useEffect(() => {
        getUserData();
    }, [])

    const updateUser = async (e) => {
        e.preventDefault()
        const updateUrl = "http://localhost:3000/users/" + id;
        let res = await fetch(updateUrl, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, age, email })
        });
        res = await res.json();
        if (res) {
            alert("User Data Updated!!!")
        }
        navigate("/");
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Update User In Table</h1>
            <form onSubmit={(e) => updateUser(e)}>
                <label htmlFor="name" />
                <input type="text" id="name" value={name} placeholder="Enter Your Name" onChange={(event) => setUserName(event.target.value)} />
                <br /><br />
                <label htmlFor="email" />
                <input type="email" id="email" value={email} placeholder="Enter Your Email" onChange={(event) => setEmail(event.target.value)} />
                <br /><br />
                <label htmlFor="Age" />
                <input type="text" id="age" value={age} placeholder="Enter Your Age" onChange={(event) => setAge(event.target.value)} />
                <br /><br />
                <button type="submit">Update</button>
            </form>
        </div>
    )
}