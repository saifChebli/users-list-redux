import React from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { fetchUsers } from '../redux/actions'

const UsersList = () => {
 
  const dispatch = useDispatch()
  // const users = useSelector(state => state.users)
  // const error = useSelector(state => state.error)
  // const loading = useSelector(state => state.loading)
 
  const { users , error , loading } = useSelector(state => state)

  
  return (
    <div>
       <h1>Users List</h1>
       <button onClick={() => dispatch(fetchUsers())}>Fetch Users</button>

       {loading && <p>Loading ...</p>}
       {error && <p style={{ color : 'red'}}>Error : {error}</p>}

       <ul>
         {
          users.map(user =>(
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))
         }
       </ul>
    </div>
  )
}

export default UsersList