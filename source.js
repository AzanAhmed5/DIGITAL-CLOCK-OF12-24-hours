function clock(){
    var today= new Date();
    var hours = today.gethours();
    var minutes = today.getMinutes();
    var seconds = today.getSeconds();
    let period = "AM";
    document.querySelector(".hours").innerHTML = hours;
    document.querySelector(".minutes").innerHTML = minutes;
    document.querySelector(".seconds").innerHTML = seconds;
    document.querySelector(".periods").innerHTML = period;


}
var updateClock =setInterval(clock, 1000);