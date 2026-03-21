let playbtn=document.querySelector("#playbtn1");
let arr=document.querySelectorAll(".card");
let listarray=document.querySelectorAll(".li");
let songsarray=[];
console.log(arr);
let curraudio=new Audio();
 playbtn.addEventListener("click",()=>{
    if(audio.paused){//pause is just a property not an inbuilt function of audio object.
        curraudio.play();
    }
    else{
        curraudio.pause();
    }
        
    })

// time updation of current song;
curraudio.addEventListener("timeupdate",()=>{
console.log(curraudio.currentTime,curraudio.duration)
})
function minutesToTime(minutes) {
    if (isNaN(minutes)) return "00:00";

    let totalSeconds = Math.floor(minutes * 60);

    let mins = Math.floor(totalSeconds / 60)
        .toString()
        .padStart(2, "0");

    let secs = (totalSeconds % 60)
        .toString()
        .padStart(2, "0");

    return `${mins}:${secs}`;
}


























async function songs() {
    let response=await fetch("http://127.0.0.1:5500/mp3folder/");// return response bject
    let html=await response.text();// will return html code in string format.
    let div=document.createElement("div");
    div.innerHTML=html;// actually convert string code in to html code.
    let anchors=div.getElementsByTagName("a");
    for(let val of anchors){
        if(val.href.endsWith(".mp3")){
            console.log(songsarray.push(val.href.split("/mp3folder/")[1]));}}// modification happened over here. it will make new string after modification.
        return songsarray;
}
async function main() {
    let songsarray=await songs();
    let songul=document.querySelector(".songlist").getElementsByTagName("ul")[0];
        for(let songshref of songsarray){
            songul.innerHTML=songul.innerHTML+`<li>${songshref.replaceAll("%20"," ").replaceAll("(SPOTISAVER)"," ").replaceAll(".mp3"," ").replaceAll("%2C"," ")}</li>`// replaceall helps in removing specific text from a string and make a new string.
           songul.lastChild.classList.add("li");
        }
        


    Array.from(document.querySelector("ul").getElementsByTagName("li")).forEach((element,index) => {// it will play a song correspondingly to the index of list which has been clicked.
        element. addEventListener("click",()=>{
           curraudio.src="http://127.0.0.1:5500/mp3folder/"+songsarray[index];
           curraudio.pause();
      curraudio.play();
    });  
    });


    document.querySelectorAll(".card").forEach((element,idx)=>{
        element.addEventListener("click",()=>{
          curraudio.src="http://127.0.0.1:5500/mp3folder/"+songsarray[idx];
           curraudio.pause();
      curraudio.play();
        });


        document.querySelector("#playbtn1").addEventListener("click",()=>{
    if(curraudio.paused){
        curraudio.play();
    }else{
        curraudio.pause();
    }
});
    })
}
main();
let input=document.querySelector("input");
let searchbar=document.querySelector("#searchbar");
searchbar.addEventListener("click",()=>{
    let songul=document.querySelector(".songlist").getElementsByTagName("ul")[0];
    let li=document.createElement("li");
    li.innerText=input.value;
    li.classList.add("li");
    songul.append(li);
let div=  `<div class="card">
                    <img src=${`./jpgfolder/${input.value}.jpg`} class="image1">
                    <div class="info">
                        <div class="innerinfo">
                            <p class="song-name">${input.value}</p>
                            <p class="artist-name">Darshan Raval</p>
                        </div>
                    </div>
                    <div class="playbutton">
                    <img src="svgfolder/play.svg">
                </div>
                </div>`
                document.querySelector(".card-container").insertAdjacentHTML("beforeend",div);
                 document.querySelector(".card-container").lastElementChild.addEventListener("click",()=>{
                       curraudio.src="http://127.0.0.1:5500/mp3folder/"+songsarray[songsarray.length-1];
           curraudio.pause();
      curraudio.play();
                });

});


