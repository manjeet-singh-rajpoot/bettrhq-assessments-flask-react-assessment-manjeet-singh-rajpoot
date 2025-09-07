
                            //Bootsrap5 Card : Contains title , description //

import React, { useContext } from 'react'
import noteContext from '../Context/noteContext'
const Noteitem = (props) => {
    const context=useContext(noteContext)
    const {deletenote}=context;
const {note , updatenote} = props;
return (
    <div className='col-md-3'>      
             <div className="card my-3" >
  <div className="card-body">
    <h5 className="card-title">{note.title}</h5>
    <p className="card-text">{note.description}</p>
          {/* deletenote icon */}
    <i className='far fa-trash-alt mx-2' onClick={(()=>{deletenote(note._id); props.showAlert("deleted Successfully ","success");})}></i>
        {/* Editenote icon */}
    <i className="fa-regular fa-pen-to-square mx-2" onClick={(()=>{updatenote(note);})}></i>
  </div>
</div>
    </div>
  )
}

export default Noteitem
