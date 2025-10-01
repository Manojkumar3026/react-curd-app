import { useState } from 'react';
import { Button,EditableText,InputGroup,OverlayToaster,Position} from '@blueprintjs/core';
import { useEffect,useRef} from 'react';
import './App.css';



function App() {
  const toasterRef = useRef(null);

  const[user,setUser]=useState([]);
  const[newName,setName]=useState("");
  const[newEmail,setEmail]=useState("");
  const[newWebsite,setWebsite]=useState("");
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((json) => setUser(json));

  },[])

  function addUser(){
    const name=newName.trim();
    const email=newEmail.trim();
    const website=newWebsite.trim();
    if(name && email && website){
      fetch('https://jsonplaceholder.typicode.com/users',{
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          website,
        }), 
        headers:{
          "content-type":"application/json;charset=UTF-8"
        }
      }
    ).then((response)=> response.json())
    .then((data)=>{
      setUser([...user,data]);
      toasterRef.current?.show({
          message: "User added successfully",
          intent: "success",
          timeout: 3000
    });
          setName("");
          setEmail("");
          setWebsite("");      

    })

    }
  }

  function onChangeHandler(id,key,value){
    setUser(user =>{
      return user.map(user =>{
        return user.id ===id ?  {...user,[key]:value}:user;
      })
    })
  }

  function updateUser(id){
    const users =user.find((user)=>user.id===id);
    fetch(`https://jsonplaceholder.typicode.com/users/10 `,{
        method: 'PUT',
        body: JSON.stringify(users), 
        headers:{
          "content-type":"application/json;charset=UTF-8"
        }
      }
    ).then((response)=> response.json())
    .then((data)=>{
      toasterRef.current?.show({
          message: "User update successfully",
          intent: "success",
          timeout: 3000
    });
    });
  }
function deleteUser(id){
  fetch(`https://jsonplaceholder.typicode.com/users/${id} `,{
        method: 'DELETE',
      }
    ).then((response)=> response.json())
    .then((data)=>{
      setUser((user)=>{
        return user.filter(user=>user.id !==id)
      })
      toasterRef.current?.show({
          message: "User delete successfully",
          intent: "success",
          timeout: 3000
    });
    });
      


    }
  return (
    <div className="App">
    <OverlayToaster position={Position.TOP} ref={toasterRef} />
    <table  className="bp3-html-table modifier">
      <thead>
        <tr>
        <th>id</th>
        <th>name</th>
        <th>email</th>
        <th>website</th>
        <th>action</th>
        </tr>
      </thead>
      <tbody>
        {user.map(user => 
          <tr key={user.id} >
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td><EditableText onChange={value =>onChangeHandler(user.id,"email",value)} value={user.email} /></td>
          <td><EditableText onChange={value =>onChangeHandler(user.id,"website",value)} value={user.website} /></td>
          <td>
            < Button intent="primary" onClick={()=>(updateUser(user.id))}>Update</Button> &nbsp;
            <Button intent="danger" onClick={()=>(deleteUser(user.id))}>Delete</Button>
          </td>
        </tr>
        )}
       
      </tbody>

      <tfoot>
        <tr>
          <td></td>
          <td><InputGroup value={newName}
          onChange={(e)=>setName(e.target.value)} placeholder="Enter the Name" /></td>
          <td><InputGroup value={newEmail}
          onChange={(e)=>setEmail(e.target.value)} placeholder="Enter the Email" /></td>
          <td><InputGroup value={newWebsite}
          onChange={(e)=>setWebsite(e.target.value)} placeholder="Enter the Website" /></td>
          <td><Button intent="success" onClick={addUser}>Add User</Button></td>
        </tr>
      </tfoot>
    </table>
       
    </div>
  );
}

export default App;
