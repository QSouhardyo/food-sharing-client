import React from 'react';

const Banner = () => {
    return (
        <div className="carousel w-full mt-6 rounded-2xl h-[70vh]">

            <div id="slide1" className="carousel-item relative w-full">
                <img
                    src="https://i.ibb.co/XfkXMqdT/drawing.jpg"
                    className="w-full object-cover rounded-2xl"
                    alt="Drawing & Painting"
                />
                <div className="absolute flex items-center h-full left-0 right-0  bg-opacity-50 rounded-2xl text-white justify-center text-center px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Express Your Creativity</h2>
                        <p className="text-lg">Join our Drawing & Painting circles and bring your imagination to life on canvas.</p>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>


            <div id="slide2" className="carousel-item relative w-full">
                <img
                    src="https://i.ibb.co/M5QPNd89/cook.jpg"
                    className="w-full object-cover rounded-2xl"
                    alt="Cooking"
                />
                <div className="absolute flex items-center h-full left-0 right-0  bg-opacity-50 rounded-2xl text-white justify-center text-center px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Cook, Share & Enjoy</h2>
                        <p className="text-lg">Discover new recipes and share your culinary skills with local cooking enthusiasts.</p>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>


            <div id="slide3" className="carousel-item relative w-full">
                <img
                    src="https://i.ibb.co/1ff1VCyQ/reading.jpg"
                    className="w-full object-cover rounded-2xl"
                    alt="Reading"
                />
                <div className="absolute flex items-center h-full left-0 right-0  bg-opacity-50 rounded-2xl text-white justify-center text-center px-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Read Together, Grow Together</h2>
                        <p className="text-lg">Join vibrant book clubs and share your love for stories, literature, and learning.</p>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;


