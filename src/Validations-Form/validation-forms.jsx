import { useState } from "react"
import './validation.css'
export default function VlidationForm() {
    const [name, setName] = useState('');
    const [password, setPassword] = useState();
    const [nameErr, setNameErr] = useState(undefined)
    const [passwordErr, setPasswordErr] = useState();

    const handleName = (event) => {
        console.log(event.target.value)
        if (event.target.value.length > 8) {
            setNameErr("Please enter a valid User nME ATLEstast 8 chaacter");
        } else {
            setNameErr("")
        }
    }

    const handlePassword = (event) => {
        console.log(event.target.value);
        let regex = /^[A-Z0-9]/i
        if (!regex.test((event.target.value) || !(event.target.value.length < 8))) {
            setPasswordErr("Password shoudl have atleast 8 character and wit characters and numbers");
        } else {
            setPasswordErr("")
        }
    }

    return (
        <>
            <h1>Validation of Form</h1>
            <input className={nameErr ? 'error' : ''} type="text" placeholder="Enter your name" onChange={(event) => handleName(event)} />
            <span className="red-color">{nameErr && nameErr}</span>
            <br /><br />
            <input type="text" className={passwordErr ? 'error' : ''} placeholder="enter Your password" onChange={(e) => handlePassword(e)} />
            <span className="red-color">{passwordErr && passwordErr}</span>

            <br /><br />
            <button disabled={nameErr || passwordErr}>Submit</button>
            <br /><br />
        </>
    )
}