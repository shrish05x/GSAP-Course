var main =document.querySelector("#main")
var cursor = document.querySelector("#cursor")
var image = document.querySelector("#image")


main.addEventListener("mousemove", (dets)=>{
    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        duration:3,
        ease:"back.out"


        /*
        for more ease in and out tutorials refet to gsap
        easing documentaion https://greensock.com/docs/v3/Eases
        */

    })

    
})

image.addEventListener("mouseenter",()=>{
    cursor.innerHTML="View More"
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"#f0f8ff66",
        duration:0.6
    })   
})

image.addEventListener("mouseleave",()=>{
    cursor.innerHTML= ""
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"yellow"
    })   
})