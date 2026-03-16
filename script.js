let playbtn=document.querySelector("#playbtn1");
let songsrray=[];
let arr=document.querySelectorAll(".card");
console.log(arr);
var audio=new Audio();
function helper( songsarray){
    for(let idx=0;idx<arr.length;idx++){
    arr[idx].addEventListener("click",()=>{
        arr.forEach(card=>{
            card.style.backgroundColor="#1F1F1F"});
    
        arr[idx].style.backgroundColor="red";
        audio.pause();
        audio.src=songsarray[idx];
        audio.play();
      
        // audio.play();
    })
    playbtn.addEventListener("click",()=>{
        audio.pause();
    })
}
}
async function songs() {
    let response=await fetch("http://127.0.0.1:5500/mp3folder/");// return response bject
    let html=await response.text();// will return html code in string format
    let div=document.createElement("div");
    div.innerHTML=html;
    let anchors=div.getElementsByTagName("a");
    for(let val of anchors){
        if(val.href.endsWith(".mp3")){
            songsrray.push(val.href);}}

        helper(songsrray);
}
songs();

// function playbylisttap(songsarray,idx){
//  var audio=new Audio(songsarray[idx]);
//  audio.play();
// }
// let songlist=document.querySelectorAll(".li");
// for(let idx=0;idx<songlist.length;idx++){
//    songlist[idx].addEventListener("click",()=>{
// playbylisttap(songsrray,idx);
//     })
// }

