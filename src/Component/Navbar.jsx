import Logo from '../assets/Logo.png'
import Festival from '../assets/bg1.png'

const Navbar = () => {
  return (
    <div>
      {/* NAVBAR */}
      <nav
        className="navbar  navbar-blur"
        style={{
          position: "absolute",
          width: "100%",
          zIndex: 10,
        }}
      >
        <div className="d-flex justify-content-between align-items-center  px-md-4 w-100 flex-wrap">
          {/* Logo */}
          <a className="navbar-brand m-0" href="/">
            <img src={Logo} alt="Logo" height="110" />
          </a>

          {/* Button */}
          <a
            className="btn btn-gradient fw-bold px-4 py-3"
            href="#booking"
          >
            Register For Free ✨
          </a>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        className="Festival d-flex align-items-end justify-content-center" style={{
          minHeight: "100vh",
          backgroundImage: `url(${Festival})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative"
        }}
      >
        <div className="overlay"></div>

        {/* Content */}
        <div className="main-container text-center position-relative pb-5 mb-2">
          <div className="content-box mx-auto">

            <h3 className="main-title mb-3 mt-2">
              Mizoram's Largest Festivals 2026
            </h3>

            <p className="text-light fw-bold mb-4">
              Cultural Performances • Adventure Activities • Local Experiences 🎉
            </p>

            <a href="#booking" className="btn btn-light px-4 py-2 fw-bold">
              Limited Home stay Available. Don't Miss Out!
            </a>
          </div>
        </div>

      </section>

    </div>
  )
}

export default Navbar