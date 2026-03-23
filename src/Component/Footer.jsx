import './Festival.css'
import footerImg from '../assets/foooter2.jpg'

const Footer = () => {
    return (
        <footer 
            className="footer text-white py-5 mt-5"
            style={{ 
                backgroundImage: `url(${footerImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}
        >
            {/* Dark Overlay */}
            <div className="footer-overlay"></div>

            <div className="container text-center position-relative">

                <h5 className="mb-3 fw-bold">
                    🎉 Unlimited Fun • Unlimited Entertainment
                </h5>

                <p className="mb-3">
                    📞 Contact Us <br />
                    +91 8730 051 559| +91 8730 051 559
                </p>

                <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-4">
                    <a href="#booking" className="btn btn-light px-4 py-2 fw-bold">
                        🎟️ Register Now For Free
                    </a>
                    <a href="tel:+918730051559" className="btn btn-warning px-4 py-2 fw-bold">
                        📞 Call Now
                    </a>
                </div>

                <p className="mb-2 small">
                    <a href="#" className="text-white fw-bold text-decoration-underline me-2">
                        Privacy Policy
                    </a> 
                    · 
                    <a href="#" className="text-white  fw-bold text-decoration-underline ms-2">
                        Terms & Conditions
                    </a>
                </p>

                <p className="fw-bold">
                    © 2026 Mountainbliss • Designed by THYO
                </p>
            </div>
        </footer>
    )
}

export default Footer