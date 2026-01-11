import {useState} from "react";

export default function Form(){
let [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
});

// let handleNameChange = (event) =>{
    
//     setfullName(event.target.value);
// };

// let handleUsername = (event) =>{
    
//     setfullName(event.target.value);
// };

let handleInputChange = (event)=>{
    // let fieldName = event.target.name;
    // let newValue = event.target.value;

    setFormData((currData)=>{
       // currData[fieldName] = newValue;
       
        return {...currData, [ event.target.name]: event.target.value};
    });
    
};

let handleSubmit = (event) =>{
    console.log(formData);
    event.preventDefault();
    setFormData({
        fullName: "",
        username: "",
        password: "",
    });
};

    return (
        <form  onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Nmae</label>
            &nbsp;
            <input placeholder="enter full name" type="text" 
            value={formData.fullName} 
            onChange={handleInputChange}
            id="fullName"
            name="fullName"
            />
            <br></br>
            <br></br>
             <label htmlFor="username">Username</label>
            &nbsp;
            <input placeholder="enter username" type="text" 
            value={formData.username} 
            name="username"
            onChange={handleInputChange}
            id="username"
            />

              <br></br>
            <br></br>
             <label htmlFor="password">password</label>
            &nbsp;
            <input placeholder="enter password" type="password" 
            value={formData.password} 
            name="password"
            onChange={handleInputChange}
            id="password"
            />
            <button>Submit </button>
        </form>
    );
}