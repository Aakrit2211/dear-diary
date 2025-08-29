import React, { useState, useEffect } from "react";
import PageItem from "./PageItem";

export default function PageList(props) {

    if(props.pages.length===0){
        return (
            <div className="welcome">
                <h2>Feels So Empty...</h2>
                <p>Write what's on your mind by clicking "New Page"!</p>
            </div>
        )

    }    
    return (
        <div className="page-list">
            {
                props.pages.map((page)=>{
                    return (
                        <PageItem 
                            key={page.id}
                            page={page}
                            onSelect={()=>props.onSelectPage(page)}
                            onDelete={()=>props.onDeletePage(page.id)}
                        />
                    )
                })
            }
        </div>
    )

}