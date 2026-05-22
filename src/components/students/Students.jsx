import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

 function Students() {
    const [student, setStudent] = useState([])

    useEffect(()=> {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(res => setStudent(res.data))
        .catch(err => console.error(err))
 }, [])
  return (
    <div>
      {student.map(item => (
        <div key={item.id}>
            <h3>{item.username}</h3>
            <p>{item.name}</p>
            <em>{item.email}</em>
            <Link to={`/student/${item.id}`}>
            <button>Batafsil</button>
            </Link>
        </div>
      ))

      }
    </div>
  )
}

export default Students