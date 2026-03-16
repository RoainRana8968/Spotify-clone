async function details(){
    let val = await fetch("http://127.0.0.1:8081/mp3folder/");
     let res=await val.text();
    console.log(res);
    let div=document.createElement("div");
    div.innerHTML=res;}
details();