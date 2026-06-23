function breakTheText(){
var h1 = document.querySelector("h1")
var h1Text = document.querySelector("h1").textContent
var splittedText = h1Text.split("")

var clutter= "" ;
var halfvalue = splittedText.length/2;

 
splittedText.forEach(function(elem,idx){
    if (idx<halfvalue) {
        clutter += `<span class="a" >${elem}</span>`     
    } else {
        clutter += `<span class="b" >${elem}</span>` 
    }
    
})


h1.innerHTML = clutter


gsap.from("h1 .a",{
    opacity:0,
    y:50,
    duration: 0.6,
    delay:0.5,
    stagger:0.15,
})
gsap.from("h1 .b",{
    opacity:0,
    y:50,
    duration: 0.6,
    delay:0.5,
    stagger:-0.15,
})
}

breakTheText()
