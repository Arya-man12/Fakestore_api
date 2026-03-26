import { use } from "react"
import { useState } from "react"

const LoginForm = () => {
    const[username,setUsername]=useState('')
    const[password,setPassword]=useState('')
    const handleSubmit =(e) => {
        e.preventDefault()
        alert('Username:  $(username),Password $(password):')
        setUsername('')
        setPassword('')
    }
    return(
        <div>
            <h1>
                Login
            </h1>
            <form onSubmit={handleSubmit}>
<div>
    <label>Username</label>
    <input type='text' value={username}
    onChange={(e)=>setUsername(e.target.value)}/>
  <label>Password:</label>
  <input type='password' value={password}
  onChange={(e) => setPassword(e.target.value)} />
 <button type='submit'>Login</button>
   </div>
   </form>
   </div>
    );
}
export default LoginForm;