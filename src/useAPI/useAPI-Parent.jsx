import { Suspense, use } from "react"

const fetchData = () => {
    const url = 'https://dummyjson.com/users'
    return fetch(url).then((response) => response.json())

}
// fetchData is returning teh Promise
// console.log("==============>>> user Data", fetchData())
const userResources = fetchData()
export default function UseAPIParentFunc() {
    return (
        <>
            <h1>UseAPIParentFunc From Parent  </h1>
            <Suspense fallback={<h3>Loading...</h3>}>
                <User userResources={userResources} />
            </Suspense>
        </>
    )
}


const User = ({ userResources }) => {
    const data = use(userResources)
    console.log("User Resources =====>", userResources, data.users);
    return (
        <>
            <h1>User List</h1>
            {
                data.users.map((eachUser) => {
                    return (
                        <ul key={eachUser.id}>
                            <li>{eachUser.firstName}</li>
                            <li>{eachUser.lastName}</li>
                        </ul>
                    )
                })}
        </>
    )
}