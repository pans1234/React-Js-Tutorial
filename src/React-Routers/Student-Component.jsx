import { Link } from "react-router"

export default function Student() {
    const studentData = [
        { id: 1, name: 'Payal' },
        { id: 2, name: 'Pari' },
        { id: 3, name: 'Subin' },
        { id: 4, name: 'Nilam' },
        { id: 5, name: 'Aditya' }
    ]
    return (
        <>
            <h1>Students List Page Load</h1>
            {
                studentData?.map((item, index) => {
                    return (
                        <div key={index}>
                            <h4><Link to={"/College/stu-detail/" + item.id}>{item.name}</Link></h4>
                        </div>
                    )
                })
            }
        </>
    )
}