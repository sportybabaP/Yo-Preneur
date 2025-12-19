import {useEffect, useRef} from "react";

const Hero = () => {
    const videoRef = useRef();
    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
    }, []);

  return (
    <section id="hero">
        <div>
            <h1>Welcome to Yo-Preneur</h1>
            <img src="/title.png" alt="Hero Image" />
        </div>
        <video src="/videos/hero.mp4" autoPlay muted playsInline />

        <button>Explore</button>
        <p>Initiate your startup journey with us</p>
    </section>
    )
}
export default Hero