import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { ScrollTrigger } from 'gsap/all';
import AnimatedTitle from './AnimatedTitle';

gsap.registerPlugin(ScrollTrigger)

const About = () => {

    useGSAP(()=>{
        const clipAnimation = gsap.timeline({ // here we use gsap.timeline function to create a timeline animation for the about section
      scrollTrigger:{ // here we use scrollTrigger to trigger the animation or to known when the animation should happen when we scroll the page.
                trigger:'#clip',
                start:'center center',
                end:'+=800 center', // here we use +=800 to make the animation last for 800px after the start point
                scrub: 0.5, // here we use scrub to make the animation smooth when we scroll the page
                pin: true,
                pinSpacing: true,

            }

        })

        clipAnimation.to('.mask-clip-path',{ // here we use to function to animate the clip path of the about image
            width:'100vw',
            height: '100vh',
            borderRadius: 0 
        })
    })
  return (
    <div id="about" className="min-h-screen w-screen"> {/* // here we use the id about so we scroll to it and animate it. */}
    
    <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
     <h2 className="font-general text-sm uppercase md:text-[10px]"> Welcome to Zentry</h2>

     <AnimatedTitle title=" Discover the world's <br></br>largest shared adventure" containerClass="mt-5 !text-black text-center"></AnimatedTitle>
     
    
     <div className="about-subtext">
        <p> The Game of Games begins-your life, now an epic MMORPG</p>
      <p>
        Zentry unites every player from countless games and platforms
      </p>
     </div>
    </div>
    <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
            <img src="img/about.webp" alt="Background" className="absolute left-0 top-0 size-full object-cover"></img>
            </div>

    </div>
    </div>
  )
}

export default About
