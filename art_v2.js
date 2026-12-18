/* ===== SECTION: ART_V2 (shaded item icons) ===== */
const OLN='#14102a',W='#fff';let _ic=0,_iu=0;
const _P=(d,f,op)=>`<path d="${d}" fill="${f}"${op!=null?` opacity="${op}"`:''}/>`;
const _L=(d,s,w,op,dash)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w||1.4}" stroke-linecap="round" stroke-linejoin="round"${op!=null?` opacity="${op}"`:''}${dash?` stroke-dasharray="${dash}"`:''}/>`;
const _C=(x,y,r,f,op)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${op!=null?` opacity="${op}"`:''}/>`;
const _E=(x,y,rx,ry,f,op,rot)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${op!=null?` opacity="${op}"`:''}${rot?` transform="rotate(${rot} ${x} ${y})"`:''}/>`;
const _O=(d,w)=>`<path d="${d}" fill="none" stroke="${OLN}" stroke-width="${w||2.4}" stroke-linejoin="round" stroke-linecap="round"/>`;
const _T=(d,wo,f,wi)=>_L(d,OLN,wo)+_L(d,f,wi);
const _S=(x,y,s,op)=>`<path d="M${x} ${y-s} Q${x} ${y} ${x+s} ${y} Q${x} ${y} ${x} ${y+s} Q${x} ${y} ${x-s} ${y} Q${x} ${y} ${x} ${y-s}Z" fill="#fff"${op!=null?` opacity="${op}"`:''}/>`;
const _cp=(x,y,r)=>`M${x-r} ${y} A${r} ${r} 0 1 0 ${x+r} ${y} A${r} ${r} 0 1 0 ${x-r} ${y}Z`;
function _obj(u,d,over,g,w,fr){const id=u+'k'+(_ic++),e=fr?' fill-rule="evenodd" clip-rule="evenodd"':'';
 return `<clipPath id="${id}"><path d="${d}"${e}/></clipPath><path d="${d}" fill="url(#${u}${g||'b'})"${e}/><g clip-path="url(#${id})">${over||''}</g><path d="${d}" fill="none" stroke="${OLN}" stroke-width="${w||2.4}" stroke-linejoin="round" stroke-linecap="round"/>`;}
function _prism(u,x,w,tip,sh,bot){
 const d=`M${x-w} ${sh} L${x} ${tip} L${x+w} ${sh} V${bot} H${x-w}Z`,a=x-w/2,b=x+w/2;
 return _obj(u,d,_P(`M${x-w} ${sh} L${x} ${tip} L${a} ${sh}Z`,W,.38)+_P(`M${a} ${sh} L${x} ${tip} L${b} ${sh}Z`,W,.14)+_P(`M${b} ${sh} L${x} ${tip} L${x+w} ${sh}Z`,'#000',.22)
 +_P(`M${x-w} ${sh} H${a} V${bot} H${x-w}Z`,W,.3)+_P(`M${b} ${sh} H${x+w} V${bot} H${b}Z`,'#000',.3)
 +_L(`M${a} ${sh} V${bot} M${b} ${sh} V${bot} M${a} ${sh} L${x} ${tip} L${b} ${sh}`,'#000',.9,.35)+_L(`M${x-w*.78} ${sh+2} V${bot-3}`,W,1.4,.7));}
const _slab=(u,inner)=>`<defs><linearGradient id="${u}sl" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#b3a692"/><stop offset="1" stop-color="#5e5446"/></linearGradient></defs>`
 +_obj(u,'M4 9 Q4 5 8 5 H32 Q36 5 36 9 V31 Q36 35 32 35 H8 Q4 35 4 31Z',_C(9,10,1,W,.4)+_C(30,29,1.1,'#000',.3)+_C(13,30,.9,'#000',.25)+inner+_L('M7 8 H20',W,1.6,.35),'sl');
