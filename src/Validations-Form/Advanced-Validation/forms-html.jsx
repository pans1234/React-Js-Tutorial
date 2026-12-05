import { useActionState } from "react"

export default function ValidationFormAdvanced() {
    // data --> all teh form dta will get
    // action --> fetch karna padta h taki form ka data ko get kar apye
    // pending --> untill teh form success fully submit used gor loader any API hde, diabe etc
    // useAction state akes an function taht is here handeLogin this is eventually not called dircetly but caled through its action
    // where on form action action of useActionState Hook called and then handlelOgin called --> then 
    // ensure handleOgin defined first then accessed it in useActionState hok other wise gives error that handle login not initialixzed still want to access it 

    const handleLogin = (previousData, currFormData) => {
        // this get("name") --> is actally tehname that you set inside the input of name variable 
        let name = currFormData.get("name")
        let pass = currFormData.get("password")
        let regex = /^[A-Z0-9]+$/i
        console.log("Called ============>>", name, pass)
        if (!name && name.length > 5) {
            return { error: "Name Should not empty or can not  Contain more than 5 Characters!", name, pass }
        } else if (!pass && !regex.test(pass)) {
            return { error: "Password can contain only numbers and alphabtes", name, pass }
        } else {
            return { message: "Login Done", name, pass }
        }
    }
    const [data, action, pending] = useActionState(handleLogin);
    console.log("------------data =====", data)
    return (
        <>
            <h1>Validation of Form through useAction Hook</h1>
            {
                data?.message && <span style={{ color: "green" }}>{data?.message}</span>
            }
            {
                data?.error && <span style={{ color: "red" }}>{data?.error}</span>
            }
            <form action={action}>
                <input defaultValue={data?.name} type="text" name="name" placeholder="Enter your name" />
                <br /><br />
                <input defaultValue={data?.pass} type="text" name="password" placeholder="enter Your password" />
                <br /><br />
                <button>Login</button>
                <br /><br />
            </form>
        </>
    )
}