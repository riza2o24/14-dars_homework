import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"


function SingleRoute() {
    const [student, setStudent] = useState([])
    const params = useParams()
    console.log(params)



    useEffect(()=> {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(res => setStudent(res.data))
        .catch(err => console.error(err))
    }, [])

    const user = student.find(s=> s.id === parseInt(params.id))

    if(!user){
        return <h1>loding......</h1>
    }


  return (
    <div>
      <Link to={'/'}>Orqaga</Link>

      <div>
        <h4>{user.name}</h4>
        <h4>{user.email}</h4>
      </div>
    </div>
  )
}

export default SingleRoute