const ART_SHAPES={
rock:(c,d,l,o,u)=>_obj(u,'M5 29 L8 16 L16 8 L27 9 L35 17 L36 28 L28 34 L11 34Z',
 _P('M8 16 L16 8 L27 9 L22 16 L12 20Z',l,.5)+_P('M27 9 L35 17 L36 28 L28 34 L24 24 L22 16Z',d,.5)+_P('M11 34 L12 20 L22 16 L24 24 L28 34Z',d,.22)
 +_L('M12 20 L22 16 L24 24 L28 34',d,1.2,.8)+_L('M16 8 L12 20',d,1.1,.6)+_C(17,28,1.2,d,.7)+_C(30,23,1,d,.7)+_C(14,13,1,W,.7)),
lump:(c,d,l,o,u)=>_obj(u,'M6 28 Q3 17 12 11 Q20 4 29 10 Q38 16 34 28 Q30 36 18 35 Q8 35 6 28Z',
 _E(14,14,9,5,l,.45,-20)+_P('M36 20 Q34 36 18 37 Q30 30 36 20Z',d,.5)+_C(27,22,2,d,.5)+_C(15,27,2.2,d,.45)+_C(22,16,1.6,l,.8)+_C(11,21,1.3,l,.7)+_L('M17 10 Q22 8 26 11',W,1.8,.6),'r'),
crystal:(c,d,l,o,u)=>`<g transform="rotate(-24 12 35)">${_prism(u,12,4.2,14,19,35)}</g><g transform="rotate(22 28 35)">${_prism(u,28,4.5,12,18,35)}</g>${_prism(u,20,6.5,3,13,36)}`+_S(17,13,2.6),
shell:(c,d,l,o,u)=>_obj(u,'M3 30 Q4 9 20 6 Q36 9 37 30 Q28 37 20 35 Q12 37 3 30Z',
 [-62,-38,-14,14,38,62].map(a=>{const r=a*Math.PI/180;return _L(`M20 34 L${(20+Math.sin(r)*28).toFixed(1)} ${(34-Math.cos(r)*30).toFixed(1)}`,d,1.6,.75);}).join('')
 +[-50,-26,0,26,50].map(a=>{const r=a*Math.PI/180;return _L(`M20 34 L${(20+Math.sin(r)*28).toFixed(1)} ${(34-Math.cos(r)*30).toFixed(1)}`,l,1.1,.7);}).join('')
 +_L('M7 26 Q20 19 33 26',d,1,.4)+_L('M10 18 Q20 12 30 18',d,1,.35)+_P('M16 31 H24 V37 Q20 38 16 37Z',d,.9)+_L('M9 15 Q14 9 21 8',W,2,.6)),
shard:(c,d,l,o,u)=>_obj(u,'M5 30 L12 8 L25 13 L36 23 L28 35Z',
 _P('M12 8 L25 13 L20 22 L8 24Z',l,.45)+_P('M36 23 L28 35 L20 22Z',d,.5)+_P('M5 30 L8 24 L20 22 L28 35Z',d,.2)+_L('M12 8 L20 22 L36 23 M20 22 L28 35',d,1.2,.7)
 +_L('M9 26 L14 13',W,1.8,.65)+_L('M24 16 L30 20',W,1.4,.5)),
tool:(c,d,l,o,u)=>_T('M8 34 L25 15',8.5,'#9a6a3a',5.2)+_L('M9.5 33 L25 16.5','#d9a56a',1.6,.8)
 +`<g transform="rotate(42 26 13)">`+_obj(u,'M15 8.5 H37 V17.5 H15Z',_P('M15 8.5 H19 V17.5 H15Z',d,.55)+_P('M33 8.5 H37 V17.5 H33Z',d,.35)+_L('M18 10.8 H34',W,1.4,.55)+_C(26,14,1.7,'#7a3a1a',.55)+_C(30,15,1,'#7a3a1a',.5),'h')+`</g>`,
pick:(c,d,l,o,u)=>_T('M20 9 L20 36',8.5,'#9a6a3a',5.2)+_L('M18.6 12 L18.6 35','#d9a56a',1.5,.8)
 +_obj(u,'M2 18 Q20 -3 38 18 Q20 8 2 18Z',_P('M2 18 Q20 -3 38 18 Q34 12 20 7 Q8 12 2 18Z',l,.4)+_L('M6 15 Q14 8 20 7',W,1.6,.6)+_P('M17 4 H23 V14 H17Z',d,.55),'m')+_C(20,10,1.4,l),
spike:(c,d,l,o,u)=>_obj(u,'M11 3 H29 Q30 3 30 4.5 V8 Q30 9 29 9 H22.5 L21 35 L20 37 L19 35 L17.5 9 H11 Q10 9 10 8 V4.5 Q10 3 11 3Z',
 _L('M13 5.4 H27',W,1.4,.55)+_C(16,6.5,1.1,'#7a3a1a',.6)+_C(25,7,1.2,'#7a3a1a',.5)+_C(20,20,1.1,'#7a3a1a',.55)+_L('M18.8 12 L19.8 32',W,1.2,.45)+_P('M20.5 9 H30 V3 H20.5Z',d,.35),'h'),
coin:(c,d,l,o,u)=>`<circle cx="20" cy="22" r="16" fill="${d}" stroke="${OLN}" stroke-width="2.4"/>`
 +_obj(u,_cp(20,20,16),`<circle cx="20" cy="20" r="11.5" fill="none" stroke="${d}" stroke-width="1.8"/><circle cx="20" cy="20" r="10.6" fill="none" stroke="${l}" stroke-width="1" opacity=".7"/>`
 +_P('M20 12.5 L22.2 17.6 L27.8 18.2 L23.6 21.9 L24.8 27.4 L20 24.6 L15.2 27.4 L16.4 21.9 L12.2 18.2 L17.8 17.6Z',d,.75)
 +_P('M20 12.5 L22.2 17.6 L27.8 18.2 L23.6 21.9 L24.8 27.4 L20 24.6Z',l,.25)+_L('M9 13 Q12 8 18 6',W,2.4,.75)+_S(31,10,2.4),'m'),
arrow:(c,d,l,o,u)=>_obj(u,'M20 2 L30 16 L27 22 L32 28 L24 27 L20 37 L16 27 L8 28 L13 22 L10 16Z',
 _P('M20 2 L10 16 L13 22 L8 28 L16 27 L20 37Z',l,.42)+_P('M20 2 L30 16 L27 22 L32 28 L24 27 L20 37Z',d,.4)+_L('M20 4 V35',d,1.2,.6)
 +_L('M15 12 L17 16 M25 12 L23 16 M16 22 L19 24 M24 22 L21 24',d,1,.55)+_L('M13 14 L11.5 17',W,1.6,.6),'b'),
bone:(c,d,l,o,u)=>{const K=[[7.5,27.5],[12.5,32.5],[27.5,7.5],[32.5,12.5]];
 return _L('M10 30 L30 10',OLN,10.4)+K.map(k=>_C(k[0],k[1],5.6,OLN)).join('')+_L('M10 30 L30 10',c,6.2)+K.map(k=>`<circle cx="${k[0]}" cy="${k[1]}" r="4.4" fill="url(#${u}r)"/>`).join('')
 +_L('M13 31.5 L31.5 13',d,1.6,.4)+_L('M11 26 L26 11',W,1.7,.55)+K.map(k=>_C(k[0]-1.3,k[1]-1.3,1.2,W,.6)).join('')+_C(20,20,.9,d,.5)+_C(17,23,.8,d,.4);},
geode:(c,d,l,o,u)=>{let sp='';for(let i=0;i<10;i++){const a=i*36*Math.PI/180,a1=a-.2,a2=a+.2,R=1,x=a1c=>0;
  const p=(t,r)=>[(20+Math.cos(t)*r*10).toFixed(1),(21+Math.sin(t)*r*8.4).toFixed(1)];
  const b1=p(a1,1),b2=p(a2,1),tp=p(a,.3);sp+=_P(`M${b1[0]} ${b1[1]} L${tp[0]} ${tp[1]} L${b2[0]} ${b2[1]}Z`,i%2?c:l,.95)+_L(`M${b1[0]} ${b1[1]} L${tp[0]} ${tp[1]} L${b2[0]} ${b2[1]}`,d,.8,.8);}
 return `<defs><radialGradient id="${u}rd" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b3a699"/><stop offset=".6" stop-color="#75695f"/><stop offset="1" stop-color="#463e37"/></radialGradient></defs>`
 +_obj(u,'M4 22 Q3 8 17 5 Q31 3 36 15 Q39 29 28 35 Q14 39 6 31Z',_C(9,12,1.2,W,.4)+_C(33,28,1.3,'#000',.3)+_L('M7 14 Q12 7 20 6',W,1.8,.35),'rd')
 +`<ellipse cx="20.5" cy="21.5" rx="10.6" ry="9" fill="${shade(c,-.55)}" stroke="${OLN}" stroke-width="2" transform="rotate(-12 20 21)"/>`+`<g transform="rotate(-12 20 21)">`+sp+_E(20,21,4.6,3.8,l,.9)+_S(18.5,19.5,2.4)+`</g>`;},

boot:(c,d,l,o,u)=>_obj(u,'M10 4 H22 V19 L33 23 Q37 26 36 32 Q36 35 33 35 H8 Q5 35 5 31 L9 24Z',
 _P('M0 30 H40 V40 H0Z',shade(c,-.55))+_P('M10 4 H22 V9 H10Z',d,.55)+_L('M13 12.5 H20 M13 16 H20 M13 19.5 H20',l,1.6,.9)+_L('M12 9 V25',W,1.6,.35)+_E(29,27,4.5,2.4,W,.3,20)+_L('M7 29 H35',d,1,.6,'2 1.6'),'b'),
can:(c,d,l,o,u)=>_obj(u,'M9 9 V31 Q20 37 31 31 V9Z',_L('M9 16 Q20 21 31 16 M9 24 Q20 29 31 24',d,1.6,.65)+_E(14,24,4,3,'#7a3a1a',.5)+_E(26,15,3,2,'#7a3a1a',.45)+_L('M12 10 V30',W,1.8,.4),'h')
 +_obj(u,'M9 9 Q9 4 20 4 Q31 4 31 9 Q31 14 20 14 Q9 14 9 9Z',_E(20,9,7,2.8,d,.55)+_L('M12 7 Q16 5 21 5.5',W,1.4,.7),'b'),
coil:(c,d,l,o,u)=>[[20,27,14,6.5,-8],[20,19,11,5.5,10],[20,12,8,4,-12]].map(e=>`<g transform="rotate(${e[4]} ${e[0]} ${e[1]})"><ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="none" stroke="${OLN}" stroke-width="5.4"/><ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="none" stroke="${c}" stroke-width="3"/><ellipse cx="${e[0]}" cy="${e[1]-.9}" rx="${e[2]-.5}" ry="${e[3]-.5}" fill="none" stroke="${W}" stroke-width="1" opacity=".5" stroke-dasharray="9 30"/></g>`).join('')+_T('M32 22 Q38 22 36 30',5.4,c,3),
nugget:(c,d,l,o,u)=>_obj(u,'M5 27 L7 17 Q10 9 18 8 Q26 5 31 11 Q38 15 35 24 Q36 32 26 35 Q16 38 9 33Z',
 _P('M9 33 L5 27 L14 23 L22 28 L26 35Z',d,.4)+_P('M7 17 L18 8 L24 15 L14 20Z',W,.3)+_P('M35 24 Q36 32 26 35 L24 28Z',d,.45)+_L('M14 20 L24 15 L31 11 M14 20 L22 28 L35 24',d,1.1,.55)
 +_E(15,13,5,2.4,W,.6,-25)+_C(27,17,1.6,W,.5)+_S(31,9,2.6),'m'),
tooth:(c,d,l,o,u)=>_obj(u,'M9 5 Q20 2 31 5 Q30 18 24 36 Q20 39 16 36 Q10 18 9 5Z',
 _P('M5 3 H35 V12 Q20 8 5 12Z',d,.6)+_L('M14 14 Q14 24 18 33',W,2.6,.7)+_P('M31 5 Q30 18 24 36 L21 36 Q27 18 27 6Z',d,.4)+_L('M12 11 Q20 8.5 28 11',l,1,.7),'h')+_S(15,19,2),
leaf:(c,d,l,o,u)=>_obj(u,'M5 33 Q4 9 33 6 Q35 33 5 33Z',_P('M5 33 Q18 22 32 8 Q35 33 5 33Z',d,.35)+_L('M5 33 Q18 22 32 8 M14 25 L13 17 M20 20 L21 12 M24 16 L30 18 M12 27 L20 30 M17 23 L25 27',d,1.5,.8)+_L('M9 16 Q14 10 24 8',W,1.6,.5),'b'),
trilobite:(c,d,l,o,u)=>_obj(u,'M20 3 Q31 5 31 16 L30 32 Q25 38 20 38 Q15 38 10 32 L9 16 Q9 5 20 3Z',
 _P('M5 14 Q5 1 20 1 Q35 1 35 14 Q20 9 5 14Z',l,.5)+_L('M10 18.5 Q20 23 30 18.5 M10.5 23.5 Q20 28 29.5 23.5 M11.5 28.5 Q20 33 28.5 28.5 M13 33 Q20 36.5 27 33',d,1.7,.8)
 +_L('M16 15 V34 M24 15 V34',d,1,.45)+_E(14.5,10.5,2.2,1.6,OLN)+_E(25.5,10.5,2.2,1.6,OLN)+_C(14,10,.7,W)+_C(25,10,.7,W)+_L('M11 8 Q14 4.5 19 4',W,1.6,.55),'b'),
spiral:(c,d,l,o,u)=>{let pts='',rib='';for(let t=0;t<=12.6;t+=.12){const r=1.2+t*1.05,x=20+Math.cos(t)*r,y=20+Math.sin(t)*r;pts+=(t?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);if(t>3.2&&Math.round(t*100)%58<12){rib+=`M${x.toFixed(1)} ${y.toFixed(1)} L${(20+Math.cos(t)*(r+2.4)).toFixed(1)} ${(20+Math.sin(t)*(r+2.4)).toFixed(1)}`;}}
 return _obj(u,_cp(20,20,16),`<circle cx="20" cy="20" r="16" fill="none" stroke="${d}" stroke-width="3" opacity=".35"/>`+_L(pts,d,1.8,.9)+_L(rib,d,1,.55)+_C(20,20,2,d,.7)+_L('M9 13 Q12 8 18 6',W,2,.6)+_P('M20 36 Q36 34 36 20 Q36 30 20 36Z',d,.3),'r');},
fish:(c,d,l,o,u)=>_slab(u,'')+_P('M8 20 Q14 11 25 15 L33 10 V30 L25 25 Q14 29 8 20Z',c,1)+_O('M8 20 Q14 11 25 15 L33 10 V30 L25 25 Q14 29 8 20Z',1.8)
 +_L('M10 20 L27 20',d,1.4)+_L('M14 16.5 L15 23.5 M17 15.5 L18 24.5 M20 15.5 L21 24.5 M23 16 L24 24',d,1,.7)+_C(11.5,18.5,1.6,OLN)+_C(11,18,.5,W)+_L('M26 15 L33 10 M26 25 L33 30',d,1,.7),
urchin:(c,d,l,o,u)=>{let tub='';[[13,[-4,4]],[19,[-10,0,10]],[25,[-13,-6,6,13]]].forEach(r=>r[1].forEach(x=>{tub+=_C(20+x,r[0],1.2,l,.9);}));
 return _obj(u,'M4 28 Q3 6 20 6 Q37 6 36 28 Q20 35 4 28Z',[-.9,-.45,0,.45,.9].map(k=>_L(`M20 7 Q${20+k*15} 18 ${20+k*16} 31`,d,1.4,.6)).join('')+tub+_P('M20 8.5 L22.6 12 L17.4 12Z',d,.7)+_L('M9 14 Q13 8 20 7.5',W,1.8,.55)+_P('M0 30 Q20 36 40 30 V40 H0Z',d,.5),'r');},
flake:(c,d,l,o,u)=>[['M6 21 L12 12 L19 17 L15 27Z',0],['M21 10 L30 8 L33 17 L25 20Z',0],['M19 29 L28 25 L34 32 L24 36Z',0]].map(f=>_obj(u,f[0],_L('M0 40 L40 0',W,1.6,.45)+_P(f[0],d,.18),'m',2.2)).join('')+_S(11,16,2.4)+_S(28,13,2)+_S(27,30,1.8),
gem_round:(c,d,l,o,u)=>_obj(u,'M6 21 Q6 6 21 6 Q35 7 35 21 Q35 35 20 35 Q6 35 6 21Z',
 `<path d="M6 21 Q6 6 21 6 Q35 7 35 21 Q35 35 20 35 Q6 35 6 21Z" fill="none" stroke="${d}" stroke-width="4" opacity=".4"/>`+_E(14,13,6.5,4,W,.55,-32)+_C(23,10.5,1.4,W,.85)+_L('M10 28 Q20 36 31 27',l,2.2,.55),'r'),
pearl:(c,d,l,o,u)=>_obj(u,_cp(20,21,14),_E(14.5,14,5,3.2,W,.9,-32)+_C(23.5,11.5,1.3,W,.7)+_L('M11 28 Q20 34 30 27',W,2,.4)+_P('M0 24 H40 V40 H0Z',d,.18),'r',2.4),
buckle:(c,d,l,o,u)=>_obj(u,'M5 10 Q5 8 7 8 H33 Q35 8 35 10 V30 Q35 32 33 32 H7 Q5 32 5 30Z M11 15 H29 V25 H11Z',_L('M7 11 H33',W,1.6,.6)+_P('M5 28 H35 V34 H5Z',d,.4)+_C(8,11,1,d,.8)+_C(32,11,1,d,.8)+_C(8,29,1,d,.8)+_C(32,29,1,d,.8),'m',2.4,1)
 +_T('M20 14 V26',5.2,c,2.8)+_L('M19 15 V25',W,1,.6),
pipe:(c,d,l,o,u)=>_T('M12 24 Q14 34 33 33',8.4,c,5.4)+_L('M13 26 Q16 32 31 31',W,1.4,.55)+_obj(u,'M32 29.5 H37.5 V36.5 H32Z','','bd',2)
 +_obj(u,'M2 4 H17 L15.5 13 Q15.5 26 9.5 26 Q3.5 26 3.5 13Z',_P('M2 4 H17 V8 H2Z',d,.6)+_L('M5 12 Q5 21 8 24',W,1.8,.6)+_P('M17 4 L15.5 13 Q15.5 26 9.5 26 Q14 22 14 12Z',d,.35),'h')+_E(9.5,5,6.6,2.4,OLN,.95)+_E(9.5,5,5.2,1.5,'#5a3a22'),
gem_cut:(c,d,l,o,u)=>_obj(u,'M10 6 H30 L37 15 L20 36 L3 15Z',
 _P('M10 6 H30 L26 15 H14Z',W,.38)+_P('M30 6 L37 15 H26Z','#000',.22)+_P('M10 6 L3 15 H14Z',W,.18)+_P('M3 15 H14 L20 36Z',W,.12)+_P('M14 15 H26 L20 36Z','#000',.08)+_P('M26 15 H37 L20 36Z','#000',.3)
 +_L('M3 15 H37 M10 6 L14 15 M30 6 L26 15 M14 15 L20 36 M26 15 L20 36',OLN,1,.45),'g')
 +_S(15,10,2.8)+_C(27,12,1,W,.8),
key:(c,d,l,o,u)=>_obj(u,'M16 19 H35 V23 H16Z','','m',2.2)+_obj(u,'M29 23 H32.5 V29.5 H29Z','','m',2)+_obj(u,'M33.4 23 H35 V27 H33.4Z','','m',1.8)
 +_obj(u,_cp(10,21,8.4),_L('M5 16 Q8 12 12 12.4',W,1.6,.6),'m')+_C(10,21,3.4,OLN)+_C(9.4,20.4,1,W,.5),
horseshoe:(c,d,l,o,u)=>_obj(u,'M6 36 V20 A14 14 0 0 1 34 20 V36 H25.5 V21 A5.5 5.5 0 0 0 14.5 21 V36Z',
 _L('M9 30 V20 A11 11 0 0 1 20 9',W,1.8,.5)+[[10.2,17],[12.6,11.5],[29.8,17],[27.4,11.5],[10.2,26],[29.8,26]].map(p=>_C(p[0],p[1],1.4,OLN,.9)).join('')+_E(30,28,2.5,3,'#7a3a1a',.45),'b'),

skull:(c,d,l,o,u)=>_obj(u,'M20 3 C9 3 5 12 7 21 Q8 25 12 26 V31 Q12 34 15 34 H25 Q28 34 28 31 V26 Q32 25 33 21 C35 12 31 3 20 3Z',
 _E(14.5,18,4.3,5,OLN)+_E(25.5,18,4.3,5,OLN)+_E(13.4,16.4,1.3,1.8,W,.35)+_E(24.4,16.4,1.3,1.8,W,.35)+_P('M20 21 L17.6 26 H22.4Z',OLN)+_L('M16 28.5 V34 M20 28.5 V34 M24 28.5 V34',d,1.6,.9)+_P('M12 28 H28 V30 H12Z',d,.4)
 +_L('M10 9 Q14 5 20 5',W,2,.55)+_L('M28 8 L25 12 L27 15',d,1,.6)+_P('M28 5 Q35 12 33 21 Q32 25 28 26 V31 Q28 34 25 34 H27 Q32 30 32 20 Q33 12 28 5Z',d,.3),'b'),
claw:(c,d,l,o,u)=>_obj(u,'M6 4 C24 2 36 14 33 37 C27 24 16 17 6 15Z',
 _P('M33 37 C27 24 16 17 6 15 L6 18 C16 20 26 28 33 37Z',d,.5)+_L('M9 6 C22 5 31 12 31 26',W,2.2,.55)+_L('M10 4 V15 M14 4 V16 M18 5 V17',d,1,.5)+_P('M0 0 H8 V20 H0Z',d,.5),'b'),
egg:(c,d,l,o,u)=>_obj(u,'M20 3 Q33 8 33 24 Q33 37 20 37 Q7 37 7 24 Q7 8 20 3Z',
 [[16,18,2.2],[25,26,2.6],[15,29,1.8],[24,14,1.5],[20,23,1.3],[28,19,1.2]].map(s=>_C(s[0],s[1],s[2],d,.55)).join('')+_E(14,12,3,5.5,W,.55,22)+_L('M22 31 L24 28 L22 26 L25 23',d,1.2,.7)+_P('M33 24 Q33 37 20 37 Q29 33 29 22Z',d,.3),'r'),
wood:(c,d,l,o,u)=>_obj(u,'M6 11 H30 V31 H6Z',[15,20,25].map(y=>_L(`M4 ${y} Q16 ${y-3} 32 ${y+1}`,d,1.6,.7)).join('')+_L('M4 13 H32',W,1.4,.35)+_L('M4 28 Q16 26 32 29',l,1.2,.6),'b')
 +_obj(u,'M30 21 m-6 0 a6 10 0 1 0 12 0 a6 10 0 1 0 -12 0Z',`<ellipse cx="30" cy="21" rx="4" ry="7" fill="none" stroke="${d}" stroke-width="1.3"/><ellipse cx="30" cy="21" rx="2" ry="3.6" fill="none" stroke="${d}" stroke-width="1.3"/>`+_C(30,21,.8,d)+_L('M26.5 14 Q28 11 31 11',W,1.2,.6),'r'),
rose:(c,d,l,o,u)=>[-72,-36,0,36,72].map(a=>`<g transform="translate(20 29) rotate(${a})">`+_obj(u,'M0 0 Q-10 -6 -7 -16 Q0 -22 7 -16 Q10 -6 0 0Z',_L('M-4 -14 Q-2 -8 0 -3',d,1.2,.6)+_L('M-4 -17 Q0 -19 3 -17',W,1.4,.6),'b',2.2)+`</g>`).join('')+_obj(u,_cp(20,27,4),_C(19,26,1.2,W,.5),'r',2),
footprint:(c,d,l,o,u)=>_obj(u,'M4 9 Q4 5 8 5 H32 Q36 5 36 9 V30 Q36 34 32 34 H8 Q4 34 4 30Z',_P('M0 27 H40 V40 H0Z',d,.5)+_C(9,10,1,W,.4)+_C(31,24,1,'#000',.3)
 +[['M13 22 L9.5 13 L16 16Z',0],['M20 20 L19 9 L24 17Z',0],['M26 22 L31 13 L29 23Z',0]].map(t=>_P(t[0],OLN,.5)+_L(t[0].replace(/Z/,'')+'Z',W,1,.5)).join('')+_E(19.5,25,6,3.2,OLN,.5)+_L('M13.5 26 Q19.5 29 26 26',W,1,.5)+_L('M7 8 H20',W,1.6,.35),'b'),
helmet:(c,d,l,o,u)=>_obj(u,'M2 27 Q2 24 6 25 H34 Q38 24 38 27 Q38 33 33 32 H7 Q2 33 2 27Z',_L('M5 30 H35',d,1,.5)+_P('M0 29 H40 V40 H0Z',d,.5),'h',2.2)
 +_obj(u,'M5 26 Q5 8 20 7 Q35 8 35 26Z',_L('M10 21 Q12 12 20 10.5',W,2.4,.6)+_C(20,11,1.4,d,.9)+_L('M5 24 H35',d,1.4,.6)+_P('M35 8 V27 H27 Q30 14 25 7Z',d,.35)+_L('M20 7.5 V25',d,1,.35),'r'),
canteen:(c,d,l,o,u)=>_T('M24 5 Q34 2 33 13',4,'#6a4a2a',2)+_obj(u,'M16 3 H24 V10 H16Z',_L('M17.5 3 V10',W,1.2,.5),'h',2)
 +_obj(u,_cp(20,24,14.5),`<circle cx="20" cy="24" r="11.2" fill="none" stroke="${l}" stroke-width="1" stroke-dasharray="2 1.6" opacity=".85"/><circle cx="20" cy="24" r="8" fill="${d}" opacity=".3"/>`+_E(13.5,16.5,5,3,W,.4,-35)+_P('M32 30 Q28 38 18 38 Q30 36 34 24Z',d,.35),'r'),
tin:(c,d,l,o,u)=>_obj(u,'M5 17 H31 V32 Q31 34 29 34 H7 Q5 34 5 32Z',_L('M9 20 V32',W,1.6,.4)+_P('M0 29 H40 V40 H0Z',d,.4)+_L('M5 24 H31',d,1,.35),'h')
 +_obj(u,'M4 11 H32 Q34 11 34 13 V19 H2 V13 Q2 11 4 11Z',_L('M5 13.5 H31',W,1.6,.6)+_C(7,16,1,d,.8)+_C(29,16,1,d,.8),'b')+_T('M7 12 Q20 -3 33 12',4.4,d,2.2)+_L('M9 9 Q15 3 21 2.6',W,1.2,.5),
button:(c,d,l,o,u)=>_obj(u,_cp(20,20,15),`<circle cx="20" cy="20" r="11" fill="none" stroke="${d}" stroke-width="1.8"/><circle cx="20" cy="20" r="9.8" fill="none" stroke="${l}" stroke-width=".9" opacity=".8"/>`
 +_P('M20 12 L22 17.5 L28 17.8 L23.4 21.6 L25 27.5 L20 24.2 L15 27.5 L16.6 21.6 L12 17.8 L18 17.5Z',d,.75)+_L('M8 13 Q11 8 17 6',W,2.2,.7)+_C(20,20,1.2,l)+_S(31,10,2.2),'m'),
trench:(c,d,l,o,u)=>_obj(u,'M12 36 V17 Q12 7 20 3 Q28 7 28 17 V36Z',_L('M12 29 H28 M12 23 H28',shade(c,-.5),2.6)+_L('M12 29 H28',l,.8,.6)
 +_C(20,19,1.6,l,.9)+[[-1,0],[1,0],[0,-1],[0,1]].map(p=>_E(20+p[0]*3,19+p[1]*3,1.4,1.4,l,.85)).join('')+_L('M16 14 Q16 9 19 6',W,2,.55)+_P('M28 7 V36 H24 Q27 20 24 5Z',d,.4),'h')
 +_obj(u,'M9 33 H31 V37 H9Z',_L('M10 34.4 H30',W,1,.4),'b',2),
compass:(c,d,l,o,u)=>`<circle cx="20" cy="5.5" r="4" fill="none" stroke="${OLN}" stroke-width="4"/><circle cx="20" cy="5.5" r="4" fill="none" stroke="${c}" stroke-width="2"/>`
 +_obj(u,_cp(20,23,15),'','m')+`<defs><radialGradient id="${u}fc" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff7de"/><stop offset="1" stop-color="#cdbf94"/></radialGradient></defs>`
 +_obj(u,_cp(20,23,11.2),Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return _L(`M${(20+Math.sin(a)*8.8).toFixed(1)} ${(23-Math.cos(a)*8.8).toFixed(1)} L${(20+Math.sin(a)*10.6).toFixed(1)} ${(23-Math.cos(a)*10.6).toFixed(1)}`,OLN,i%3?.8:1.4,.8);}).join('')
 +_P('M20 13.5 L23.4 23 H16.6Z','#e8344f')+_P('M20 32.5 L23.4 23 H16.6Z','#f4f0e6')+_L('M20 13.5 L23.4 23 L20 32.5 L16.6 23Z',OLN,1,.9)+_C(20,23,1.6,OLN)+_C(19.6,22.6,.5,W)+_L('M11 18 Q13 13.5 18 12',W,1.6,.7),'fc',2),
