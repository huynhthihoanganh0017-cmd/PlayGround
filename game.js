(() => {
  'use strict';
  const canvas = document.querySelector('#game');
  const ctx = canvas.getContext('2d');
  const $ = (s) => document.querySelector(s);
  const ui = {floor:$('#floor-label'), timer:$('#timer'), timerCard:$('#timer-card'), list:$('#item-list'), toast:$('#toast'), screen:$('#screen'), result:$('#result-screen'), map:$('#map-card'), mission:$('#mission-title')};
  const W=1280,H=800, ITEMS=[
    {id:'bag',name:'Va li về quê',floor:3,x:395,y:306,icon:'🧳',color:'#f4a982',detail:'Chiếc va li đã sẵn sàng.'},
    {id:'ticket',name:'Vé xe khách',floor:3,x:280,y:530,icon:'✉',color:'#91d9c4',detail:'Vé xe quê — không thể quên.'},
    {id:'photo',name:'Ảnh gia đình',floor:3,x:500,y:215,icon:'▣',color:'#edcd81',detail:'Tấm ảnh nhỏ để mang về nhà.'}
  ];
  let state, keys=new Set(), last=performance.now(), toastTime=0, audioCtx=null, muted=true, paused=false;
  const floorNames={1:'TẦNG 1 · SẢNH & TAXI',2:'TẦNG 2 · HÀNG XÓM',3:'TẦNG 3 · NHÀ MÌNH',4:'TẦNG 4 · SÂN THƯỢNG'};
  const rooms={
    3:[['NHÀ MÌNH',195,169],['PHÒNG 3A',786,169],['PHÒNG 3B',1000,169]],
    2:[['TẦNG HAI',195,169],['PHÒNG 2A',786,169],['PHÒNG 2B',1000,169]]
  };
  function fresh(){return {started:false,floor:3,x:255,y:370,face:1,moving:false,items:new Set(),loaded:false,inTaxi:false,timer:null,done:false,anim:0,foot:0,alarmPlayed:false};}
  state=fresh();
  function toast(msg,ms=2300){ui.toast.textContent=msg;ui.toast.classList.add('show');toastTime=performance.now()+ms;}
  function playTone(freq=540,duration=.12,type='sine'){if(muted)return;try{audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.055,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch(_){}}
  function updateHUD(){ui.floor.textContent=floorNames[state.floor];document.querySelectorAll('.bubble').forEach(b=>b.classList.toggle('active',Number(b.dataset.floor)===state.floor));ui.list.innerHTML=ITEMS.map(it=>`<div class="item-row ${state.items.has(it.id)?'done':''}"><span class="item-dot">${state.items.has(it.id)?'✓':''}</span>${it.name}</div>`).join('');if(state.loaded)ui.mission.textContent='Đồ đã lên xe';else if(state.items.size===3)ui.mission.textContent='Đưa đồ xuống taxi';else ui.mission.textContent='Gom đồ về quê';ui.timerCard.classList.toggle('running',state.timer!==null&&!state.done);}
  function startGame(){state=fresh();paused=false;ui.screen.classList.remove('visible');ui.result.classList.remove('visible');updateHUD();toast('Tầng ba — gom đồ trước khi xuống sảnh nhé.',3000);last=performance.now();}
  function endGame(won){state.done=true;paused=false;ui.result.classList.add('visible');$('#result-title').textContent=won?'Về nhà thôi!':'Lỡ chuyến xe mất rồi…';$('#result-copy').textContent=won?'Bạn đã kịp mang theo những điều quan trọng. Tài xế chờ sẵn ngoài cửa — hành trình về quê bắt đầu.':'Đồng hồ đã điểm. Taxi rời bến mà bạn vẫn còn trong nhà. Hít một hơi, gom đồ và thử lại nhé.';$('#retry-btn').textContent=won?'CHƠI LẠI CHUYẾN ĐI  ↻':'THỬ LẠI  ↻';playTone(won?760:180,.4,'sine');}
  function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
  function nearAction(){let best=null,dist=Infinity;for(const it of ITEMS){if(it.floor!==state.floor||state.items.has(it.id))continue;const d=distance(state,it);if(d<dist){best={type:'item',data:it};dist=d}}
    const stair=floorStair();if(stair){const d=distance(state,stair);if(d<dist){best={type:'stair',data:stair};dist=d}}
    if(state.floor===1){const clock={x:625,y:500};const d=distance(state,clock);if(d<dist&&state.timer===null){best={type:'clock',data:clock};dist=d}const taxi={x:65,y:474};const td=distance(state,taxi);if(td<dist){best={type:'taxi',data:taxi};dist=td}}
    return dist<72?best:null;
  }
  function floorStair(){if(state.floor===4)return{x:1080,y:605,label:'Cầu thang xuống tầng 3',next:3};if(state.floor===3)return{x:1080,y:605,label:'Cầu thang xuống tầng 2',next:2};if(state.floor===2)return{x:1080,y:605,label:'Cầu thang xuống sảnh',next:1};if(state.floor===1)return{x:1080,y:605,label:'Cầu thang lên tầng 2',next:2};return null;}
  function interact(){if(!state.started||state.done||paused)return;const act=nearAction();if(!act){toast('Chưa có gì để tương tác — hãy lại gần hơn.',1200);return}if(act.type==='item'){const it=act.data;state.items.add(it.id);toast(`${it.icon}  ${it.detail}`);playTone(620,.14);updateHUD();return}if(act.type==='stair'){state.floor=act.data.next;state.x=act.data.next===1?1050:1040;state.y=550;toast(`Bạn đã lên tầng ${state.floor}.`);playTone(420,.12);updateHUD();return}if(act.type==='clock'){if(state.timer===null){state.timer=300;toast('Tích tắc! Taxi chạy sau 5 phút — nhanh lên!',3200);ui.timerCard.classList.add('running');playTone(880,.3,'triangle');return}}
    if(act.type==='taxi'){if(state.items.size<ITEMS.length){const missing=ITEMS.filter(i=>!state.items.has(i.id)).map(i=>i.name).join(', ');toast(`Còn thiếu: ${missing}`,2700);return}if(!state.loaded){state.loaded=true;toast('Đã xếp đồ lên cốp taxi. E lần nữa để lên xe.',2600);updateHUD();playTone(720,.2);return}state.inTaxi=true;endGame(true)}}
  function move(dt){if(!state.started||state.done||paused)return;let dx=0,dy=0;if(keys.has('ArrowLeft')||keys.has('a'))dx--;if(keys.has('ArrowRight')||keys.has('d'))dx++;if(keys.has('ArrowUp')||keys.has('w'))dy--;if(keys.has('ArrowDown')||keys.has('s'))dy++;dx+=touchVec.x;dy+=touchVec.y;const mag=Math.hypot(dx,dy);if(mag>0){dx/=Math.max(1,mag);dy/=Math.max(1,mag)}const sprint=keys.has('Shift')?1.52:1;state.moving=mag>.08;state.x+=dx*220*sprint*dt;state.y+=dy*220*sprint*dt;if(dx)state.face=Math.sign(dx);if(state.floor===1){state.x=Math.max(28,Math.min(1230,state.x));state.y=Math.max(145,Math.min(675,state.y))}else{state.x=Math.max(145,Math.min(1135,state.x));state.y=Math.max(150,Math.min(650,state.y))}if(state.moving)state.foot+=dt*13;
    if(state.floor===1&&state.timer===null&&distance(state,{x:625,y:500})<48){state.timer=300;toast('Tích tắc! Taxi chạy sau 5 phút — nhanh lên!',3200);playTone(880,.3,'triangle');updateHUD()}
    if(state.timer!==null){state.timer=Math.max(0,state.timer-dt);if(state.timer===0)endGame(false)}
  }
  function rr(x,y,w,h,r,fill,stroke=null,lw=1){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.stroke()}}
  function text(txt,x,y,size,color='#e9e9db',font='600 13px DM Sans',align='left'){ctx.font=font;ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(txt,x,y)}
  function line(x1,y1,x2,y2,color,width=1){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
  function drawRoomFloor(){const grad=ctx.createLinearGradient(0,120,0,700);grad.addColorStop(0,'#e1d7bc');grad.addColorStop(1,'#c7b898');ctx.fillStyle=grad;ctx.fillRect(100,125,1080,555);ctx.save();ctx.globalAlpha=.22;for(let x=112;x<1180;x+=64){line(x,128,x,679,'#826f59',1)}for(let y=140;y<680;y+=54){line(102,y,1180,y,'#826f59',1)}ctx.restore();}
  function drawWindows(){for(const x of [173,401,750,971,1110]){rr(x,119,70,12,4,'#e9dfc5','#f8efd9',2);line(x+35,120,x+35,130,'#709da0',2);}}
  function drawBed(x,y,w=116,h=72){rr(x+4,y+7,w,h,12,'#8e6e5f22');rr(x,y,w,h,10,'#785d51','#6a4e47',2);rr(x+5,y+5,w-10,h-10,8,'#d7c8aa');rr(x+9,y+8,35,22,6,'#f3ead4');ctx.beginPath();ctx.moveTo(x+2,y+38);ctx.lineTo(x+w-2,y+38);ctx.strokeStyle='#a57567';ctx.lineWidth=5;ctx.stroke();}
  function drawDesk(x,y,w=100){rr(x+3,y+7,w,46,6,'#6c4a3c22');rr(x,y,w,42,5,'#8d6249','#684837',2);rr(x+12,y+7,27,19,3,'#e2c47e');rr(x+57,y+8,24,17,3,'#bad2c3');}
  function drawSofa(x,y,w=150){rr(x+5,y+10,w,59,15,'#596c63');rr(x,y,w,48,13,'#81958a','#637b71',2);rr(x+9,y+7,w/2-13,28,8,'#9dac9b');rr(x+w/2+4,y+7,w/2-13,28,8,'#748e82');}
  function drawStair(){rr(1020,542,115,122,10,'#8b795f','#f4e3bf',2);for(let i=0;i<6;i++){line(1028,554+i*17,1127,554+i*17,'#e8d8b8',3)}text(state.floor===1?'↑':'↓',1078,615,20,'#fff2cd','700 20px DM Sans','center');rr(1042,525,72,22,8,'#283c3b');text('CẦU THANG',1078,540,8,'#d6ead6','700 8px DM Sans','center');}
  function drawApartment(){drawRoomFloor();drawWindows();
    // room partitions and doorway thresholds
    line(535,133,535,265,'#806d54',8);line(535,330,535,542,'#806d54',8);line(535,600,535,676,'#806d54',8);
    line(730,133,730,250,'#806d54',8);line(730,320,730,680,'#806d54',8);
    line(535,400,730,400,'#806d54',7);
    drawBed(167,196);drawDesk(360,465);rr(171,476,126,60,8,'#dbcaab','#ac9977');text('PHÒNG NGỦ',234,510,9,'#817761','700 9px DM Sans','center');
    drawSofa(320,270,156);rr(338,353,112,50,5,'#c4a778','#a58b60',2);text('NHÀ MÌNH',314,162,10,'#786f5e','800 10px DM Sans');
    // neighbor rooms
    drawBed(785,207,102,64);drawDesk(914,454,90);rr(776,340,138,76,8,'#d7c7aa','#aa9878');text('PHÒNG 3A',844,380,9,'#817761','700 9px DM Sans','center');
    drawBed(1000,210,95,64);drawDesk(987,460,104);rr(1000,348,130,67,8,'#d7c7aa','#aa9878');text('PHÒNG 3B',1065,386,9,'#817761','700 9px DM Sans','center');
    drawStair();
    ITEMS.filter(it=>it.floor===state.floor&&!state.items.has(it.id)).forEach(drawItem);
    // window light on the main room
    ctx.save();ctx.globalAlpha=.13;ctx.fillStyle='#ffdc9a';ctx.beginPath();ctx.moveTo(160,131);ctx.lineTo(480,131);ctx.lineTo(575,520);ctx.lineTo(160,420);ctx.fill();ctx.restore();
    text('CĂN HỘ 3A',154,148,8,'#756b58','700 8px DM Sans');text('HÀNH LANG',630,160,8,'#786f5e','700 8px DM Sans','center');
  }
  function drawLobby(){drawRoomFloor();drawWindows();
    // foyer partitions, open central path
    line(405,132,405,272,'#806d54',8);line(405,340,405,680,'#806d54',8);line(405,132,730,132,'#806d54',8);line(730,132,730,230,'#806d54',8);line(730,300,730,680,'#806d54',8);
    // entry door at the left wall
    rr(93,420,18,84,5,'#835d49','#f1d8ae',3);rr(102,442,8,42,3,'#a46f50');ctx.beginPath();ctx.arc(103,464,2,0,Math.PI*2);ctx.fillStyle='#f6d69d';ctx.fill();
    text('LỐI RA',142,466,10,'#746a56','800 10px DM Sans');line(111,463,139,463,'#a88962',2);
    // living room
    drawSofa(818,206,190);drawSofa(850,292,146);rr(823,380,165,90,8,'#b99770','#896d4e',2);rr(841,390,129,68,6,'#c8ac83');
    // TV stand and screen
    rr(970,150,108,58,8,'#403f38','#302e2b',3);rr(978,157,92,42,5,'#82989a');ctx.fillStyle='#b8d5c1';ctx.beginPath();ctx.arc(1025,179,12,0,Math.PI*2);ctx.fill();rr(982,208,83,12,3,'#795a43');
    // potted plant
    text('✦',1117,303,35,'#5e8b6d');rr(1109,309,27,25,5,'#bd8063');
    // table + sofa rug
    rr(763,496,285,126,24,'#c19a7144');drawStair();drawClock();drawTaxi();
    text('PHÒNG KHÁCH',824,166,10,'#786f5e','800 10px DM Sans');
    text('SẢNH CHUNG',195,171,10,'#786f5e','800 10px DM Sans');
  }
  function drawClock(){const x=625,y=500;ctx.save();ctx.shadowColor='#17232a55';ctx.shadowBlur=15;ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.fillStyle='#efe3c9';ctx.fill();ctx.restore();ctx.beginPath();ctx.arc(x,y,21,0,Math.PI*2);ctx.strokeStyle='#8c6e4a';ctx.lineWidth=3;ctx.stroke();for(let i=0;i<12;i++){let a=i*Math.PI/6;line(x+Math.cos(a)*15,y+Math.sin(a)*15,x+Math.cos(a)*18,y+Math.sin(a)*18,'#927957',1.5)}line(x,y,x-5,y-11,'#664d39',2);line(x,y,x+10,y+3,'#664d39',2);ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fillStyle='#664d39';ctx.fill();text('TÍCH TẮC',x,y+43,8,'#8a6f53','800 8px DM Sans','center');}
  function drawTaxi(){// little taxi in outdoor lane
    ctx.save();ctx.translate(9,407);rr(0,9,121,54,13,'#ebc96f','#8a6c45',2);rr(25,0,64,28,10,'#e8c86d','#8a6c45',2);rr(31,4,22,18,4,'#8aa5a0');rr(59,4,24,18,4,'#8aa5a0');rr(53,-8,22,10,3,'#fff0af');rr(9,51,19,17,7,'#262c2e');rr(91,51,19,17,7,'#262c2e');rr(105,23,9,9,3,'#fff1c5');text('TAXI',59,40,9,'#665431','900 9px DM Sans','center');ctx.restore();
    text('ĐÓN XE  ·  CỬA CHÍNH',74,393,9,'#efe3c9','800 9px DM Sans','center');
  }
  function drawRoof(){ctx.fillStyle='#d5c8a9';ctx.fillRect(100,125,1080,555);ctx.save();for(let x=110;x<1180;x+=80)line(x,130,x,675,'#b6a788',1);for(let y=140;y<680;y+=64)line(105,y,1175,y,'#b6a788',1);ctx.restore();
    rr(160,170,960,450,28,'#b8c5a5','#f3e5c4',4);rr(210,205,345,300,18,'#d7c9a9','#b7a683',2);text('SÂN THƯỢNG',242,245,13,'#6e735c','800 13px DM Sans');
    // garden pots and laundry
    for(const [x,y] of [[255,303],[505,312],[280,458],[526,440],[870,224],[1020,480]]){ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.fillStyle='#6d9a77';ctx.fill();rr(x-17,y+14,34,25,5,'#bd8063');text('✦',x,y+8,20,'#bed889','700 20px DM Sans','center')}
    line(695,250,1040,250,'#8c8770',3);line(695,420,1040,420,'#8c8770',3);for(let i=0;i<6;i++){line(725+i*55,250,725+i*55,420,'#8c8770',1)}rr(795,287,125,80,10,'#f1e4ce','#c5a887',2);text('PHƠI NẮNG',858,331,10,'#7f7461','700 10px DM Sans','center');drawStair();
    text('GÓC NHỎ TRÊN MÁI NHÀ',640,642,10,'#6d735f','800 10px DM Sans','center');
  }
  function drawItem(it){ctx.save();ctx.translate(it.x,it.y);const bob=Math.sin(performance.now()/260+it.x)*2.5;ctx.translate(0,bob);ctx.shadowColor=it.color+'99';ctx.shadowBlur=15;ctx.beginPath();ctx.arc(0,0,24,0,Math.PI*2);ctx.fillStyle=it.color+'35';ctx.fill();ctx.shadowBlur=0;rr(-18,-18,36,36,11,'#fff5df','#ffffff',2);text(it.icon,0,7,19,it.color,'700 19px DM Sans','center');ctx.beginPath();ctx.arc(15,-15,5,0,Math.PI*2);ctx.fillStyle='#9ee5ca';ctx.fill();ctx.restore();}
  function drawPlayer(){ctx.save();ctx.translate(state.x,state.y);if(state.face<0)ctx.scale(-1,1);const bob=state.moving?Math.sin(state.foot)*2:Math.sin(performance.now()/460)*.7;
    // ground shadow
    ctx.beginPath();ctx.ellipse(0,15,16,7,0,0,Math.PI*2);ctx.fillStyle='#27302c55';ctx.fill();
    // backpack and body
    rr(-14,-10+bob,12,23,6,'#b77c58');rr(-11,-15+bob,23,28,9,'#5d8990','#e8d6b7',1.5);
    // legs
    rr(-8,9+bob,7,13,3,'#403e44');rr(2,9+bob,7,13,3,'#403e44');
    // head and hair
    ctx.beginPath();ctx.arc(0,-20+bob,11,0,Math.PI*2);ctx.fillStyle='#e7b996';ctx.fill();ctx.beginPath();ctx.arc(-1,-23+bob,11,Math.PI,Math.PI*2);ctx.lineTo(10,-18+bob);ctx.quadraticCurveTo(3,-21+bob,-10,-14+bob);ctx.closePath();ctx.fillStyle='#4b3b38';ctx.fill();
    ctx.beginPath();ctx.arc(4,-19+bob,1.3,0,Math.PI*2);ctx.fillStyle='#263337';ctx.fill();
    ctx.restore();
    if(state.moving){ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(state.x,state.y-22,27+Math.sin(state.foot)*2,0,Math.PI*2);ctx.strokeStyle='#d8f6df';ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1}
  }
  function drawPrompt(){const a=nearAction();if(!a||!state.started||paused||state.done)return;let label='E  TƯƠNG TÁC';if(a.type==='item')label='E  NHẶT '+a.data.name.toLocaleUpperCase('vi');if(a.type==='stair')label='E  '+a.data.label.toLocaleUpperCase('vi');if(a.type==='clock')label='ĐỒNG HỒ · CHẠM ĐỂ BẮT ĐẦU ĐẾM';if(a.type==='taxi')label=state.loaded?'E  LÊN TAXI':'E  XẾP ĐỒ LÊN TAXI';ctx.font='700 10px DM Sans';const w=ctx.measureText(label).width+26;rr(state.x-w/2,state.y-72,w,27,13,'#17232be8','#d2f3df72',1);text(label,state.x,state.y-54,10,'#f5f2e7','700 10px DM Sans','center');}
  function drawFloor(){ctx.clearRect(0,0,W,H);const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#9bbab4');sky.addColorStop(.52,'#d4cbb2');sky.addColorStop(1,'#465b59');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    // outside area & warm daylight
    ctx.fillStyle='#718d7a';ctx.fillRect(0,112,1280,588);ctx.fillStyle='#526e67';ctx.fillRect(0,690,1280,110);
    for(let i=0;i<8;i++){const x=30+i*165;ctx.beginPath();ctx.arc(x,153+(i%2)*30,33+(i%3)*8,0,Math.PI*2);ctx.fillStyle=i%2?'#75967a':'#83a184';ctx.fill();ctx.fillRect(x-13,167,26,64);}
    // house foundation, shadow, exterior wall
    rr(86,107,1110,590,17,'#17283355');rr(88,100,1104,590,16,'#e8ddc4','#f4ead1',7);rr(100,112,1080,568,7,'#b7a889');
    if(state.floor===1)drawLobby();else if(state.floor===4)drawRoof();else drawApartment();
    // wallpaper edge / room framing
    ctx.strokeStyle='#604f3e';ctx.lineWidth=7;ctx.strokeRect(100,125,1080,555);
    // floor number plate
    rr(106,91,157,24,11,'#20343acc','#d8e6cf55',1);text(floorNames[state.floor].replace(' · ','  /  '),185,107,9,'#eff0dc','800 9px DM Sans','center');
    drawPlayer();drawPrompt();
    // subtle edge vignette
    const v=ctx.createRadialGradient(640,390,290,640,390,800);v.addColorStop(0,'#10162400');v.addColorStop(1,'#10162466');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  }
  function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;if(state.started&&!paused&&!state.done)move(dt);drawFloor();if(state.timer!==null){const sec=Math.ceil(state.timer);ui.timer.textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;ui.timerCard.classList.toggle('urgent',sec<60);if(sec<60&&Math.floor(now/500)!==Math.floor((now-dt*1000)/500))playTone(430,.04)}if(toastTime&&now>toastTime){ui.toast.classList.remove('show');toastTime=0}requestAnimationFrame(frame)}
  const touchVec={x:0,y:0};
  document.addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(k))e.preventDefault();if(k==='e'||k==='Enter'){if(!e.repeat)interact()}if(k==='Escape'||k==='p'){if(state.started&&!state.done){paused=!paused;toast(paused?'Đã tạm dừng. Nhấn P để tiếp tục.':'Tiếp tục chuyến đi.',1700)}}keys.add(k)});
  document.addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));window.addEventListener('blur',()=>keys.clear());
  $('#start-btn').addEventListener('click',()=>{playTone(520,.1);startGame()});$('#retry-btn').addEventListener('click',startGame);
  $('#map-toggle').addEventListener('click',()=>ui.map.classList.toggle('hidden'));
  $('#sound-toggle').addEventListener('click',e=>{muted=!muted;e.currentTarget.textContent=muted?'♫':'♪';toast(muted?'Đã tắt âm thanh.':'Âm thanh đã bật.',1300);if(!muted)playTone(660,.1)});
  $('#pause-btn').addEventListener('click',()=>{if(state.started&&!state.done){paused=!paused;toast(paused?'Đã tạm dừng.':'Tiếp tục chuyến đi.',1400)}});
  document.querySelectorAll('.bubble').forEach(b=>b.addEventListener('click',()=>{const f=Number(b.dataset.floor);if(f===state.floor)toast('Bạn đang ở tầng này rồi.');else toast('Hãy tìm cầu thang để đi tới tầng '+f+'.')}));
  $('#touch-use').addEventListener('pointerdown',e=>{e.preventDefault();interact()});
  const joy=$('#joystick'),knob=joy.querySelector('.joy-knob');let joyOn=false;
  function setJoy(e){const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let x=(e.clientX-cx)/(r.width*.34),y=(e.clientY-cy)/(r.height*.34);const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}touchVec.x=x;touchVec.y=y;knob.style.transform=`translate(${x*28}px,${y*28}px)`}
  joy.addEventListener('pointerdown',e=>{joyOn=true;joy.setPointerCapture(e.pointerId);setJoy(e)});joy.addEventListener('pointermove',e=>{if(joyOn)setJoy(e)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>joy.addEventListener(ev,()=>{joyOn=false;touchVec.x=touchVec.y=0;knob.style.transform=''}));
  document.addEventListener('contextmenu',e=>e.preventDefault());
  updateHUD();requestAnimationFrame(frame);
})();
