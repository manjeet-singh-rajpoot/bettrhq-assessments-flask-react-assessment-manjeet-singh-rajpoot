
           //When Backend Api does not work so tamparery add Data // 

import { useState } from "react";
import noteContext from "../noteContext";

const NotesState =(props)=>{
  
const initialnotes=[

   {
      "_id":"1234567865dgccsr3",
      "user":"387501746jdhbcnd",
      "title":"My title",
      "description":"Please Wake up early",
      "tag":"personal",
      "date":"2021-09-03:20",
      "__v":0,
   },
   {
      "_id":"1234567865dgccsr4",
      "user":"387501746jdhbcnd",
      "title":"My title",
      "description":"Please Wake up early",
      "tag":"personal",
      "date":"2021-09-03:20",
      "__v":0,
   },
   {
      "_id":"1234567865dgccsr5",
      "user":"387501746jdhbcnd",
      "title":"My title",
      "description":"Please Wake up early",
      "tag":"personal",
      "date":"2021-09-03:20",
      "__v":0,
   },
   {
      "_id":"1234567865dgccsr6",
      "user":"387501746jdhbcnd",
      "title":"My title",
      "description":"Please Wake up early",
      "tag":"personal",
      "date":"2021-09-03:20",
      "__v":0,
   },
   {
      "_id":"1234567865dgccsr7",
      "user":"387501746jdhbcnd",
      "title":"My title",
      "description":"Please Wake up early",
      "tag":"personal",
      "date":"2021-09-03:20",
      "__v":0,
   },
   {
      "_id":"1234567865dgccsr8",
      "user":"387501746jdhbcnd",
      "title":"My title",
      "description":"Please Wake up early",
      "tag":"personal",
      "date":"2021-09-03:20",
      "__v":0,
   } 
]



const [notes,setNotes]=useState(initialnotes);

          //Add Notes 
    const addNote=(title,description,tag)=>{
      //TODO API call //
   console.log("Adding A new Node...");
       const note={
         "_id":"1234567865dgccsr3",
         "user":"387501746jdhbcnd",
         "title":title,
         "description":description,
         "tag":tag,
         "date":"2021-09-03:20",
         "__v":0,
      };
        setNotes(notes.concat(note));
    }
          //Delete a Notes
const deletenote=(id)=>{
      console.log("Delete the Item.."+id);  
      const newNotes=notes.filter((note)=>{return note._id!==id});
      setNotes(newNotes);
    }

let newNotes=JSON.parse(JSON.stringify(notes));
           //Edit A Notes
const editnote=(id,title,description,tag)=>{
          for(let i=0;i<newNotes.length;i++){
              const element=newNotes[i];
              if(element._id===id){
               newNotes[i].title=title;     
               newNotes[i].description=description;
               newNotes[i].tag=tag;
               break;
              }   
              
            }
          setNotes(newNotes);
}

    return (                    // state ,update  //
      <noteContext.Provider key='_id' value={{notes,addNote,deletenote,editnote}}>
         {props.children}
      </noteContext.Provider>

   );
}

export default NotesState