letter:(c,d,l,o,u)=>`<g transform="rotate(-6 20 20)">`+_obj(u,'M4 9 H36 V32 Q36 34 34 34 H6 Q4 34 4 32Z',_P('M4 11 L20 23 L36 11 V8 H4Z',d,.35)+_P('M4 34 L16 22 M36 34 L24 22',d,0)+_L('M4 33 L15 22.5 M36 33 L25 22.5',d,1.2,.6)+_E(12,28,6,2,'#000',.08),'b')
 +_L('M4 10.5 L20 23 L36 10.5',d,1.6,.9)+_C(20,23,4,'#d1334a')+_O(_cp(20,23,4),1.8)+_C(18.8,21.8,1.2,W,.55)+_P('M20 20.6 L21 22.6 L23.2 22.8 L21.5 24.1 L22 26 L20 24.9 L18 26 L18.5 24.1 L16.8 22.8 L19 22.6Z','#8a1224',.8)+`</g>`,
book:(c,d,l,o,u)=>_obj(u,'M11 7 H34 V36 H11Z',_L('M12 12 H34 M12 17 H34 M12 22 H34 M12 27 H34 M12 32 H34','#b9a77c',.8,.8),'fc2')
 +_obj(u,'M7 5 H31 Q33 5 33 7 V33 Q33 35 31 35 H7Z',_P('M7 5 H14 V35 H7Z',d,.55)+_L('M14 5 V35',OLN,1.2,.6)+_L('M9 9 H12 M9 31 H12',l,1.2,.8)+_P('M17 11 H29 V20 H17Z',l,.35)+_L('M19 14 H27 M19 17 H25',d,1.3,.8)+_L('M30 6 V34',W,1.2,.3)+_P('M26 5 V36 H33 V5Z',d,.2),'b')
 +_P('M26 33 V39 L28 37 L30 39 V33Z','#d1334a')+_O('M26 33 V39 L28 37 L30 39 V33',1.6),
