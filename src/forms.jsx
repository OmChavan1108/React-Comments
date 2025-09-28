import { useState } from "react";

export default function Forms(){
    const [formData,SetformData]=useState({
        fullname:"",
        username:"",
        password:""
    })


    const formChange=(event)=>{
       SetformData((currData)=>{
        return {...currData,[event.target.name]:event.target.value}    //event.target.name=which filed is changed
       })                                                    //event.target.value=what value is assign in that field
    }

    const handleSubmit=(event)=>{
      event.preventDefault();
      console.log(formData)
      SetformData(
       {
        fullname:"",
        username:"",
        password:""
       }
      )
    }

    return(
        <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullname">Full Name</label>
            <input type="text" id="fullname" placeholder="Enter" value={formData.fullname} onChange={formChange}
            name="fullname"/>     <br /> <br />
             
            <label htmlFor="username">UserName</label>
            <input type="text" id="username" placeholder="Enter" value={formData.username} onChange={formChange}
            name="username"/> <br /> <br />

            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter" value={formData.password} onChange={formChange}
            name="password"/>
            <button>Submit</button>

        </form>
            
        </div>
    )
}