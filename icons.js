/* icons — пиксельные иконки имплантов */
const IC={};
function ico(t,a,hue,nat){const k=t+a+hue+nat;if(IC[k])return IC[k];const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d'),R=(X,Y,w,h,col)=>{x.fillStyle=col;x.fillRect(X,Y,w,h)},ac='hsl('+hue+',85%,62%)',m1=nat?'#c9a98a':'#7d8a98',m2=nat?'#a8876a':'#4a5561',m3=nat?'#e0c3a4':'#b8c4d0';
if(t=='arm'){R(2,9,12,7,m1);R(2,9,12,2,m3);R(2,14,12,2,m2);R(14,8,3,9,m2);if(nat){R(17,8,5,9,m1);R(17,8,5,2,m3);R(19,16,2,3,m2)}else{R(17,7,6,2,ac);R(17,11,6,2,ac);R(17,15,6,2,ac);R(21,7,2,10,ac)}R(5,11,4,1,m3)}
else if(t=='leg'){R(9,1,7,10,m1);R(9,1,7,2,m3);R(10,11,5,2,m2);R(9,13,7,7,m1);R(9,13,2,7,m3);R(6,20,12,3,nat?'#6b4a38':ac);R(15,13,1,7,m2)}
else if(t=='amod'){R(4,6,16,12,'#27303b');R(5,7,14,10,'#35414f');R(7,9,10,6,ac);R(9,10,6,1,'#fff');for(let i=0;i<3;i++){R(1,8+i*4,3,1,'#d4af37');R(20,8+i*4,3,1,'#d4af37')}}
else if(t=='lmod'){for(let i=0;i<5;i++){R(6,2+i*4,12,2,i%2?ac:m1);R(i%2?5:17,3+i*4,2,3,m2)}R(8,22,8,1,m2)}
else if(t=='head'){x.fillStyle='#e8a0bd';x.beginPath();x.arc(9,11,6,0,7);x.arc(15,11,6,0,7);x.arc(12,8,5,0,7);x.fill();x.strokeStyle='#b0627f';x.lineWidth=1;x.beginPath();x.moveTo(12,5);x.lineTo(12,17);x.moveTo(7,10);x.lineTo(10,12);x.moveTo(17,10);x.lineTo(14,12);x.stroke();R(10,17,4,4,m2);R(11,18,2,2,ac)}
else if(t=='core'){x.strokeStyle=m2;x.lineWidth=3;x.beginPath();x.arc(12,12,9,0,7);x.stroke();x.fillStyle='#1b2430';x.beginPath();x.arc(12,12,7,0,7);x.fill();x.fillStyle=ac;x.beginPath();x.arc(12,12,4,0,7);x.fill();R(11,11,2,2,'#fff')}
else if(t=='back'){R(5,4,14,16,'#2b3542');R(7,6,10,12,'#3a4658');R(9,8,6,3,ac);R(9,13,6,3,ac);R(3,8,3,8,'#1d2530');R(18,8,3,8,'#1d2530')}else{R(6,10,12,10,'#8a94a0');x.strokeStyle='#8a94a0';x.lineWidth=2;x.beginPath();x.arc(12,10,4,3.14,0);x.stroke();R(11,13,2,4,'#222')}
return IC[k]=c.toDataURL()}
const icon=id=>{const d=D[id];return ico(d.t,RC[d.r],id.split('').reduce((s,c)=>s+c.charCodeAt(0)*7,0)%360,d.nat?1:0)},sico=t=>ico(t,'#456',205,0);