map:(c,d,l,o,u)=>_obj(u,'M4 9 L14 12 L26 8 L36 11 V32 L26 29 L14 33 L4 30Z',_P('M4 9 L14 12 V33 L4 30Z',d,.22)+_P('M26 8 L36 11 V32 L26 29Z',d,.28)+_P('M14 12 L26 8 V29 L14 33Z',W,.15)+_L('M14 12 V33 M26 8 V29',OLN,1.2,.6)
 +_L('M7 24 Q12 19 17 22 T24 16',d,1.3,.7,'1.6 1.6')+_L('M18 14 Q22 12 24 14 M5 14 Q8 13 11 15',d,.9,.5)+_L('M26 21 L32 26 M32 21 L26 26','#e8344f',2.4,.95),'b'),
medal:(c,d,l,o,u)=>_obj(u,'M10 2 H30 L24 19 H16Z',_P('M18 2 H22 L21.4 19 H18.6Z','#e8344f')+_P('M10 2 H14 L17 19 H16Z',W,.18),'bl',2.2)
 +_obj(u,_cp(20,27,10.4),`<circle cx="20" cy="27" r="7.8" fill="none" stroke="${d}" stroke-width="1.3"/>`+_P('M20 21 L21.8 25.2 L26.4 25.5 L22.9 28.4 L24 32.8 L20 30.4 L16 32.8 L17.1 28.4 L13.6 25.5 L18.2 25.2Z',d,.8)+_L('M12 22 Q14 19 18 18',W,1.8,.7),'m'),
