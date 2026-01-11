
import {useState} from "react";
import {useFormik} from "formik";

 const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'usernam can not be empty';
   } else if (!username) {
     errors.username = 'username can not be empty';
   }
 
  
 
   return errors;
 };

export default function CommentForm ({addNewComment}) {


    // let [formData, setFormData] = useState({
    //     username: "",
    //     remarks: "",
    //     rating: 5,
    // }) ;

       const formik = useFormik({
     initialValues: {
       username: '',
       remarks: '',
      rating: '',
     },
     validate,
     onSubmit: values => {
       alert(JSON.stringify(values, null, 2));
     },
   });

   // let [isValid, setIsValid] = useState(true);

    // let handleInputChange = (event) =>{
    //     setFormData((currData) =>{
    //         return {...currData, [event.target.name]: event.target.value};
    
    //     });
    // };

    // let handleSubmit = (event) =>{
     
    //     if(!formData.username){
    //         console.log("username is null");
    //         setIsValid(false);
    //          event.preventDefault();
    //          return;
    //     }

    //     console.log(formData);
    //     addNewComment(formData);
        
    //     setFormData({
    //         username: "",
    //          remarks: "",
    //          rating: 5,
    //     });
    // };

    return (
        <div>
        <h4>Give a comment </h4>
       <form onSubmit={formik.handleSubmit}>
        <label htmlFor="username">username</label> &nbsp;
        <input placeholder="username" type="text" 
        value={formik.values.username}
        onChange={formik.handleChange}
        id="username"
        name="username"
        />
        {formik.errors.username ? <p style={{color: "red" }}>{formik.errors.username}</p> : null}
       
        <br></br>
        <br></br>
        <label htmlFor="remark">Remark</label>
        &nbsp; &nbsp;
        <textarea value={formik.values.remarks}
         placeholder="add few remarks"
         onChange={formik.handleChange}
         id="remarks"
         name="remarks"
         >
          </textarea>
        <br></br><br></br>
        <label htmlFor="rating">rating</label> &nbsp;
        <input placeholder="rating" type="number"
         min={1} max={5}
         value={formik.values.rating}
         onChange={formik.handleChange}
         id="rating"
         name="rating"
         />
        <br></br>
        <br></br>
        <button type="submit">Add Comment</button>
        </form>
        </div>
    );
}