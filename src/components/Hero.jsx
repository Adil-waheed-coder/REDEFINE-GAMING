import  { useEffect, useRef, useState } from 'react'
import Button from './Button';
import { TiLocationArrow } from 'react-icons/ti';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger); 

const Hero = () => {
    

const getVideoSrc = (index) => `videos/hero-${index}.mp4`;

const [currentIndex, setCurrentIndex] =  useState(1); // here created a usestate function for the current index of the video
const [hasClicked, setHasClicked] = useState(false); // here created a usestate functionto check if user has clicked on the video
const [isLoading, setIsLoading] = useState(true); // here created usestate if video is loading or not
const [loadedVideos, setLoadedVideos] = useState(0); // here created usestate to check how many videos are loading.

const totalVideos = 4;  // here we use a const varaible to define number of total videos
const nextVideoRef = useRef(null)// here we create a const and assign it a useRef function that allow us to switch between the videos
// we use useRef function so you can target a specfic Dom element like iframe or like div within which we wanna play the video.


 const handleVideoLoad = () => { // here we create a function to handle the video load
setLoadedVideos((prev) => prev + 1)
}

// 0 % 4 = 0 + 1 = 1
// 1 % 4 = 1 + 1 = 2
// 2 % 4 = 2 + 1 = 3
// 3 % 4 = 3 + 1 = 4
// 4 % 4 = 0 + 1 =1
// here we divide the currentIndex with totalVideos which is 0/4 = 0 + 1 = 1 and then 1%4 = 1 and 1 + 1 = 2 and then 2%4 = 2 and 2 + 1 = 3 and then 3%4 = 3 and 3 + 1 = 4 and then 4%4 = 0 and 0 + 1 =1 so it will keep on repeating the videos.
const upcomingVideoIndex = (currentIndex % totalVideos) + 1; // this const varaible will divide the current video index with totalvideos and then add 1 to it so we can get the next video index.


const handleMiniVdClick = () =>{
    setHasClicked(true);  // here we use the setter function so we can change the value of stateful varaible value when we clik on the button to play video 

    setCurrentIndex(upcomingVideoIndex);
}

useEffect(()=>{
    if(loadedVideos === totalVideos - 1){ // here we will see whenever the loadedvideos changes we ca recalled the useEffect function and check if the loadedVideos is equal to totalvideos then we can set the isLoading to false.
        setIsLoading(false);
    }
}, [loadedVideos]) // here we will see whenever the loadedvideos changes we ca recalled the useEffect function and check if the loadedVideos is equal to totalvideos then we can set the isLoading to false.

useGSAP(()=>{ //  here we use useGSAP function to create an animation when we click on the video
   if(hasClicked){
    gsap.set('#next-video',{visibility: 'visible'}); // here we use gsap.set function to set the visibility of the next video to visible when we click on the video
     
    gsap.to('#next-video', { // here we use gsap.to function to create an animation for the next video when we click on the video
        transformOrigin: 'center center',
        scale:1,
        width:'100%',
        height:'100%',
        duration: 1,
        ease: 'power1.inOut',
        onStart: ()=> nextVideoRef.current.play(), // here we use onStart function to play the next video when the animation starts
    })

    gsap.from('#current-video', { // here we use gsap.from function to create an animation for the current video when we click on the video
        transformOrigin: ' center center',
        scale:0,
        duration: 1.5,
        ease: 'power1.inOut',
    })

   }

     }, {dependencies: [currentIndex], revertOnUpdate: true}) // here we use useGSAP function to create an animation when we click on the video and also we use dependencies to re-run the animation when the currentIndex changes and also we use revertOnUpdate to revert the animation when the currentIndex changes.

     useGSAP(()=>{
        gsap.set('#video-frame',{
          clipPath: 'polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)', // here we use gsap.set function to set the clipPath of the video frame to a polygon shape
          borderRadius: '0 0 40% 10%'
        })

        gsap.from('#video-frame', {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            borderRadius:'0 0 0 0',
            ease:'power1.inOut',
            scrollTrigger:{ // here we use scrollTrigger to trigger the animation or to known when the animation should happen when we scroll the page.
              trigger:'#video-frame',
              start:'center center',
              end: 'bottom center',
              scrub: true,
            }

        })
     })

  return (
    <div className="relative h-dvh w-screen  overflow-x-hidden">
        {isLoading && ( // if isLoading is true then show the Loading text.
            <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
                <div className="three-body">
                    <div className="three-body__dot">
                        </div>
                        <div className="three-body__dot">
                            </div>
                    <div className="three-body__dot">

                        </div>
                    </div>
                </div>

        )}
      <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
      <div>
        <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
      <div onClick={handleMiniVdClick}className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100">
        <video ref={nextVideoRef} src={getVideoSrc(upcomingVideoIndex)} loop muted id="current-video" className="size-64 origin-center scale-150 object-cover object-center" onLoadedData={handleVideoLoad}></video> {/* // onLoadedData is a function handler that allows us to call a fucntion once  data loads */}
    
         </div>
        </div>
        <video ref={nextVideoRef} src={getVideoSrc(currentIndex)} loop muted id="next-video" className="absolute-center invisible absolute z-20 size-64 object-cover object-center" onLoadedData={handleVideoLoad}> 

        </video>
        <video src={getVideoSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex )}  autoPlay loop muted className="absolute left-0 top-0 size-full object-cover object-center" onLoadedData={handleVideoLoad}></video>
      </div>

      <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75"> G<b>a</b>ming</h1>
      
      <div className="absolute left-0 top-0 z-40 size-full">
         <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100"> redefi<b>n</b>e</h1>
         <p className="mb-5 max-w-64 font-robert-regular text-blue-100"> Enter the Metagame Layer <br></br> Unleash the Play Economy</p>
         
         <Button id="watch-trailer" title="Watch Trailer" leftIcon={<TiLocationArrow></TiLocationArrow>}containerClass="!bg-yellow-300 flex-center gap-1"></Button> {/* // here we are using the button component and passing the props to it and also passing the icon from react-icons library */}
         
         
         
         </div>
      </div>
      
      </div>
      <h1 className="special-font hero-heading absolute bottom-5 right-5  text-black"> G<b>a</b>ming</h1>
    </div>
  )
}

export default Hero
