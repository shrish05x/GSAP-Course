var tl = gsap.timeline()
    // in timeline we dont need to give delay for each element it will automatically
    // arrange the animation one by one
  tl.from(".logo", {
    y:-20,
    opacity:0,
    duration:0.6,
    delay:0.5
   })

   tl.from(".item li",{
    y:-20,
    duration:1,
    opacity:0,
    delay:0.5,
    stagger:0.5
   })

   gsap.from(".main",{
    y:20,
    opacity:0,
    duration:1,
    delay:0.5
   })
