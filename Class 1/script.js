gsap.to("#box1",{
    x:1000,
    duration:2,
    delay:1,
    rotate:360,
    repeat:-1, // -1 means infinite times
    yoyo:true // it will reverse the animation
})

gsap.from("#box2",{
    x:400,
    y:200,
    duration:2,
    delay:1,
    rotate:360,
    

    
})


gsap.from("h1",{  // from is used to animate from a particular state to normal state
    y:20,
    opacity:0,
    duration:2, // animation will last for 2 sec
    delay:1, // wait for 1 sec before starting animation
    stagger:-1 // it will animate one by one with 1 sec gap we can give negative value also

   
})


// gsap.to("#box3", {
//     x:1500,
//     rotate:360,
//     duration:1.5,
//     delay:1
// })

// gsap.to("#box4", {
//     x:1500,
//     duration:1.5,
//     delay:2.5,
//     backgroundColor:"purple"
// })
  /*this is traditionnal way to animate multiple elements one by one with delay*/
// gsap.to("#box5", {
//     x:1500,
//     scale:0.5,
//     borderReadius:"50%",
//     duration:1.5,
//     delay:4.5

// })

/// time line 
  var tl = gsap.timeline()
    // in timeline we dont need to give delay for each element it will automatically
    // arrange the animation one by one
  tl.to("#box3", {
    x:1500,
    rotate:360,
    duration:1.5,
    delay:1
   })

   tl.to("#box4", {
    x:1500,
    duration:1.5,
    backgroundColor:"purple"
   })


    tl.from("#box5", {
    x:1500,
    scale:0.5,
    borderRadius:"50%",
    duration:1.5
   })



