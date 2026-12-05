import { useState } from "react"

export default function ColorMixtureParent() {
    const colors = JSON.parse(localStorage.getItem('color'))
    const [red, setRed] = useState(colors && colors.red ? colors.red : 0);
    const [green, setGreen] = useState(colors && colors.green ? colors.green : 0);
    const [blue, setBlue] = useState(colors && colors.blue ? colors.blue : 0);

    const saveColorCombination = () => {
        localStorage.setItem("color", JSON.stringify({ red, green, blue }))
    }
    return (
        <>
            <h1>Color Mixture</h1>
            <div style={{ backgroundColor: 'rgb(' + red + ',' + green + ',' + blue + ')', height: "200px", width: "200px" }}>
            </div>
            <div>
                <label htmlFor="">Red</label>
                <input type="range" min={0} max={255} onChange={(event) => setRed(event.target.value)} value={red} />
                <br /><br />
                <label htmlFor="">Green</label>
                <input type="range" min={0} max={255} onChange={(event) => setGreen(event.target.value)} value={green} />
                <br /><br />
                <label htmlFor="">Blue</label>
                <input type="range" min={0} max={255} onChange={(event) => setBlue(event.target.value)} value={blue} />
                <br /><br />
                <button onClick={saveColorCombination}>Save Color Combination</button>
            </div>
        </>
    )
}