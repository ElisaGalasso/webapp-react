import { Link } from "react-router-dom"

export default function Header() {

    const menu = [
        {
            id: 1,
            nome: "Home",
            link: "/"
        },
        {
            id: 2,
            nome: "Film",
            link: "/film"
        }
    ]

    return (
        <>

            <header>
                <nav
                    className="navbar navbar-expand-md navbar-light bg-light">
                    <div className="container">
                        <a className="navbar-brand" href="#">CineCommenti
                            <i className="bi bi-camera-reels-fill ps-2"></i>
                        </a>
                        <button
                            className="navbar-toggler d-lg-none"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapsibleNavId"
                            aria-controls="collapsibleNavId"
                            aria-expanded="false"
                            aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="collapsibleNavId">
                            <ul className="navbar-nav me-auto mt-2 mt-lg-0">
                                {menu.map((item) => (
                                    <li className="nav-item" key={item.id}>
                                        <Link className="nav-link" to={item.link}>
                                            {item.nome}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <form className="d-flex my-2 my-lg-0">
                                <input
                                    className="form-control me-sm-2"
                                    type="text"
                                    placeholder="Search" />
                                <button
                                    className="btn btn-outline-dark my-2 my-sm-0"
                                    type="submit">
                                    Search
                                </button>
                            </form>
                        </div>
                    </div>
                </nav>

            </header>
        </>

    )
}