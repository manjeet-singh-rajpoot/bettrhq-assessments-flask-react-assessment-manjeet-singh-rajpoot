import React ,{useContext,useRef ,useState }from 'react'
import noteContext from "../Context/noteContext";
import Noteitem from './Noteitem';
import AddNote from './AddNote';
//import { useNavigate } from 'react-router-dom'
const Notes =(props)=> {
      const context=useContext(noteContext);
      const {notes , editnote}=context;
     
//     let navigate=useNavigate();
     
// useEffect(()=>{
//      if(localStorage.getItem('token')){
//         getNotes();
//      }else{
//        navigate('/login');
//      }
//   // eslint-disable-next-line
// },[])

      const ref=useRef(null);
      const refClose=useRef(null);

    const [note,setNote]=useState({
        id:"",
        etitle:"" ,
        edescription:"",
        etag:""                  
     })
const updatenote=(currentNote)=>{
 
     ref.current.click();
     setNote({
        id:currentNote._id,
        etitle:currentNote.title,
        edescription:currentNote.description,
        etag:currentNote.tag
     })
  
}
 
// const handleclick=(e)=>{
//     e.preventDefault();
//  //   addNote(note.title , note.description , note.tag);
// }

const onChange=(e)=>{
setNote({...note ,[e.target.name]:e.target.value})
}

const handleclick=(e)=>{
    console.log("Updating the Node..",note);
    editnote(note.id , note.etitle , note.edescription ,note.etag)
    refClose.current.click();
    props.showAlert("Updated Successfully ","success");
    
}

  return(
    <>
    <AddNote showAlert={props.showAlert}/>
                            {/* //start // */}
                           
                          
<button ref={ref} type="button" className="btn btn-primary d-none" data-toggle="modal" data-target="#exampleModal">
  Launch demo modal
</button>


<div className="modal fade" id="exampleModal" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog" role="document">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="exampleModalLabel">Edit Note</h5>
        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div className="modal-body">

                           {/* st1 */}
   
                           <div>
                 <div className="container my-4">
    <h3>Add A Note </h3>
   
      <form className="my-3">
        <div className="mb-3">
          <label htmlFor="etitle" className="form-label">
           Title
          </label>
          <input
            type="text"
            className="form-control"
            id="etitle"
            name='etitle'
            aria-describedby="emailHelp"
            onChange={onChange}
            value={note.etitle}
            minLength={5}
            required
          />
         
        </div>
        <div className="mb-3">
          <label htmlFor="edescription" className="form-label" >
            Description
          </label>
          <input
            type="text"
            className="form-control"
            id="edescription"
            name='edescription'
            onChange={onChange}
            value={note.edescription}
            minLength={5}
            required
          />
        </div>
       
<div className="mb-3">
          <label htmlFor="etag" className="form-label" >
             Tag
          </label>
          <input
            type="text"
            className="form-control"
            id="etag"
            name='etag'
            onChange={onChange}
            value={note.etag}
            minLength={5}
            required
          />

         
        </div>
        {/* <button type="submit" className="btn btn-primary" onClick={handleclick}>
         Add Note
        </button> */}
      </form>
      </div>
    </div>

                           {/* st2 */}

      </div>
      <div className="modal-footer">
        <button ref={refClose} type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
        <button disabled={note.etitle.length < 5 || note.edescription.length < 5} type="button" className="btn btn-primary" onClick={handleclick}>Update Note</button>
      </div>
    </div>
  </div>
</div>                        

                            {/* end */}


    <div className='row my-3'>
        <h2>Your Notes</h2><div className="container">
         {notes.length===0 && "No notes to display"}
         </div>
         {notes.map((note)=>{    
         return <Noteitem updatenote={updatenote} showAlert={props.showAlert} note={note}/>;
     })}
    </div>

    </>
  )
}

export default  Notes
