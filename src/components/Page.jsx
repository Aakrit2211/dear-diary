import React, { useEffect, useState } from "react";

export default function Page(props) {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

 useEffect(() => {
    setTitle(props.page?.title || "");
    setContent(props.page?.content || "");
  }, [props.page]);

  function handleSave(){
    props.onUpdatePage({
      ...props.page,
      title:title||`Entry From ${props.page.date}`,
      content  
    })
    setTitle("")
    setContent("")
  }

  return (
    <div className="page">
      <input 
        type="text" 
        onChange={(e)=>setTitle(e.target.value)}
        className="page-title" 
        value={title}
        placeholder={`Entry From ${props.page.date}`}  
      />

      <textarea
        className="page-content"
        onChange={(e)=>{setContent(e.target.value)}}
        placeholder="What's Poppin'?"
        value={content}
      />

      <button className="btn btn-primary" onClick={handleSave}>Save Entry</button>
    </div>
  )

}