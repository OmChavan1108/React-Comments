import { useState } from "react";
import './comment.css'

export default function Comment(){
  const [comment,setComment]=useState({
    username:"",
    review:"",
    rating:""

  })

  const handler=(event)=>{
    setComment((currValue)=>{
        return{...currValue,[event.target.name]:event.target.value}
    })
  }

   const handleStarClick = (value) => {
    setComment((currValue) => {
      return { ...currValue, rating: value };
    });
  };

  const onSubmit=(event)=>{
    event.preventDefault();
    console.log(comment)
    setComment({
        username:"",
        review:"",
        rating:0
    })
  }

     return (
        <div className="comment-container">
            <form onSubmit={onSubmit} className="comment-form" >
                <h2>Leave a Review</h2>
                <label htmlFor="user">Username:</label>
                <input type="text" placeholder="Enter Username" name="username" value={comment.username} 
                onChange={handler} id="user"  /> 

                <label htmlFor="rev">Review:</label> 
                <textarea name="review" id="rev" placeholder="Enter Review"  onChange={handler}
                 value={comment.review}></textarea> 

                <label htmlFor="rate">Rating</label>
                 <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={star <= comment.rating ? "star filled" : "star"}
              onClick={() => handleStarClick(star)}
            >
              ★
            </span>
          ))} </div>

                <button style={{backgroundColor:"green"}}>Submit</button>
            </form>
        </div>
     )
}