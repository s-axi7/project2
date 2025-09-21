//1- هجيب اول حاجه المودل >> get the model
//2- get the content of the modal
//3- get the clos btn
//4- when click on close hide the model
//5- when click on esc hide the model 

/* get the model*/
var modal = document.getElementById('the_model');
var img = document.getElementById('the_img');

/get the content of the modal/
var modalImg = document.getElementById('img');
    modalCaption = document.getElementById('caption');
img.onclick = function() {
    modal.style.display = "block";
    modalImg.src = this.src ;
    modalCaption.innerHTML = this.alt;
}
/* get the clos btn */
var close = document.getElementsByClassName('close')[0];

/when click on close hide the model/
close.onclick = function() {
    modal.style.display = "none";
}
/*when click on esc hide the model */
document.onkeydown = function(ev) {
    if(ev.keycode == 27) {
    modal.style.display = "none"
    }
}