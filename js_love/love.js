// set up var
const container=document.querySelector(".wrapper")
var title=document.querySelector(".title")
var btn1_no=document.querySelector(".btn1-no")
var btn2_yes=document.querySelector(".btn2-yes")
const pro=container.getBoundingClientRect()
const pro_btn_no=btn1_no.getBoundingClientRect()


// click yes

btn2_yes.addEventListener("click",function(){
title.innerText="I Love You Too"

})


// click no
btn1_no.addEventListener("mouseover",function(){
const wih=Math.floor(Math.random()*(pro.width-pro_btn_no.width))+1
const hei=Math.floor(Math.random()*(pro.height-pro_btn_no.height))+1
console.log(hei)
btn1_no.style.left=wih+"px"
btn1_no.style.top=hei+"px"

})




//end task
