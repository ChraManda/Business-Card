
export default function Info() {
  return (
    <header>
        <div className='container'>
            <div className='profile-info'>
                <img className='profile-img' src="/src/assets/me.jpeg" alt="Photo of Chra Manda" />
                <h1>Chra Manda</h1>
                <h3>Fullstack developer</h3>
                <a className="website-link" href="https://www.chramanda.com" target="_blank">
                    chramanda.com
                </a>
                <div className="buttons">
                    <button className="email-button dummy-button">
                        <a href="mailto:chradoreng3@gmail.com" target="_blank">
                            <i className="fa-solid fa-envelope"></i>
                            Email
                        </a>
                    </button>
                    <button className="linkedin-button dummy-button">
                        <a href="https://www.linkedin.com/in/chra-manda-12929a28a/" target="_blank">
                            <i className="fa-brands fa-linkedin"></i>
                            LinkedIn
                        </a>
                    </button>
                </div>
            </div>
        </div>
    </header>
  )
}