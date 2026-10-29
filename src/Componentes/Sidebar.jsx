import style from "./Sidebar.module.css";
import {PencilLine} from 'phosphor-react'

export function Sidebar() {
   return(
        <aside className={style.sidebar}>
            <img className={style.cover} src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=500&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D,"/>
            <div className={style.profile}>
                <img className={style.avatar} src="https://avatars.githubusercontent.com/u/94076294?v=4" />
                <strong>Felipe Fróes</strong>
                <span>Web Developer</span>
            </div>
            <footer>
                <a href="#">
                    <PencilLine size={20}/>
                    Editar seu perfil
                </a>
            </footer>
        </aside>
   );
}