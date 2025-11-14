import { Link } from "react-router-dom"

export default function Footer() {

    return (
        <>
            <footer className="bg-light">
                <div className="container d-flex flex-column align-items-center py-3">
                    <div className="d-flex gap-3 mb-2">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <Link to="/">Home</Link>
                        <Link to="/film">Film</Link>
                    </div>
                    <div className="d-flex align-items-center gap-3 mb-2">
                        <span>Follow us</span>
                        <a href="#"><i className="bi bi-facebook fs-4 text-black"></i></a>
                        <a href="#"><i className="bi bi-twitter-x fs-4 text-black"></i></a>
                        <a href="#"><i className="bi bi-instagram fs-4 text-black"></i></a>
                    </div>
                    <div className="text-center">
                        <p className="mb-0">© 2025 CineCommenti. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}