tag:(c,d,l,o,u)=>_L('M17.5 13 Q7 8 12 2.5',OLN,3.2)+_L('M17.5 13 Q7 8 12 2.5',c,1.4,1,'2 1.4')+_L('M22.5 13 Q33 8 28 2.5',OLN,3.2)+_L('M22.5 13 Q33 8 28 2.5',c,1.4,1,'2 1.4')
 +_obj(u,'M10 12 Q10 9 13 9 H27 Q30 9 30 12 V30 Q30 37 20 37 Q10 37 10 30Z',_P('M10 30 Q10 37 20 37 Q30 37 30 30 V33 H10Z',d,.4)+`<path d="M12.5 13 Q12.5 11.5 14 11.5 H26 Q27.5 11.5 27.5 13 V30 Q27.5 34.5 20 34.5 Q12.5 34.5 12.5 30Z" fill="none" stroke="${d}" stroke-width="1.2" opacity=".8"/>`
 +_L('M15 21 H25 M15 25 H25 M17 29 H23',d,1.5,.8)+_L('M12 12 V28',W,1.6,.5),'m')+_C(20,14.6,2.2,OLN),
radio:(c,d,l,o,u)=>_T('M28 14 L34 2',3.6,c,1.6)+_C(34,2,2.2,l)+_O(_cp(34,2,2.2),1.4)+_T('M13 14 Q20 7 27 14',4,c,1.8)
 +_obj(u,'M5 13 H35 Q36 13 36 14 V33 Q36 35 34 35 H6 Q4 35 4 33 V14 Q4 13 5 13Z',_P('M7 16 H33 V32 H7Z',d,.35)+_L('M6 14.6 H34',W,1.4,.5)+_P('M4 31 H36 V36 H4Z',d,.4),'b')
 +_obj(u,_cp(13.5,24,5.2),_L('M10 21.5 Q12 19.5 15 20',W,1.2,.7)+_L('M13.5 24 L16 21.5',OLN,1,.9),'fc2',1.8)+_C(13.5,24,1.1,OLN)
 +_L('M22 20 H32 M22 24 H32 M22 28 H32',OLN,1.4,.75)+_C(31,17.4,1.5,l)+_C(25.5,17.4,1.5,l)+_O(_cp(31,17.4,1.5),1)+_O(_cp(25.5,17.4,1.5),1),
binoc:(c,d,l,o,u)=>_obj(u,'M15 17 H25 V26 H15Z','','m',2)+[11,29].map(x=>_obj(u,`M${x-6} 13 H${x+6} V35 Q${x+6} 37 ${x+4} 37 H${x-4} Q${x-6} 37 ${x-6} 35Z`,_L(`M${x-3.5} 15 V34`,W,1.6,.45),'h')
 +_obj(u,`M${x-5} 5 H${x+5} V13 H${x-5}Z`,'','h',2)+_C(x,33,4.2,'#5aa8e0')+_O(_cp(x,33,4.2),1.6)+_E(x-1.2,31.6,1.6,1,W,.8,-30)).join(''),
watch:(c,d,l,o,u)=>`<circle cx="20" cy="5.5" r="4" fill="none" stroke="${OLN}" stroke-width="4"/><circle cx="20" cy="5.5" r="4" fill="none" stroke="${c}" stroke-width="2"/>`
 +_obj(u,'M17 7 H23 V11 H17Z','','m',2)+_obj(u,_cp(20,25,14),'','m')+`<defs><radialGradient id="${u}fc" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff7de"/><stop offset="1" stop-color="#d4c79c"/></radialGradient></defs>`
 +_obj(u,_cp(20,25,10.6),Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return _L(`M${(20+Math.sin(a)*8.4).toFixed(1)} ${(25-Math.cos(a)*8.4).toFixed(1)} L${(20+Math.sin(a)*9.8).toFixed(1)} ${(25-Math.cos(a)*9.8).toFixed(1)}`,OLN,i%3?.7:1.3,.85);}).join('')+_L('M20 25 V18.5 M20 25 L24.6 27.6',OLN,1.8)+_C(20,25,1.3,OLN)+_L('M12.5 19.5 Q14.5 16 18 15',W,1.5,.75),'fc',1.8),
badge:(c,d,l,o,u)=>_obj(u,'M20 3 L35 8 V20 Q35 31 20 37 Q5 31 5 20 V8Z',_L('M9 10 L20 6',W,1.8,.6)+_P('M20 3 L35 8 V20 Q35 31 20 37Z',d,.25),'m')
 +_obj(u,'M20 9 L30 12.4 V20 Q30 28 20 32.5 Q10 28 10 20 V12.4Z',_P('M0 0 H40 V40 H0Z',d,.5),'b',1.6)+_P('M20 11.5 L22.4 17.6 L29 17.9 L23.9 22 L25.7 28.4 L20 24.7 L14.3 28.4 L16.1 22 L11 17.9 L17.6 17.6Z',l)+_O('M20 11.5 L22.4 17.6 L29 17.9 L23.9 22 L25.7 28.4 L20 24.7 L14.3 28.4 L16.1 22 L11 17.9 L17.6 17.6Z',1.2),

lamp:(c,d,l,o,u)=>_T('M14 9 Q20 -1 26 9',5,c,2.4)+_obj(u,'M12 9 H28 L26 14 H14Z','','m',2)
 +_obj(u,'M13 14 H27 L29 31 H11Z',_P('M20 15 Q25 21 20 29 Q15 21 20 15Z','#ffcf4a')+_P('M20 20 Q22.4 23.6 20 27 Q17.6 23.6 20 20Z','#fff6c0')+_L('M16 14 V31 M24 14 V31',OLN,1.1,.7)+_L('M14 16 L14.8 29',W,1.4,.5),'gl',2)
 +_obj(u,'M9 31 H31 L30 36 H10Z',_L('M11 33 H29',W,1.2,.4),'m',2),
