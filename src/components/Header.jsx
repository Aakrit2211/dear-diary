function Header(props) {
  return (
    <header className="header">
      <h1 className="title">Dear Diary</h1>
      <div>
        <button onClick={props.onNewPage} className="btn btn-primary">
          New Page
        </button>
        <button onClick={props.onToggleList} className="btn btn-secondary" style={{marginLeft: '10px'}}>
          {props.showList ? 'Current' : 'All Pages'}
        </button>
      </div>
    </header>
  )
}

export default Header