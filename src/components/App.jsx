import { useState, useEffect } from 'react'
import Header from './Header'
import Page from './Page'
import PageList from './PageList';
import Welcome from './Welcome';

function App() {

  const [pages, setPages] = useState([]);
  const[currentPage, setCurrentPage] = useState(null);
  const[viewList, setViewList] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("oldpages");
    if (saved) {
      setPages(JSON.parse(saved)); // turn the string back into an array
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("oldpages", JSON.stringify(pages));
  }, [pages])

  function handleDelete(id) {
    setPages((prev) => {
      return prev.filter((page) => page.id !== id);
    });
    if (currentPage?.id === id) {
      const remaining = pages.filter(page => page.id !== id)
      setCurrentPage(remaining.length > 0 ? remaining[0] : null)
    }
  }

  function createPage() {
    const newPage = {
      id: Date.now(),
      title: "",
      content: "",
      date: new Date().toLocaleDateString()
    }
    setPages((prev) => [newPage, ...prev]);
    setCurrentPage(newPage);
    setViewList(false);
  }

    const updatePage = (updatedPage) => {
    setPages(prev => prev.map(page => 
      page.id === updatedPage.id ? updatedPage : page
    ))
    setCurrentPage(updatedPage)
  }

  const selectPage = (page) => {
    setCurrentPage(page)
    setViewList(false)
    
  }
  return (
    <div className='app'>
       <Header 
        onNewPage={createPage}
        onToggleList={() => setViewList(!viewList)}
        showList={viewList}
      />
      
      {viewList ? (
        <PageList 
          pages={pages}
          onSelectPage={selectPage}
          onDeletePage={handleDelete}
        />
      ) : currentPage ? (
        <Page 
          page={currentPage}
          onUpdatePage={updatePage}
        />
      ) : (
        <Welcome />
      )}
      

    </div>
  )
}

export default App
