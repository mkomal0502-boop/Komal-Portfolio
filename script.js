const words=['Full Stack Developer','MERN Learner','Java Programmer','Problem Solver'];
let i=0,j=0,del=false;
const el=document.getElementById('typing');
setInterval(()=>{
 const w=words[i];
 if(!del){el.textContent=w.slice(0,++j); if(j===w.length) del=true;}
 else{el.textContent=w.slice(0,--j); if(j===0){del=false;i=(i+1)%words.length;}}
},120);
