setInterval(() => {
const result=document.getElementById('result');
const currenttime= Date.now();
const olympictime = new Date(2028,6,14).getTime();
let timer = olympictime - currenttime;

const days = Math.floor((timer)/(1000*60*60*24));
timer%=1000*60*60*24;
const hours = Math.floor((timer)/(1000*60*60));
timer%=1000*60*60;
const minutes = Math.floor((timer)/(1000*60));
timer%=1000*60;
const seconds = Math.floor((timer)/(1000));
timer%=1000;

result.textContent = `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
},1000);