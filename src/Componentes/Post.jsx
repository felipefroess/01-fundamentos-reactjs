import style from './Post.module.css';

export function Post(){
    return(
        <article className={style.post}>
            <header>
                <div className={style.author}>
                    <img className= {style.avatar}src="https://avatars.githubusercontent.com/u/94076294?v=4" />
                    <div className={style.authorInfo}>
                        <strong>Felipe Fróes</strong>
                        <span>Web Developer</span>
                    </div>
                </div>
                <time title="27 de Outubro às 23:54h" dateTime="2026-10-27 23:54:20">Publicado há 1h</time>
            </header>
            <div className={style.content}>
                <p>Fala galeraa 👋</p>

                <p>Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀</p>

                <p><a href="">jane.design/doctorcare</a></p>
                <p>
                    <a href="">#novoprojeto</a>{' '}
                    <a href="">#nlw</a> {' '}
                    <a href="">#rocketseat</a>{' '}
                </p>
            </div>
        </article>
    )
}