oillamp:(c,d,l,o,u)=>_T('M31 21 Q40 22 34 31',5.2,c,2.6)+_T('M9 24 Q2 20 5 12',5.6,c,3)+_C(5,10,2.6,'#ffcf4a')+_O(_cp(5,10,2.6),1.4)+_C(5,10,1.1,'#fff6c0')
 +_obj(u,'M8 21 Q10 17 20 17 Q30 17 32 21 Q32 32 20 34 Q8 32 8 21Z',_P('M8 26 Q20 30 32 26 L32 34 H8Z',d,.35)+_L('M11 21 Q13 19 18 18.5',W,1.8,.65)+_L('M12 25 Q20 28 28 25',d,1.1,.7),'m')
 +_obj(u,'M12 17 Q12 12 20 12 Q28 12 28 17Z',_L('M15 15 Q17 13.5 20 13.5',W,1.4,.6),'m',2)+_C(20,10.6,2,l)+_O(_cp(20,10.6,2),1.4)+_obj(u,'M15 34 H25 L26 37 H14Z','','m',2),
hardhat:(c,d,l,o,u)=>_obj(u,'M3 27 H37 V30 Q37 32 35 32 H5 Q3 32 3 30Z',_L('M5 29 H35',d,1,.5)+_P('M0 29 H40 V40 H0Z',d,.4),'h',2.2)
 +_obj(u,'M6 27 Q6 9 20 8 Q34 9 34 27Z',_P('M17 5 H23 V27 H17Z',l,.35)+_L('M10 21 Q12 13 18 10.5',W,2.2,.6)+_P('M34 9 V27 H27 Q30 15 26 8Z',d,.35),'r')
 +_C(20,19,4.6,'#fff3b0')+_O(_cp(20,19,4.6),1.8)+_C(20,19,2.4,'#fff')+_L('M20 11 V13 M12.5 15 L14 16.2 M27.5 15 L26 16.2',W,1.3,.8),
ring:(c,d,l,o,u)=>`<ellipse cx="20" cy="26" rx="11.5" ry="9.5" fill="none" stroke="${OLN}" stroke-width="9.4"/><ellipse cx="20" cy="26" rx="11.5" ry="9.5" fill="none" stroke="${c}" stroke-width="5.4"/>`
 +`<path d="M9.5 23 A11.5 9.5 0 0 1 20 16.5" fill="none" stroke="${W}" stroke-width="1.4" opacity=".6" stroke-linecap="round"/><path d="M12 32 A11.5 9.5 0 0 0 30 32" fill="none" stroke="${d}" stroke-width="1.8" opacity=".5" stroke-linecap="round"/>`
 +`<g transform="translate(11 -1) scale(.45)">`+_obj(u,'M10 6 H30 L37 15 L20 36 L3 15Z',_P('M10 6 H30 L26 15 H14Z',W,.4)+_P('M30 6 L37 15 H26Z','#000',.25)+_P('M26 15 H37 L20 36Z','#000',.3)+_L('M3 15 H37 M14 15 L20 36 M26 15 L20 36',OLN,1.4,.5),'rb',4.5)+`</g>`+_S(15,5,2),
bangle:(c,d,l,o,u)=>`<ellipse cx="20" cy="22" rx="13" ry="11" fill="none" stroke="${OLN}" stroke-width="11.6"/><ellipse cx="20" cy="22" rx="13" ry="11" fill="none" stroke="${c}" stroke-width="7.4"/>`
 +`<ellipse cx="20" cy="22" rx="13" ry="11" fill="none" stroke="${d}" stroke-width="1.2" stroke-dasharray="1.2 3.2" opacity=".85"/><path d="M8 18 A13 11 0 0 1 22 11" fill="none" stroke="${W}" stroke-width="1.6" opacity=".6" stroke-linecap="round"/><path d="M12 31 A13 11 0 0 0 32 30" fill="none" stroke="${d}" stroke-width="2" opacity=".45" stroke-linecap="round"/>`+_S(30,11,2),
