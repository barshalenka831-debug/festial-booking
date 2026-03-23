import Folk from '../assets/folk.png'
import Trekking from '../assets/trekking.png'
import Rafting from '../assets/rafting.png'
import spicys from '../assets/spicys.png'
import Mountain from '../assets/mountain.png'
import Views from '../assets/views.png'
import './Festival.css'

const Donotmiss = () => {
    return (
        <div className='container my-5 donotmiss'>

            <h2 className='text-center festival-title'>
                ✨ Festival <em>Highlights</em> ✨
            </h2>

            {/* Info Section */}
            <div className='row text-center mb-4 g-4 donotmiss-info mt-4'>

                <div className='col-6 col-md-2 p-3 d-flex flex-column align-items-center justify-content-center highlight-card'>
                    <img src={Folk} alt="" className="img-fluid mb-2 highlight-img" />
                    <p className="mb-0 small fw-semibold">Traditional Dance & Music</p>
                </div>

                <div className='col-6 col-md-2 p-3 d-flex flex-column align-items-center justify-content-center highlight-card'>
                    <img src={Trekking} alt="" className="img-fluid mb-2 highlight-img" />
                    <p className="mb-0 small fw-semibold">Trekking</p>
                </div>

                <div className='col-6 col-md-2 p-3 d-flex flex-column align-items-center justify-content-center highlight-card'>
                    <img src={Rafting} alt="" className="img-fluid mb-2 highlight-img" />
                    <p className="mb-0 small fw-semibold">River Rafting</p>
                </div>

                <div className='col-6 col-md-2 p-3 d-flex flex-column align-items-center justify-content-center highlight-card'>
                    <img src={spicys} alt="" className="img-fluid mb-2 highlight-img" />
                    <p className="mb-0 small fw-semibold">Authentic Mizo Food</p>
                </div>

                <div className='col-6 col-md-2 p-3 d-flex flex-column align-items-center justify-content-center highlight-card'>
                    <img src={Mountain} alt="" className="img-fluid mb-2 highlight-img" />
                    <p className="mb-0 small fw-semibold">Mountains</p>
                </div>

                <div className='col-6 col-md-2 p-3 d-flex flex-column align-items-center justify-content-center highlight-card'>
                    <img src={Views} alt="" className="img-fluid mb-2 highlight-img" />
                    <p className="mb-0 small fw-semibold">Scenic Views</p>
                </div>

            </div>

            {/* Offer Section */}
            <div className='row text-center'>
                <div className='col-12'>
                    <div className='offer-section p-5 rounded-4 shadow-lg'>
                        <h2 className='mb-3 offer-title'>
                            🚀 Don’t Miss The Biggest Travel Experience
                        </h2>

                        <p className='mb-4 offer-sub'>
                            Limited Seats Available. Book your adventure today!
                        </p>

                        <div className='d-flex flex-column flex-sm-row justify-content-center gap-3'>
                            <a className='btn btn-success px-4 py-2 fw-bold register-btn' href='#booking'>
                                👉 Register Now For Free
                            </a>

                            <a href="tel:+918730051559" className="btn btn-primary px-4 py-2 fw-bold call-btn">
                                📞 Call Now
                            </a>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Donotmiss