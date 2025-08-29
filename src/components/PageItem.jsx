import React from "react";

export default function PageItem(props) {
    const preview = props.page.content.substring(0, 100);
    const title = props.page.title || `Entry From ${props.page.date}`

    return (
        <div className="page-item" onClick={props.onSelect}>
            <button className="btn btn-delete"
                onClick={(e) => { e.stopPropagation(); props.onDelete(); }}
            >
                Delete
            </button>

            <h3 className="page-item-title">{title}</h3>
            <p className="page-item-date">{props.page.date}</p>
            <p className="page-item-preview">
                {preview}{props.page.content.length > 100 ? '...' : ''}
            </p>
        </div>
    )
}