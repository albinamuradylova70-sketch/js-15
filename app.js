// const title=window.document.getElementsByTagName("h1");
// const text=document.getElementsByClassName("text")
// const hi=document.getElementById("hi")

const title=document.querySelectorAll('h1')
const text=document.querySelectorAll('.text')
const hi=document.querySelectorAll('#hi')

//innerText,innerHTML,textContent
title[1].textContent="my students"

text[0].style.color="red"
text[0].style.backgroundColor="grey"
text[0].innerHTML="I'M a new text. Hello"
console.log(text[0]);



