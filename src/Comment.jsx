
import CommentForm from "./CommentForm";

import {useState} from "react";
import "./comment.css"
export default function Comment (){

    let [comments, setComments] = useState([{
        username: "@sk",
        remarks: "great job",
        rating: 4,
    }]);

    let addNewComment = (comment) =>{

        setComments((currComment)=>[...currComment,comment]);
       
    };

    return (
        <>
        <div>
            <h3>All Comments</h3>
            {comments.map((comment, idx) =>(
               
              <div className="comment">
            <span>{comment.remarks}</span>
            &nbsp;
            <span>(rating={comment.rating})</span>
            <p>- {comment.username}</p>
            &nbsp;
            </div>

            ))}
           
        </div>
        <hr></hr>
        <CommentForm addNewComment={addNewComment} />
        </>
    );
}