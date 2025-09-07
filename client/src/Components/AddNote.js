 
                   
                   //Add Notes : Contains functionality to add any Notes //

import React, { useState} from 'react'
import noteContext from '../Context/noteContext';
import { useContext } from 'react';
const AddNote = (props) => {
    const context=useContext(noteContext);
    const {addNote}=context;
      
  

     const [note,setNote]=useState({
        title:"" ,
        description:"",
        tag:""                  

     })
    const handleclick=(e)=>{
        e.preventDefault();
        addNote(note.title , note.description , note.tag);
        setNote({
          title:"" ,
          description:"",
          tag:""                  
       })
       props.showAlert("Added Successfully","success");
    }

    const onChange=(e)=>{
setNote({...note ,[e.target.name]:e.target.value})
    }
  return (
    <div>
                 <div className="container my-4">
    <h3>Add A Note </h3>
   
      <form className="my-3">
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
           Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            name='title'
            aria-describedby="emailHelp"
            onChange={onChange}
             minLength={5}
            required
            value={note.title}

            
          />
         
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label" >
            Description
          </label>
          <input
            type="text"
            className="form-control"
            id="description"
            name='description'
            onChange={onChange}
            minLength={5}
            required
            value={note.description}
            
          />
        </div>
       
<div className="mb-3">
          <label htmlFor="tag" className="form-label" >
             Tag
          </label>
          <input
            type="text"
            className="form-control"
            id="tag"
            name='tag'
            onChange={onChange}
             minLength={5}
            required
            value={note.tag}
          />

                     
        </div>
   
                  {/* Title : title length should be leass than 5 */}
                   {/* Description : Description length should be leass than 5 */}

        <button disabled={note.title.length < 5 || note.description.length < 5} type="submit" className="btn btn-primary" onClick={handleclick}>
         Add Note
        </button>
      </form>
      </div>
    </div>
  )
}

export default AddNote
