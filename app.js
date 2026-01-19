
let key1 = document.getElementById('key1');
let key2 = document.getElementById('key2');
let key3 = document.getElementById('key3');
let key4 = document.getElementById('key4');
let key5 = document.getElementById('key5');
let key6 = document.getElementById('key6');
let key7 = document.getElementById('key7');
let key8 = document.getElementById('key8');
let sound1 = new Audio('pop2.mp3');
let sound2 = new Audio('sound2.mp3');
let sound3 = new Audio('sound2.mp3');
let sound4 = new Audio('pop3.mp3');
let sound5 = new Audio('pop4.mp3');
let sound6 = new Audio('pop5.mp3');
let sound7 = new Audio('pop8.mp3');
let sound8 = new Audio('pop8.mp3');

key1.addEventListener('click', function() {
    sound1.play();
});

key2.addEventListener('click', function() {
    sound2.play();
});         

key3.addEventListener('click', function() {
    sound3.play();
}); 

key4.addEventListener('click', function() {
    sound4.play();
}); 

key5.addEventListener('click', function() {
    sound5.play();
}); 

key6.addEventListener('click', function() {
    sound6.play();
}); 
key7.addEventListener('click', function() {
    sound7.play();
}); 

key8.addEventListener('click', function() {
    sound8.play();
}); 