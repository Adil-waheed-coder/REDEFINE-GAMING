import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';


const AnimatedTitle = ({title, containerClass}) => { // here we are using destructuring to get the props from the parent component which is About.jsx
 
    const containerRef = useRef(null); // here we create a const and assign it a useRef function that allow us to target the container div of the animated title.
 
   useEffect(()=>{
    
    const ctx = gsap.context(()=>{
        const titleAnimation = gsap.timeline({
            scrollTrigger:{
                trigger: containerRef.current,
                start:'100 bottom',
                end:'center bottom',
                toggleActions:'play none none reverse', // here we use toggleActions to play the animation when the trigger hits the start point and reverse it when it hits the end point

            }

    });
    titleAnimation.to('.animated-word',{
        opacity: 1,
        transform: 'translate3d(0,0,0) rotateY(0deg) rotateX(0deg)',    
         ease:'power2.out',
         stagger: 0.02,
    })


    }, containerRef)

    return() => ctx.revert(); // here we use revert function to clean up the animation when the component unmounts
    
    

   }, []);
 
    return (
     <div ref={containerRef} className={`animated-title ${containerClass}`}>
       {title.split('<br></br>').map((line, index) =>( // here we use split function to split the title prop into an array of lines wherever there is a <br></br> tag and then we use map function to iterate over the array and render each line in a span tag with a class of animated-word.
    
        <div key={index} className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3">
            {line.split('').map((word, i) =>(
          <span key={i} className="animated-word" dangerouslySetInnerHTML={{__html: word}}></span> // here we use dangerouslySetInnerHTML to render the html tags in the title prop (like <b> and <br></br>
            ))} 

        </div>
    ))}
     </div>
  )
}

export default AnimatedTitle
