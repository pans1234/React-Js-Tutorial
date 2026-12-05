import { useState } from "react"

export default function AddUser() {
    const [name, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const formSubmit = async (event) => {
        event.preventDefault();

        setAge("");
        setEmail("")
        setUserName("")
        const postURL = "http://localhost:3000/users"
        let response = await fetch(postURL, {
            method: 'POST',
            body: JSON.stringify({ name, email, age })
        })
        response = await response.json();
        if (response) {
            alert("New User Added!!")
        }
    }


    return (
        <div style={{ textAlign: "center" }}>
            <h1> Add User In Table</h1>
            <form>
                <label htmlFor="name" />
                <input type="text" id="name" value={name} placeholder="Enter Your Name" onChange={(event) => setUserName(event.target.value)} />
                <br /><br />
                <label htmlFor="email" />
                <input type="email" id="email" value={email} placeholder="Enter Your Email" onChange={(event) => setEmail(event.target.value)} />
                <br /><br />
                <label htmlFor="Age" />
                <input type="text" id="age" value={age} placeholder="Enter Your Age" onChange={(event) => setAge(event.target.value)} />
                <br /><br />
                <button onClick={(e) => formSubmit(e)}>Submit</button>
            </form>
        </div>
    )
}