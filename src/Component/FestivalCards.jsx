import promoImg from '../assets/mizoram.png';
import img1 from '../assets/1.jpeg';
import img2 from '../assets/2.jpeg';
import img3 from '../assets/3.jpeg';
import img4 from '../assets/4.jpeg';
import img5 from '../assets/5.jpeg';
import img6 from '../assets/6.jpeg';
import './Festival.css';

const FestivalCards = () => {
    const Mountains = [
        {
            Image: img1,
            Location: "Aizawl"
        },
        {
            Image: img2,
            Location: "Lunglei"
        },
        {
            Image: img3,
            Location: "Kawrlungtuk"
        },
        {
            Image: img4,
            Location: "Khawiva Dam"
        },
        {
            Image: img5,
            Location: "Aizawl"
        },
        {
            Image: img6,
            Location: "Aizawl Hills"
        },
    ];

    return (
        <div className="container choose-fest my-5">
            <div className="text-center  position-relative">

                {/* Top small line */}
                <div className="mb-2">
                    <span className="badge bg-success px-3 py-2">
                        Explore Nature • Experience Culture
                    </span>
                </div>

                {/* Main Title */}
                <h4 className="fw-bold mb-2 tour-section">
                    __ Mountainbliss Tours__
                </h4>

                {/* Subtitle */}
                <p className="text-muted mb-3">
                    Discover handpicked journeys across breathtaking destinations — from serene mountains to vibrant cultural festivals.
                </p>

                {/* Highlight Line */}
                <p className="fw-semibold text-primary mb-4">
                    View All Popular Tours & Start Your Adventure
                </p>

            </div>
            <div className="row g-4 justify-content-center align-items-start">
                <div className="row"></div>

                {/* Left Promo Image */}
                <div className="col-lg-5">
                    <div className="promo-wrapper">
                        <img
                            src={promoImg}
                            alt="Package"
                            className="img-fluid w-100 promo-img"
                        />
                    </div>
                </div>
                {/* Right Images */}
                <div className="col-lg-7 col d-flex flex-wrap" style={{ gap: '10px' }}>
                    {Mountains.map((mountain, index) => (
                        <div
                          
                            key={index}
                            className="festival-card col-6 col-sm-6 col-md-4 col-lg-6 p-0"
                            style={{ display: 'flex', justifyContent: 'center' }}
                        >
                            <img
                                src={mountain.Image}
                                alt={mountain.Location}
                                className="festival-img"
                                style={{ width: '100%', height: 'auto' }}
                            />

                            {/* Bottom Overlay */}
                            <div className="festival-overlay">
                                <span>{mountain.Location}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default FestivalCards;