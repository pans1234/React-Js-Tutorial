import { useReducer } from "react"
const emptyData = {
    name: '',
    city: '',
    address: '',
    password: '',
    email: ''
}

const reducerFunc = (data, action) => {
    return {
        ...data, [action.type]: action.val
    }
}

export default function UseReducerHooks() {

    const [state, dispatch] = useReducer(reducerFunc, emptyData);
    // satte maintain state of all teh nput fields
    // dispatch wll help you to cal userEducer on nay chage ofteh input u can call it through disptch
    // usereducer will take two argument one is func definition and other is : emptydataSet of all teh inputs
    console.log("from inside usereducer Function ------->", state)
    return (
        <>
            <h1> Use Reducer</h1>
            <input type="text" onChange={(event) => dispatch({ val: event.target.value, type: 'name' })} placeholder="enter name" />
            <br /><br />
            <input type="text" onChange={(event) => dispatch({ val: event.target.value, type: 'password' })} placeholder="enter password" />
            <br /><br />
            <input type="text" onChange={(event) => dispatch({ val: event.target.value, type: 'city' })} placeholder="enter city" />
            <br /><br />
            <input type="text" onChange={(event) => dispatch({ val: event.target.value, type: 'address' })} placeholder="enter address" />
            <br /><br />
            <input type="email" onChange={(event) => dispatch({ val: event.target.value, type: 'email' })} placeholder="enter email" />
            <br /><br />
            <ul>
                <h1>Details of teh User</h1>
                <li>Name: {state.name}</li>
                <li>Email: {state.email}</li>
                <li>City: {state.city}</li>
                <li>Password: {state.password}</li>
                <li>Address: {state.address}</li>

            </ul>
            <button>Add Details</button>
        </>
    )
}