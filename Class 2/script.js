gsap.from("#page1 #box", {
  scale: 0,
  delay: 1,
  duration: 2,
  rotate: 360,
});

gsap.from("#page2 h1", {
  opacity: 0,
  duration: 2,
  x: 500,
  scrollTrigger: {
    trigger: "#page2 h1",
    scroller: "body",
    markers: true,
    start: "top 50%",
  },
});
gsap.from("#page2 h2", {
  opacity: 0,
  duration: 2,
  x: -500,
  scrollTrigger: { 
    /*scroll trigger is user for scroll based animation while it will play the animation when he reach to the element by scrolling*/

    trigger: "#page2 h2", // it will select the animattion page element when to seller
    scroller: "body",  // it will target the body for scrolling
    markers: true, // it is used to show the start and end point of animation
    start: "top 60%",
  },
});

gsap.from("#page3 #box", {
  scale: 0,
  opacity:0,
  delay: 1,
  duration: 1,
  rotate:720,
  scrollTrigger: {
    trigger: "#page3 #box",
    scroller: "body",
    markers: true,
    start: "top 60%", // it will start point of animation and 

    end:"top 30%",  // it will end point of animation
    scrub : 2 ,  // it will sync the animation with scroll bar ass we scrool the animation will animation will play

    pin:true  // it will pin the element when we reach to that element

  },
  
  
});
