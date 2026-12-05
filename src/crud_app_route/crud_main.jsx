import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import UserList from "./userList";
import AddUser from "./userAdd";
import UpdateUser from "./userupdtae";

export default function Crud_Main() {
    return (
        <>

            <BrowserRouter>
                <NavLink to="/">UserList</NavLink>
                <NavLink to="/adduser">Add User </NavLink>
                <Routes>
                    <Route path="/" element={<UserList />} />
                    <Route path="/adduser" element={<AddUser />} />
                    <Route path="/updateuser/:id" element={<UpdateUser />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}