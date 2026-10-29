// Todos os componentes do React precisa do JSX = JavaScript + XML (HTML)
import {Header} from './Componentes/Header';
import {Post} from './Componentes/Post';
import { Sidebar } from './Componentes/Sidebar';

import style from './App.module.css';

import './global.css';

export function App() {
  return (
    <div>
      <Header />
      <div className={style.wrapper}>
        <Sidebar />
        <main>
        <Post 
        author="Felipe Froes"
        content= "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam dolor recusandae quisquam unde laudantium veniam delectus, et porro omnis blanditiis, quibusdam possimus doloribus, quos nostrum praesentium esse ducimus explicabo ea?"
        />
        <Post 
        author="Lucas"
        content="Um novo post muito legal"
        />
        </main>
      </div>
    </div>
  )
}