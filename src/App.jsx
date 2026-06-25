import { useState , useCallback , useMemo} from 'react'

import './App.css'
import Header from './components/Header'
import Nav from './components/Nav'
import Figuer from './components/Figuer'



function App() {
  const works = [
  {
    id: "1",
    title: "work 1",
    url: "/images/img-1.jpg",
    desc: "work 1 is...",
  },
  {
    id: "2",
    title: "work 2",
    url: "/images/img-2.jpg",
    desc: "work 2 is...",
  },
  {
    id: "3",
    title: "work 3",
    url: "/images/img-3.jpg",
    desc: "work 3 is...",
  },
  {
    id: "4",
    title: "work 4",
    url: "/images/img-4.jpg",
    desc: "work 4 is...",
  },
  ]
  const [id,setId] = useState(1);

  const handleChangeMode = useCallback(_id => {
    console.log(_id);

    setId(_id);
  }, []);

  const selectedFigure = useMemo(() => works.find((w) => w.id === id) ?? works[0],);


  return (
    <>
      <Header/>
      <Nav data={works} id={id} onChangeMode={handleChangeMode} />
      <Figuer 
      title={selectedFigure?.title}
      url={selectedFigure?.url}
      desc={selectedFigure?.desc}
      />
    </>
  )
}

export default App