necklace:(c,d,l,o,u)=>{let b='';for(let i=0;i<=10;i++){const t=i/10,x=(1-t)*(1-t)*5+2*(1-t)*t*20+t*t*35,y=(1-t)*(1-t)*7+2*(1-t)*t*32+t*t*7;if(i===5)continue;
  b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="url(#${u}${i%3==1?'m':'r'})" stroke="${OLN}" stroke-width="1.7"/>`+_C((x-1).toFixed(1),(y-1).toFixed(1),.9,W,.7);}
 return b+_obj(u,'M20 22 L25 29 L20 38 L15 29Z',_L('M20 22 L20 38',OLN,.8,.4)+_P('M20 22 L25 29 L20 29Z',W,.35)+_P('M20 29 L25 29 L20 38Z','#000',.2),'gd',2)+_S(18,27,1.8);},
vase:(c,d,l,o,u)=>_T('M8 14 Q0 14 2 24 Q3 28 8 28',5.6,c,3)+_T('M32 14 Q40 14 38 24 Q37 28 32 28',5.6,c,3)
 +_obj(u,'M14 4 H26 L25 9 Q35 13 34 25 Q33 34 26 37 H14 Q7 34 6 25 Q5 13 15 9Z',_P('M0 15 H40 V19 H0Z',OLN,.8)+Array.from({length:8},(_,i)=>_P(`M${4+i*5} 15 h2.4 v4 h-2.4Z`,l,.8)).join('')+_P('M0 26 H40 V28 H0Z',OLN,.7)
 +_L('M12 12 Q9 17 10 25',W,2.2,.5)+_P('M34 25 Q33 34 26 37 L22 37 Q31 34 30 25Z',d,.35)+_P('M13 4 H27 V7 H13Z',d,.5),'h'),
statue:(c,d,l,o,u)=>_obj(u,'M5 33 Q5 28 11 25 L16 23 H24 L29 25 Q35 28 35 33Z',_L('M12 27 Q14 31 13 33 M20 25 Q21 29 20 33 M28 27 Q26 31 27 33',d,1.2,.6)+_L('M8 30 Q10 27 13 26',W,1.5,.55),'b')
 +_obj(u,'M17 19 H23 V24 H17Z','','h',2)+_obj(u,'M20 3.5 Q28 3.5 28 13 Q28 21 20 23 Q12 21 12 13 Q12 3.5 20 3.5Z',_P('M12 12 Q12 2 20 2 Q28 2 28 12 Q24 7 20 8 Q16 7 12 12Z',d,.55)+_C(14,8,1.5,d,.5)+_C(26,8,1.5,d,.5)+_L('M15 14 Q16.5 13 18 14 M22 14 Q23.5 13 25 14 M20 14 V18 Q21.2 18.8 19.4 18.6 M18 20.4 Q20 21.4 22 20.4',d,1.1,.9)+_L('M13 10 V16',W,1.4,.5),'b')+_obj(u,'M7 33 H33 V38 H7Z',_L('M8 35 H32',W,1,.4),'h',2),
tablet:(c,d,l,o,u)=>_obj(u,'M7 5 H29 L35 11 V33 Q35 36 32 36 H9 Q6 36 6 33 V9 Q6 5 7 5Z',[13,19,25,31].map(y=>Array.from({length:5},(_,i)=>_P(`M${10+i*5} ${y-2} L${13+i*5} ${y-1} L${11+i*5} ${y+2.2}Z`,d,.85)).join('')+_L(`M9 ${y+3.6} H31`,d,.7,.4)).join('')+_P('M29 5 L35 11 H29Z',d,.45)+_L('M8 7 H27',W,1.6,.45)+_P('M0 33 H40 V40 H0Z',d,.35)+_L('M7 13 V30',W,1.2,.3),'b'),
mask:(c,d,l,o,u)=>_obj(u,'M4 14 Q4 2 20 2 Q36 2 36 14 L37 36 L28 36 L27 22 L13 22 L12 36 L3 36Z',[6,10,14,18,22,26,30,34].map(y=>_L(`M0 ${y} H40`,'#2f5fd0',2.2,.95)).join('')+_L('M7 6 V33',W,1.2,.35)+_P('M36 14 L37 36 L33 36 L32 14Z','#000',.25),'m')
 +_obj(u,'M12 12 Q12 5 20 5 Q28 5 28 12 V22 Q28 33 20 36 Q12 33 12 22Z',_E(16,15,3,1.8,OLN)+_E(24,15,3,1.8,OLN)+_C(16.6,14.6,.9,W)+_C(24.6,14.6,.9,W)+_L('M12.6 15 L10 16.4 M27.4 15 L30 16.4',OLN,1.2)+_L('M13 11.6 Q16 10 18.6 11.6 M21.4 11.6 Q24 10 27 11.6',d,1.2,.9)+_L('M20 17 V24 Q21.8 25.6 18.4 25.6',d,1.3,.8)+_L('M17 29.4 Q20 31.4 23 29.4',d,1.3,.9)+_L('M13.4 8 V24',W,1.6,.5)+_P('M28 12 V22 Q28 33 20 36 Q26 32 26 22 V12Z',d,.3),'m'),
tusk:(c,d,l,o,u)=>_obj(u,'M6 4 Q3 30 22 35 Q33 37 36 30 Q26 29 21 22 Q15 14 18 4Z',[8,12,16].map(y=>_L(`M${4+ (y-8)*.6} ${y} Q11 ${y+2} 19 ${y-1}`,d,1,.5)).join('')+_L('M8 9 Q8 26 21 32',W,2.2,.55)+_P('M36 30 Q26 29 21 22 L23 22 Q27 27 36 28Z',d,.4)+_P('M4 3 H20 V8 H4Z',d,.35),'b')+_E(12,4.4,6.2,2.2,d,.9)+_O('M5.8 4.4 Q12 7 18.2 4.4',1.6)+_E(12,4,5,1.4,OLN,.75),
antler:(c,d,l,o,u)=>{const P='M20 36 V18 M20 25 L9 12 M20 21 L31 8 M9 12 L7 5 M9 12 L14 6 M31 8 L34 3 M31 8 L26 4';return _L(P,OLN,8.6)+_L(P,c,4.6)+_L('M18.8 34 V19 M18 24 L8.4 12.6 M19 20 L30 7.6',W,1.3,.5)+_L('M21.2 34 V20 M21 25 L11 13 M23 21 L31 10',d,1.3,.45)+_E(20,35,6.2,2.4,d)+_O('M13.8 35 Q20 38.6 26.2 35',1.8);},
flower:(c,d,l,o,u)=>_obj(u,'M6 12 L14 5 L28 5 L35 13 L34 30 L26 36 L12 36 L5 29Z',_P('M6 12 L14 5 L22 14 L12 22Z',W,.4)+_P('M34 30 L26 36 L22 26 L33 22Z','#000',.12)+_L('M14 5 L22 14 L28 5 M22 14 L22 26 M12 22 L5 29',W,1,.6),'ic')
 +[0,72,144,216,288].map(a=>`<g transform="translate(20 21) rotate(${a})">`+_obj(u,'M0 0 Q-5.4 -4 -4.6 -9 Q0 -13.4 4.6 -9 Q5.4 -4 0 0Z',_L('M0 -2 V-9',d,.8,.6),'r',1.6)+`</g>`).join('')+_C(20,21,3.2,'#ffe27a')+_O(_cp(20,21,3.2),1.5)+_C(19,20,.9,W,.8)+_S(30,9,2.2),

amberbug:(c,d,l,o,u)=>_amb(u,c,d,l,`<g fill="#3a2008" opacity=".85"><ellipse cx="20" cy="23" rx="3.4" ry="6"/><circle cx="20" cy="15.6" r="2.4"/></g>`+_L('M17 20 L11 16.5 M23 20 L29 16.5 M17 24 L10 25 M23 24 L30 25 M18 28 L12.5 32 M22 28 L27.5 32 M19 13.5 L17 10 M21 13.5 L23 10','#3a2008',1.3,.85)+_E(14,19,4.5,2.2,'#fff',.35,-20)+_E(26,19,4.5,2.2,'#fff',.35,20)),
amberspider:(c,d,l,o,u)=>_amb(u,c,d,l,`<g fill="#3a2008" opacity=".88"><ellipse cx="20" cy="24" rx="4.6" ry="5.4"/><circle cx="20" cy="16.5" r="2.7"/></g>`+_L('M18 17 L12 12 L9 15 M18 19 L10 19 L8 23 M18 22 L10 26 L9 31 M19 26 L14 32 L14 35 M22 17 L28 12 L31 15 M22 19 L30 19 L32 23 M22 22 L30 26 L31 31 M21 26 L26 32 L26 35','#3a2008',1.2,.85)),
amberfrog:(c,d,l,o,u)=>_amb(u,c,d,l,`<g fill="#3a2008" opacity=".88"><ellipse cx="20" cy="24" rx="7" ry="6"/><ellipse cx="20" cy="17" rx="5.2" ry="3.8"/><circle cx="16" cy="13.6" r="1.8"/><circle cx="24" cy="13.6" r="1.8"/></g>`+_L('M14 27 Q8 28 9 32 L14 31 M26 27 Q32 28 31 32 L26 31 M15 21 L10 19 M25 21 L30 19','#3a2008',2,.88)+_C(16,13.4,.6,W)+_C(24,13.4,.6,W)),
feather:(c,d,l,o,u)=>_amb(u,c,d,l,_P('M12 31 Q16 14 28 10 Q27 22 12 31Z','#3a2008',.85)+_L('M11 32 L27 11','#e8b45a',1,.9)+_L('M16 24 L12 22 M19 20 L15 17 M22 17 L19 13 M18 26 L21 28','#3a2008',1,.8)),
amberleaf:(c,d,l,o,u)=>_amb(u,c,d,l,_P('M11 30 Q10 14 29 11 Q30 28 11 30Z','#3a2008',.85)+_L('M11 30 Q20 21 28 12 M16 25 L15 19 M21 20 L22 15 M20 24 L26 25','#e8b45a',1,.85)),
amber:(c,d,l,o,u)=>_amb(u,c,d,l,_C(24,24,1.6,W,.5)+_C(17,26,1,W,.45)+_C(26,17,1.1,W,.4)+_L('M12 22 L19 20 L22 26 M22 26 L30 28','#7a4a10',1,.55)+_P('M5 21 Q4 7 19 5 L22 12 L12 18Z',W,.2)),
plume:(c,d,l,o,u)=>{let br='';for(let i=1;i<=9;i++){const t=i/10,x=(1-t)*(1-t)*7+2*(1-t)*t*16+t*t*33,y=(1-t)*(1-t)*35+2*(1-t)*t*18+t*t*6,dx=2*(1-t)*9+2*t*17,dy=2*(1-t)*(-17)+2*t*(-12),n=Math.hypot(dx,dy),nx=-dy/n,ny=dx/n,L=7-t*3;
  br+=_L(`M${x.toFixed(1)} ${y.toFixed(1)} L${(x+nx*L+dx/n*1.5).toFixed(1)} ${(y+ny*L+dy/n*1.5).toFixed(1)}`,d,1,.55)+_L(`M${x.toFixed(1)} ${y.toFixed(1)} L${(x-nx*L+dx/n*1.5).toFixed(1)} ${(y-ny*L+dy/n*1.5).toFixed(1)}`,d,1,.55);}
 return _obj(u,'M7 35 Q4 12 31 3 Q37 4 35 10 Q33 29 11 35Z',br+_L('M5 37 Q16 18 34 5',OLN,2.4)+_L('M5 37 Q16 18 34 5',l,1,.9)+_L('M9 24 Q14 12 26 7',W,1.6,.45),'b');},
fern:(c,d,l,o,u)=>{let f='';for(let i=0;i<9;i++){const y=32-i*2.9,len=9-i*.7;f+=_L(`M20 ${y.toFixed(1)} L${(20-len).toFixed(1)} ${(y-3.6).toFixed(1)} M20 ${y.toFixed(1)} L${(20+len).toFixed(1)} ${(y-3.6).toFixed(1)}`,c,2,1);}
 return _slab(u,'')+_L('M20 35 V7',c,1.8)+f+_L('M19 33 V9',W,.8,.4)+_C(20,6.4,1.3,c);},
ribs:(c,d,l,o,u)=>[7,14,21,28].map(y=>{const p=`M10 ${y} Q30 ${y-7} 34 ${y+8}`;return _T(p,6.6,c,4)+_L(`M11 ${y-1.6} Q28 ${y-8} 31.6 ${y+2}`,W,1.1,.5)+_L(`M12 ${y+1} Q29 ${y-5} 33 ${y+7}`,d,1,.35);}).join('')
 +[5,10,15,20,25,30,35].map(y=>_obj(u,`M5 ${y-2.6} H12 V${y+2.6} H5Z`,_L(`M6.5 ${y-1.2} V${y+1.4}`,W,1,.5),'h',1.6)).join(''),
chest:(c,d,l,o,u)=>{const bd=shade(c,-.5),gl='#ffe27a';
 return _obj(u,'M5 18 H35 V34 Q35 35 34 35 H6 Q5 35 5 34Z',[10,15,20,25,30].map(x=>_L(`M${x} 18 V35`,d,1,.5)).join('')+_P('M0 31 H40 V40 H0Z',d,.4),'b')
 +_obj(u,'M5 18 Q5 6 20 6 Q35 6 35 18Z',_L('M9 15 Q11 9 19 8',W,1.8,.55)+_P('M35 18 Q35 6 20 6 Q31 9 31 18Z',d,.3),'r')
 +[[13,6.3,18],[27,6.3,18]].map(b=>_obj(u,`M${b[0]-2.2} 6.5 V35 H${b[0]+2.2} V6.5Z`,_C(b[0],11,.9,gl)+_C(b[0],26,.9,gl)+_C(b[0],31.5,.9,gl),'bd',1.8)).join('')
 +_obj(u,'M5 18 H35 V21 H5Z','','bd',1.6)+_obj(u,'M16.5 16 H23.5 V25 Q23.5 27 21.5 27 H18.5 Q16.5 27 16.5 25Z',_C(20,20,1.6,OLN)+_L('M20 21 V24',OLN,1.4),'gd',1.8);},
scarab:(c,d,l,o,u)=>_L('M10 16 L5 12 M10 22 L4 22 M11 28 L6 33 M30 16 L35 12 M30 22 L36 22 M29 28 L34 33',OLN,3.4)+_L('M10 16 L5 12 M10 22 L4 22 M11 28 L6 33 M30 16 L35 12 M30 22 L36 22 M29 28 L34 33',d,1.4)
 +_obj(u,'M20 9 Q31 10 31 23 Q31 36 20 37 Q9 36 9 23 Q9 10 20 9Z',_P('M20 9 V40 H0V0H20Z',W,.1)+_L('M20 15 V37',OLN,1.4,.8)+_L('M12 20 Q13 26 15 31 M28 20 Q27 26 25 31',d,1,.5)+_E(14,17,3.4,5,W,.5,-20)+_P('M31 23 Q31 36 20 37 Q28 33 28 22Z',d,.4),'r')
 +_obj(u,'M12 11 Q12 3 20 3 Q28 3 28 11 Q20 14 12 11Z',_L('M15 6 Q17 4.5 20 4.5',W,1.2,.6)+_P('M12 5 L9 2 L13 3Z M28 5 L31 2 L27 3Z',OLN,.9),'b',2),
mirror:(c,d,l,o,u)=>_obj(u,'M17 26 H23 L24 35 Q20 38 16 35Z',_L('M18.4 27 L18 34',W,1.2,.5),'h',2)
 +_obj(u,_cp(20,15,13),Array.from({length:12},(_,i)=>_C(20+Math.cos(i*30*Math.PI/180)*11.2,15+Math.sin(i*30*Math.PI/180)*11.2,.9,d,.9)).join(''),'m')
 +_obj(u,_cp(20,15,8.6),_P('M8 8 L24 4 L14 24 L8 24Z',W,.5)+_P('M26 14 L32 12 L26 24Z',W,.28)+_L('M13 10 Q15 8 19 7.6',W,1.6,.9),'mg',1.8)+_S(26,9,2.2),
tile:(c,d,l,o,u)=>_obj(u,'M5 5 H35 Q35 5 35 5 V35 H5Z',[0,1,2].map(r=>[0,1,2].map(q=>_P(`M${6+q*10} ${6+r*10} h8.6 v8.6 h-8.6Z`,shade(c,[-.2,.15,0,.3,-.35,.05,.1,-.1,.25][r*3+q]),1)+_P(`M${6+q*10} ${6+r*10} h8.6 v2 h-8.6Z`,W,.28)).join('')).join('')+_L('M5 5 V35',W,1.4,.3),'gr'),
goldrock:(c,d,l,o,u)=>`<defs><linearGradient id="${u}gg" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#a6a2ad"/><stop offset=".6" stop-color="#6c6874"/><stop offset="1" stop-color="#3f3b47"/></linearGradient></defs>`
 +_obj(u,'M5 29 L8 16 L16 8 L27 9 L35 17 L36 28 L28 34 L11 34Z',_P('M8 16 L16 8 L27 9 L22 16 L12 20Z',W,.2)+_P('M27 9 L35 17 L36 28 L28 34 L24 24 L22 16Z','#000',.28)
 +['M9 25 L16 21 L20 25 L14 29Z','M22 14 L29 15 L31 21 L25 20Z','M17 30 L23 28 L25 32 L19 33Z'].map(v=>`<path d="${v}" fill="url(#${u}m)" stroke="${OLN}" stroke-width="1.2"/>`).join('')+_S(26,16,2.2)+_S(12,24,1.8),'gg'),

};
function _amb(u,c,d,l,inner){return _obj(u,'M5 21 Q4 7 19 5 Q34 4 36 19 Q38 34 22 36 Q6 37 5 21Z',inner+_E(13,12,7,4,W,.45,-30)+_C(10,17,1.2,W,.7)+_L('M25 33 Q33 31 35 22',l,2,.5)+_P('M36 19 Q38 34 22 36 Q32 30 32 18Z',d,.25),'r');}
// Items whose art key in the data table is too generic: this maps item id -> a dedicated shape.
const ART_ID={rail_spike:'spike',pick_head:'pick',vein_slab:'goldrock',bronze_mirror:'mirror',scarab:'scarab',bird_wing:'plume',bird_tail:'plume',amber_leaf:'amberleaf',fern_fossil:'fern',
 mosaic_tile:'tile',amber_chip:'amber',amber_chunk:'amber',copal:'amber',resin_lump:'amber',amber_spider:'amberspider',amber_frog:'amberfrog',oil_lamp:'oillamp',miner_helmet:'hardhat',
 bracelet:'bangle',rex_rib:'ribs',saber_ribs:'ribs',mammoth_rib:'ribs'};
function itemIcon(id,size){
 const it=ITEM[id];size=size||40;
 if(!it)return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#9aa0b4" stroke="#14102a" stroke-width="2.5"/></svg>';
 const c=it.col||'#9aa0b4',fn=ART_SHAPES[ART_ID[id]||it.art]||ART_SHAPES.gem_round,d=shade(c,-.32),l=shade(c,.45),u='i'+(_iu++)+'_';
 const lg=(n,x2,y2,st)=>`<linearGradient id="${u}${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map((s,i)=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')}</linearGradient>`;
 const defs='<defs>'+lg('b',.35,1,[[0,shade(c,.32)],[.5,c],[1,shade(c,-.38)]])
  +`<radialGradient id="${u}r" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="${shade(c,.5)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.45)}"/></radialGradient>`
  +lg('h',1,0,[[0,shade(c,.35)],[.4,c],[1,shade(c,-.5)]])+lg('m',1,1,[[0,shade(c,.6)],[.3,c],[.55,shade(c,-.35)],[.8,shade(c,.15)],[1,shade(c,-.3)]])
  +lg('g',.6,1,[[0,shade(c,.55)],[.5,c],[1,shade(c,-.4)]])+lg('bd',.2,1,[[0,shade(c,-.35)],[1,shade(c,-.6)]])
  +lg('gl',0,1,[[0,'#fff3c0',.55],[1,'#ffcf4a',.35]])+lg('rb',.6,1,[[0,'#ff7a8a'],[.5,'#e8344f'],[1,'#8a1224']])+lg('gd',.6,1,[[0,'#fff0a0'],[.5,'#ffc933'],[1,'#b97c00']])
  +lg('ic',.5,1,[[0,'#ecf8ff'],[.5,'#a9d6f5'],[1,'#5f95cc']])+lg('bl',0,1,[[0,'#4a7bff'],[1,'#1f3fa8']])+lg('gr',0,1,[[0,'#8a8494'],[1,'#4a4556']])
  +lg('mg',.6,1,[[0,'#f4fcff'],[.5,'#a9d6f0'],[1,'#5f8fb8']])
  +`<radialGradient id="${u}fc2" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff7de"/><stop offset="1" stop-color="#cdbf94"/></radialGradient></defs>`;
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" overflow="visible">'+defs+'<ellipse cx="20" cy="37" rx="13" ry="2.4" fill="#000" opacity=".26"/>'+fn(c,d,l,OLN,u)+'</svg>';
}
