let songs = [

{
name:"Chill Music",
file:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
cover:"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4"
},

{
name:"Focus Beats",
file:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
cover:"https://images.unsplash.com/photo-1511379938547-c1f69419868d"
},

{
name:"Night Drive",
file:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
cover:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
}

];

let audio = new Audio();

let playBtn = document.getElementById("playBtn");

let progress = document.getElementById("progress");

let volume = document.getElementById("volume");

let duration = document.getElementById("duration");

let songInfo = document.getElementById("songInfo");

let currentSong = 0;

let playlists = [];



function loadSongs(){

let html="";

songs.forEach((song,index)=>{

html+=`

<div class="song">

<img src="${song.cover}">

<span>${song.name}</span>

<button onclick="playSong(${index})">
<i class="fa fa-play"></i>
</button>

</div>

`;

});

document.getElementById("songList").innerHTML=html;

}

loadSongs();



function playSong(index){

currentSong=index;

audio.src=songs[index].file;

audio.play();

songInfo.innerText=songs[index].name;

playBtn.classList.replace("fa-play","fa-pause");

}



playBtn.onclick=()=>{

if(audio.paused){

audio.play();

playBtn.classList.replace("fa-play","fa-pause");

}else{

audio.pause();

playBtn.classList.replace("fa-pause","fa-play");

}

}



function nextSong(){

currentSong=(currentSong+1)%songs.length;

playSong(currentSong);

}



function prevSong(){

currentSong=(currentSong-1+songs.length)%songs.length;

playSong(currentSong);

}



audio.addEventListener("timeupdate",()=>{

progress.value=(audio.currentTime/audio.duration)*100;

let min=Math.floor(audio.currentTime/60);

let sec=Math.floor(audio.currentTime%60);

duration.innerText=min+":"+sec;

});



progress.onchange=()=>{

audio.currentTime=(progress.value*audio.duration)/100;

}



volume.oninput=()=>{

audio.volume=volume.value;

}



/* NAVIGATION */

function showSection(section){

document.getElementById("home").style.display="none";

document.getElementById("search").style.display="none";

document.getElementById("library").style.display="none";

document.getElementById(section).style.display="block";

}



/* SEARCH */

function searchSongs(){

let input=document.getElementById("searchInput").value.toLowerCase();

let results=songs.filter(song=>

song.name.toLowerCase().includes(input)

);

let html="";

results.forEach((song,index)=>{

html+=`

<div class="song">

<img src="${song.cover}">

<span>${song.name}</span>

<button onclick="playSong(${index})">
<i class="fa fa-play"></i>
</button>

</div>

`;

});

document.getElementById("searchResults").innerHTML=html;

}



/* PLAYLIST */

function createPlaylist(){

let name=document.getElementById("playlistName").value;

if(name==="") return;

playlists.push(name);

renderPlaylists();

}



function renderPlaylists(){

let html="";

playlists.forEach(p=>{

html+=`<p>${p}</p>`;

});

document.getElementById("playlists").innerHTML=html;

}