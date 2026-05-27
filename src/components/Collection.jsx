import { useState } from "react";
import "./Collection.css";

const Collection = () => {

    const [active, setActive] = useState(0);

    const [overlayIndex, setOverlayIndex] = useState(null);

    const [selectedPhoto, setSelectedPhoto] = useState("");

    const data = [

        {
            title: "Sleepy Cat",
            subtitle: "Sleepy Cat",

            description:
                "Cute cat sleeping peacefully on the grass.",

            photos: [
                "/149.jpeg",
                "/138.jpeg",
                "/153.jpeg"
            ]
        },

        {
            title: "Birds House",
            subtitle: "Birds House",

            description:
                "Birds house on a tree branch.",

            photos: [
                "/147.jpeg",
            ]
        },

        {
            title: "Old Singers",
            subtitle: "Old Singers",

            description:
                "Two old singers captured beautifully.",

            photos: [
                "/144.jpeg",
                "/51.jpeg",
                "/45.jpeg",
            ]
        },

        {
            title: "Drinks",
            subtitle: "Drinks",

            description:
                "Friends enjoying drinks together.",

            photos: [
                "/148.jpeg",

            ]
        },

        {
            title: "Friends Night",
            subtitle: "Friends Night",

            description:
                "A beautiful unforgettable night with friends.",

            photos: [
                "/181.jpeg",
                "/183.jpeg"
            ]
        },

        {
            title: "Flowers",
            subtitle: "Flowers",

            description:
                "White flowers symbolizing purity and beauty.",

            photos: [
                "/150.jpeg",
                "/170.jpeg",
                "/151.jpeg",
                "/175.jpeg"
            ]
        },

        {
            title: "Dining Table",
            subtitle: "Dining Table",

            description:
                "A cozy dining table set for a peaceful evening.",

            photos: [
                "/140.jpeg",
                "/157.jpeg",
                "/155.jpeg"
            ]
        },

        {
            title: "Art",
            subtitle: "Art",

            description:
                "A captivating piece of art displayed beautifully.",

            photos: [
                "/88.jpeg",
                "/137.jpeg"
            ]
        },

        {
            title: "Snow",
            subtitle: "Snow",

            description:
                "Beautiful snowfall covering the landscape.",

            photos: [
                "/127.jpeg",
                "/126.jpeg",
                "/125.jpeg",
                "/128.jpeg",
                "/188.jpeg",
                "/132.jpeg",
                "/23.jpeg",

            ]
        },

        {
            title: "Ice Cream",
            subtitle: "Ice Cream",

            description:
                "Sweet ice cream moments on warm days.",

            photos: [
                "/167.jpeg",
            ]
        }

    ];

    return (

        <div className="nature-container">

            <section className="hero">

                <div className="hero-content">

                    <h1>
                        Collections <span>of Life</span>
                    </h1>

                    <p>
                        Here, we transform moments into timeless memories filled with emotion and beauty.
                    </p>

                </div>

            </section>

            <spline-viewer
                url="https://prod.spline.design/ck-rB6GS8iiB4Div/scene.splinecode"
                className="robot-frame"
            ></spline-viewer>

            <section className="nature-section">

                <div className="nature-gallery">

                    {data.map((item, index) => (

                        <button
                            key={index}

                            type="button"

                            className={`nature-card ${active === index ? "active" : ""}`}

                            onClick={() => {

                                setActive(index);

                                setOverlayIndex(index);

                                setSelectedPhoto(item.photos[0]);

                            }}
                        >

                            <img
                                src={item.photos[0]}
                                alt={item.title}
                            />

                            <div className="card-overlay">

                                <h3>{item.title}</h3>

                                <span>{item.subtitle}</span>

                            </div>

                        </button>

                    ))}

                </div>

                <div className="nature-info">

                    <span>{data[active].subtitle}</span>

                    <h2>{data[active].title}</h2>

                    <p>{data[active].description}</p>

                </div>

            </section>

            {overlayIndex !== null && (

                <div className="nature-overlay">

                    <div className="overlay-image">
                        <img src={selectedPhoto} alt="Selected collection" />
                    </div>

                    <button
                        type="button"

                        className="overlay-close"

                        onClick={() => setOverlayIndex(null)}
                    >
                        ×
                    </button>

                    <div className="overlay-content">

                        <span>
                            {data[overlayIndex].subtitle}
                        </span>

                        <p>
                            {data[overlayIndex].description}
                        </p>

                        <div className="overlay-gallery">

                            {data[overlayIndex].photos.map((photo, i) => (

                                <img
                                    key={i}

                                    src={photo}

                                    alt=""

                                    onClick={() => setSelectedPhoto(photo)}

                                    className={
                                        selectedPhoto === photo
                                            ? "active-thumb"
                                            : ""
                                    }
                                />

                            ))}

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

};

export default Collection;