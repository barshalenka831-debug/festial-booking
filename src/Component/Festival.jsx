import Festival from '../assets/bg1.png'
import Senior from '../assets/senior.jpg'
import Adult from '../assets/adult.jpg'
import Child from '../assets/Child.jpg'
import '../App.css'
import './Festival.css'
import { useState } from "react";
import FestivalCards from './FestivalCards'
import Donotmiss from './Donotmiss'
import Navbar from './Navbar'
import Footer from './Footer'
import axios from "axios";
import Details from './Details'

const Festivals = () => {

    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [countryCode, setCountryCode] = useState("+91");
    const [adult, setAdult] = useState(1)
    const [child, setChild] = useState(0)
    const [senior, setSenior] = useState(0)
    const [city, setCity] = useState("Mizoram");
    const [isChecked, setIsChecked] = useState(false);
    const totalGuests = adult + child + senior;

    const [FormData, setFormData] = useState({
        fullname: "",
        email: "",
        number: "",
    })

    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...FormData,
            [name]: value
        });
    }

    const validateForm = () => {

        let newErrors = {}

        if (!startDate || !endDate) {
            newErrors.date = "Please select festival start and end date"
        }

        if (FormData.fullname.trim() === "") {
            newErrors.fullname = "Full Name is required"
        }

        if (FormData.email.trim() === "") {
            newErrors.email = "Email is required"
        }
        else if (!/\S+@\S+\.\S+/.test(FormData.email)) {
            newErrors.email = "Enter a valid email"
        }

        if (FormData.number.trim() === "") {
            newErrors.number = "Mobile number is required"
        }
        else if (!/^[0-9]{10}$/.test(FormData.number)) {
            newErrors.number = "Mobile number must be 10 digits"
        }
        if (!city) {
            newErrors.city = "Please select a city";
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            try {
                await axios.post("http://127.0.0.1:8000/api/booking", {
                    fullname: FormData.fullname,
                    email: FormData.email,
                    phone: countryCode + FormData.number,
                    message: FormData.message,
                    city,
                    start_date: startDate?.toISOString().split("T")[0],
                    end_date: endDate?.toISOString().split("T")[0],
                    adult,
                    child,
                    senior,
                    total_guests: totalGuests
                });

                alert("Booking Successful ✅");
                // Reset all fields
                setFormData({
                    fullname: "",
                    email: "",
                    number: "",

                });
                setCity("");
                setStartDate(null);
                setEndDate(null);
                setIsChecked(false);
                setAdult(1);
                setChild(0);
                setSenior(0);
                setErrors({});

            } catch (error) {
                alert("Form is not submitted Successfully ❌");
            }
        }
    };

    return (
        <>
            <Navbar />
            <div className="festival-section">
                <FestivalCards />

                {/* Booking Section */}
                <div className="container py-4 " id="booking">
                    <div className="row ">
                        {/* LEFT SIDE */}
                        <div className="col-md-12 ">
                            <div className="ticket-card bg-primary-subtle row p-2">

                                <h2 className="ticket-title text-center text-danger">
                                    __Book Your Free Tickets Now !__
                                </h2>

                                <p className="ticket-text text-center mb-1 ">
                                    Limited Home stay Available. Don't Miss Out! <br />
                                    <span className='fw-bold'>March/April/ May</span>
                                </p>

                                <form onSubmit={handleSubmit} className="row">

                                    {/*  City + Date */}
                                    <div className="row g-2">

                                        <div className="booking-row border d-flex align-items-center justify-content-between p-3 px-2 col-12 col-md-6 mb-1">
                                            <div className="d-flex align-items-center gap-2">
                                                <img src={Festival} alt="icon" className="ticket-icon" />
                                                <h6 className="mb-0">City</h6> &nbsp;
                                            </div>

                                            <select
                                                className="form-select w-100 w-md-auto"
                                                name="city"
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                            >
                                                <option value="Mizoram">Mizoram</option>
                                                <option value="Sikkim">Sikkim</option>
                                            </select>
                                        </div>

                                        <div className="booking-row border d-flex align-items-center justify-content-between p-3 col-12 col-md-6 mb-1">
                                            <div className="d-flex align-items-center gap-2">
                                                <img src={Festival} alt="icon" className="ticket-icon" />
                                                <h6 className="mb-0">Arrival Date</h6>&nbsp;
                                            </div>

                                            <input
                                                type="date"
                                                className="form-control w-100 w-md-auto"
                                                value={startDate ? startDate.toISOString().split("T")[0] : ""}
                                                min={new Date().toISOString().split("T")[0]}
                                                onChange={(e) => {
                                                    const start = new Date(e.target.value);
                                                    const end = new Date(start);
                                                    end.setDate(start.getDate() + 5);

                                                    setStartDate(start);
                                                    setEndDate(end);
                                                }}
                                            />
                                        </div>

                                    </div>

                                    {errors.city && <p className="text-danger small px-2">{errors.city}</p>}

                                    {startDate && endDate && (
                                        <p className="px-2 mt-1 mb-1 text-success small">                                            {startDate.toDateString()} → {endDate.toDateString()} (6 Days)
                                        </p>
                                    )}

                                    {errors.date && (
                                        <p className="text-danger small px-2">{errors.date}</p>
                                    )}

                                    {/* ✅ Guests */}
                                    <div className="row g-1 mt-0">

                                        <div className="booking-row border col-12 col-md-4">
                                            <div className="d-flex align-items-center">
                                                <img src={Adult} alt="icon" className="ticket-icon" />
                                                <h6 className="mb-0">Adult</h6>
                                            </div>

                                            <div className="counter">
                                                <button type="button" onClick={() => adult > 1 && setAdult(adult - 1)}>-</button>
                                                <span>{adult}</span>
                                                <button type="button" onClick={() => setAdult(adult + 1)}>+</button>
                                            </div>
                                        </div>

                                        <div className="booking-row border col-12 col-md-4">
                                            <div className="d-flex align-items-center gap-2">
                                                <img src={Child} alt="icon" className="ticket-icon" />
                                                <h6 className="mb-0">Child</h6>
                                            </div>

                                            <div className="counter">
                                                <button type="button" onClick={() => child > 0 && setChild(child - 1)}>-</button>
                                                <span>{child}</span>
                                                <button type="button" onClick={() => setChild(child + 1)}>+</button>
                                            </div>
                                        </div>

                                        <div className="booking-row border col-12 col-md-4">
                                            <div className="d-flex align-items-center gap-2">
                                                <img src={Senior} alt="icon" className="ticket-icon" />
                                                <h6 className="mb-0">Senior Citizens</h6>
                                            </div>

                                            <div className="counter">
                                                <button type="button" onClick={() => senior > 0 && setSenior(senior - 1)}>-</button>
                                                <span>{senior}</span>
                                                <button type="button" onClick={() => setSenior(senior + 1)}>+</button>
                                            </div>
                                        </div>

                                    </div>

                                    {/* ✅ Inputs */}
                                    <div className="row g-1">
                                        <div className="border col-12 col-md-4 pb-1"> 
                                            <input
                                            type="text"
                                            placeholder="Full Name*"
                                            className="form-control py-3"
                                            name="fullname"
                                            value={FormData.fullname}
                                            onChange={handleChange}
                                        />
                                            {errors.fullname && <p className="text-danger small">{errors.fullname}</p>}
                                        </div>

                                        <div className="mb-3 col-12 col-md-4">
                                            <input
                                                type="email"
                                                placeholder="Email Address*"
                                                className="form-control py-3"
                                                name="email"
                                                value={FormData.email}
                                                onChange={handleChange}
                                            />
                                            {errors.email && <p className="text-danger small">{errors.email}</p>}
                                        </div>

                                        <div className="mb-3 col-12 col-md-4">
                                            <div className="d-flex">
                                                <select
                                                    className="form-control me-2"
                                                    style={{ maxWidth: "100px", minWidth: "90px" }}
                                                    value={countryCode}
                                                    onChange={(e) => setCountryCode(e.target.value)}
                                                >
                                                    <option value="+91">🇮🇳 +91</option>
                                                    <option value="+1">🇺🇸 +1</option>
                                                    <option value="+44">🇬🇧 +44</option>
                                                </select>

                                                <input
                                                    type="tel"
                                                    placeholder="Mobile Number*"
                                                    className="form-control py-3"
                                                    name="number"
                                                    value={FormData.number}
                                                    onChange={handleChange}
                                                />
                                            </div>

                                            {errors.number && <p className="text-danger small">{errors.number}</p>}
                                        </div>

                                    </div>

                                    {/* ✅ Checkbox */}
                                    <div className="mb-1">
                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={(e) => setIsChecked(e.target.checked)}
                                            required
                                        /> &nbsp;
                                        I agree to the Terms & Conditions
                                    </div>

                                    {/* ✅ Button */}
                                    <button type="submit" className="book-btn mt-2 w-100">
                                        Book Now
                                    </button>

                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </div >

            <Donotmiss />
            <Details />
            <Footer />

        </>
    )
}

export default Festivals