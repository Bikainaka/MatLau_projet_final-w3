 const music = document.querySelector("#musique");

  const UIson = document.querySelector("#UI-son");

 const btnLecture = document.querySelector("#btn-lecture");

 const btnUI = document.querySelector("#btn-UI");


 // Lecture 
btnLecture.addEventListener("click", function() {
if (music.paused){
music.play();
music.volume = 0.4;

} else {
music.pause()


}

});
