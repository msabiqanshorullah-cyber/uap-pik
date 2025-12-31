setInterval(()=>{
document.getElementById("jam").innerHTML =
"Jam sekarang: " + new Date().toLocaleTimeString();
},1000);
