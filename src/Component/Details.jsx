import img1 from '../assets/1.jpeg'
import img2 from '../assets/2.jpeg'
import img3 from '../assets/3.jpeg'
import img4 from '../assets/4.jpeg'
import img5 from '../assets/5.jpeg'
import img6 from '../assets/6.jpeg'
import './Festival.css';
const Details = () => {
    const Days = [
        {
            dayTitle: "Day 1: Arrival in Aizawl",
            image: img1,
            description: "We arrive in Aizawl, a serene city perched atop rolling mountain ridges, where colorful houses and bustling markets hint at the vibrant local culture. As evening falls, the Aizawl Skywalk offers breathtaking views of the sunset behind layers of misty hills, creating a magical panorama that lingers in memory.",
            highlights: [
                { icon: "fa-solid fa-street-view", title: "Location", text: "Aizawl, Mizoram – perched on scenic mountain ridges" },
                { icon: "fa-regular fa-clock", title: "Best Time to Visit", text: "Evening, to enjoy the sunset at the Skywalk" },
                { icon: "fa-solid fa-binoculars", title: "Experience", text: "Panoramic views of endless hills and valleys" },
                { icon: "fa-solid fa-people-group", title: "Culture", text: "Explore local life, markets, and hilltop communities" },
                { icon: "fa-solid fa-photo-film", title: "Photography", text: "Perfect spot for capturing the golden hour over the mountains" },
            ]
        },
        {
            dayTitle: "Day 2: Thenzawl & Tuirihiau Waterfall",
            image: img2,
            description: "The road calls as we drive south through Thenzawl towards Lunglei. Along the way, we stop at the magical Tuirihiau Waterfall, a natural wonder where you can actually walk behind the cascading water, feeling the cool mist and hearing the thunder of the falls. The surrounding forest adds a lush, tranquil atmosphere, making it a truly immersive nature experience.",
            highlights: [
                { icon: "fa-solid fa-street-view", title: "Location", text: "Thenzawl → Lunglei, Mizoram" },
                { icon: "fa-solid fa-cloud-sun", title: "Attraction", text: "Tuirihiau Waterfall – walk behind the falls" },
                { icon: "fa-solid fa-person-hiking", title: "Adventure", text: "trails and paths through the surrounding forest" },
                { icon: "fa-solid fa-leaf", title: "Nature", text: "Dense greenery and peaceful forest surroundings" },
            ]
        },
        {
            dayTitle: "Day 3: Jungle Trail to Kawrlungtuk",
            image: img3,
            description: "Today we leave the road behind and embark on a jungle trail that takes us deep into Kawrlungtuk. The trail winds through untouched forests, where rivers quietly flow and the sounds of nature dominate. This immersive experience allows you to feel completely connected with the pristine wilderness, far from the bustle of towns and cities.",
            highlights: [ 
                { icon: "fa-solid fa-street-view", title: "Location", text: "Dense forests and rivers along the trail" },
                { icon: "fa-solid fa-dove", title: "Nature", text: "Rivers flowing through untouched forests" },
                { icon: "fa-solid fa-otter", title: "Wildlife", text: "Spot birds and small wildlife along the way" },
                { icon: "fa-solid fa-photo-film", title: "Photography", text: "Capture lush greenery, streams, and serene" },
            ] 
        },
        {
            dayTitle: "Day 4: Khawiva Dam Adventure",
            image: img4,
            description: "Adventure calls at Khawiva Dam, where the rugged cliffs and cascading waterfalls set the stage for an adrenaline-filled day. Here, you can experience the thrill of rappelling down steep rock faces surrounded by the dramatic beauty of the mountains. The combination of natural beauty and adventure makes this a highlight of the journey.",
            highlights: [
                { icon: "fa-solid fa-street-view", title: "Location", text: "Khawiva Dam – scenic waterfalls and cliffs" },
                { icon: "fa-solid fa-person-falling", title: "Adventure", text: "Rappelling and cliff exploration" },
                { icon: "fa-solid fa-mountain", title: "Scenery", text: "Stunning mountainous landscapes and panoramic views" },
                { icon: "fa-solid fa-photo-film", title: "Photography", text: "Capture dramatic landscapes and waterfalls" },
                { icon: "fa-solid fa-heart", title: "Experience", text: "A perfect mix of adventure and natural beauty" },
            ]
        },
        {
            dayTitle: "Day 5: Return to Aizawl",
            image: img5,
            description: "The journey slowly circles back to Aizawl, giving us one last chance to savor the serene beauty of Mizoram’s hills. We drive through winding mountain roads and quaint hill towns, soaking in the peaceful landscapes and reflecting on the adventures of the past days. It’s a gentle, scenic day that prepares us for the conclusion of our trip.",
            highlights: [
                { icon: "fa-solid fa-road", title: "Scenic Drive", text: "Winding roads through mountains and hills" },
                { icon: "fa-solid fa-mountain", title: "Landscape", text: "Quiet hill towns and lush greenery" },
                { icon: "fa-solid fa-photo-film", title: "Photography", text: "Capture the last scenic vistas of the journey" },
                { icon: "fa-solid fa-heart", title: "Experience", text: "A relaxing, reflective day before returning to Aizawl" },
                { icon: "fa-solid fa-feather-pointed", title: "Culture", text: "Observe local village life along the route" },
            ]
        },
        {
            dayTitle: "Day 6: Farewell Morning",
            image: img6,
            description: "The final morning dawns over the hills, with crisp mountain air and golden sunlight bathing the valleys. Bags are packed, hearts are full, and the memories of the journey linger. Even as we prepare to leave, the mountains seem to call us back, reminding us of their serene beauty and the adventures we’ve experienced.",
            highlights: [
                { icon: "fa-solid fa-sun", title: "Morning Views", text: "Sunrise over the mountain ridges" },
                { icon: "fa-solid fa-heart", title: "Experience", text: "Memories of an unforgettable trip" },
                { icon: "fa-solid fa-mountain", title: "Scenery", text: "Panoramic views of valleys and hills" },
                { icon: "fa-brands fa-hugging-face", title: "Preparation", text: "Bags packed, ready for departure" },
                { icon: "fa-solid fa-photo-film", title: "Photography", text: "Capture the last moments of the mountains" },
            ]
        },
    ];

    return (
        <div className="container my-5" id="viewdetails">
            {Days.map((day, index) => (
                <div className="card aizawl-card col-md-10 mx-auto shadow-sm mb-5" key={index}>
                    {/* Card Header */}
                    <div className="card-header aizawl-header text-white">
                        <i className="fa-regular fa-calendar-days me-2"></i> {day.dayTitle}
                    </div>

                    {/* Card Body */}
                    <div className="card-body row g-4">
                        {/* Image Left */}
                        <div className="col-md-4">
                            <img src={day.image} alt={day.dayTitle} className="img-fluid rounded shadow" />
                        </div>

                        {/* Content Right */}
                        <div className="col-md-8">
                            <p>{day.description}</p>

                            {/* Key Highlights */}
                            <ul className="list-unstyled highlights-list">
                                {day.highlights.map((item, i) => (
                                    <li key={i} className="d-flex align-items-start mb-3">
                                        <i className={`${item.icon} text-primary me-3`}></i>
                                        <div>
                                            <strong>{item.title}:</strong> {item.text}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Details;