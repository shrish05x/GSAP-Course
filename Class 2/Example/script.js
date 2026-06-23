gsap.to("#page2 h1", {
  transform:"translateX(-150%)",
  scrollTrigger: {
    trigger: "#page2", // herer that is parent of h1 is page2
    scroller: "body",
    markers:true,
    start:" top 0%",
    end:"top -100%",
    scrub:2, // high the number of scrub smooth animation 
    pin:true // when ever we use pin we have to trigger the parent 

  },
  
  
}); 