(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const dateFormat = new Intl.DateTimeFormat('zh-CN',{
    timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'
  });
  const ledgerDate = new Intl.DateTimeFormat('zh-CN',{
    timeZone:'Asia/Shanghai',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'
  });
  const pointsOffer = {price:95, credits:100};
  const rechargeAmounts = new Set([95,100]);
  let database;
  let charging = false;
  let checkingIn = false;

  function pointsDatabase() {
    database ??= new Promise((resolve,reject)=>{
      const request = indexedDB.open('silver-memories-points',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('recharges',{keyPath:'id'});
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(new Error('积分记录暂时被另一个窗口占用'));
    }).catch(error=>{database=null;throw error;});
    return database;
  }

  async function loadPoints() {
    const db=await pointsDatabase();
    const entries=await new Promise((resolve,reject)=>{
      const request=db.transaction('recharges').objectStore('recharges').getAll();
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
    });
    return entries.filter(entry=>rechargeAmounts.has(entry.amount)||(entry.kind==='checkin'&&entry.amount===10)).sort((a,b)=>b.date-a.date);
  }

  async function addPoints(entry) {
    const db=await pointsDatabase();
    return new Promise((resolve,reject)=>{
      const transaction=db.transaction('recharges','readwrite');
      const store=transaction.objectStore('recharges');
      const request=store.get(entry.id);
      let added=false;
      request.onsuccess=()=>{
        if(request.result)return;
        store.add(entry);
        added=true;
      };
      transaction.oncomplete=()=>resolve(added);
      transaction.onabort=()=>reject(transaction.error||new Error('充值记录未保存'));
    });
  }

  function renderCheckin(entries) {
    const today=ymd(new Date());
    const midnight=Date.parse(today+'T00:00:00Z');
    const dayLength=86400000;
    const offset=(new Date(midnight).getUTCDay()+6)%7;
    const keys=new Set(entries.filter(entry=>entry.kind==='checkin').map(entry=>entry.id));
    const checked=keys.has('checkin:'+today);
    let week=0;
    const days=[...'一二三四五六日'].map((name,index)=>{
      const date=new Date(midnight+(index-offset)*dayLength).toISOString().slice(0,10);
      const done=keys.has('checkin:'+date);
      if(done)week++;
      return '<div class="ck-day'+(done?' done':'')+(index===offset?' today':'')+'">周'+name+'<i>'+(done?'✓':index===offset?'今':'·')+'</i></div>';
    });
    byId('ckDays').innerHTML=days.join('');
    byId('ckStreak').textContent=week?'本周已签到 '+week+' 天':'每日可领 10 积分';
    const button=byId('ckBtn');
    button.disabled=checked;
    button.textContent=checked?'今日已签到 · 明天再来':'签到 · 领 10 积分';
  }

  async function checkIn() {
    if(checkingIn)return;
    checkingIn=true;
    const today=ymd(new Date());
    const button=byId('ckBtn');
    button.disabled=true;
    try{
      const added=await addPoints({id:'checkin:'+today,kind:'checkin',amount:10,date:Date.now()});
      await refreshPoints();
      toast(added?'签到成功，积分 +10':'今天已经签到');
    }catch{
      button.disabled=false;
      toast('积分记录暂时无法读取，请稍后再试。');
    }finally{checkingIn=false;}
  }

  function renderPoints(entries) {
    const balance=entries.reduce((total,entry)=>total+entry.amount,0);
    byId('profilePoints').textContent=balance;
    byId('pointsBalance').textContent=balance;
    renderCheckin(entries);
    const history=byId('pointsHistory');
    const recharges=entries.filter(entry=>entry.kind!=='checkin');
    if(!recharges.length){history.textContent='还没有充值记录。';return;}
    const list=document.createElement('ul');
    list.className='points-history';
    for(const entry of recharges){
      const row=document.createElement('li');
      const time=document.createElement('span');
      const amount=document.createElement('strong');
      time.textContent=ledgerDate.format(new Date(entry.date))+' · '+(entry.paid??entry.amount)+' 元';
      amount.textContent='+'+entry.amount+' 积分';
      row.append(time,amount);
      list.append(row);
    }
    history.replaceChildren(list);
  }

  function refreshPoints() {
    return loadPoints().then(renderPoints);
  }

  function openPoints() {
    byId('pointsStatus').textContent='';
    openSub('sub-points');
    refreshPoints().catch(()=>{byId('pointsStatus').textContent='暂时无法读取积分，请稍后再试。';});
  }

  byId('pointsForm').addEventListener('submit',async event=>{
    event.preventDefault();
    if(charging)return;
    charging=true;
    const button=event.currentTarget.querySelector('button[type=submit]');
    button.disabled=true;
    const status=byId('pointsStatus');
    status.textContent='正在保存积分记录…';
    try{
      await addPoints({id:crypto.randomUUID(),amount:pointsOffer.credits,paid:pointsOffer.price,date:Date.now()});
      status.textContent='已模拟支付 '+pointsOffer.price+' 元，获得 '+pointsOffer.credits+' 积分。';
      await refreshPoints().catch(()=>{status.textContent+='余额可返回后再查看。';});
    }catch{
      status.textContent='积分记录没有保存成功，请重试。';
    }finally{
      charging=false;
      button.disabled=false;
    }
  });

  renderCheckin([]);
  refreshPoints().catch(()=>{});

  const camera={
    context:null, phase:'idle', connection:0, stream:null, take:null,
    pending:null, saved:null, clock:null
  };
  const video=byId('captureVideo');
  const deviceSelect=byId('captureSelect');
  const clubSelect=byId('captureClub');

  function setCameraPhase(phase,message='') {
    camera.phase=phase;
    const connecting=phase==='connecting';
    const ready=phase==='ready';
    const recording=phase==='recording';
    const saving=phase==='finishing'||phase==='saving';
    const saved=phase==='saved';
    const idle=phase==='idle';
    byId('captureDestination').hidden=saved;
    clubSelect.disabled=Boolean(camera.context?.title)||(!idle&&!ready);
    byId('captureInstructions').hidden=phase!=='idle'&&!connecting;
    byId('captureSoundBox').hidden=phase!=='idle'&&!connecting;
    byId('captureSound').disabled=connecting;
    byId('capturePreview').hidden=!camera.stream;
    byId('captureDevice').hidden=!(camera.stream&&deviceSelect.options.length>1);
    deviceSelect.disabled=!ready;
    byId('captureConnect').hidden=phase!=='idle'&&!connecting;
    byId('captureConnect').disabled=connecting;
    byId('captureStart').hidden=!ready;
    byId('captureStop').hidden=!recording&&!saving;
    byId('captureStop').disabled=saving;
    byId('captureStop').textContent=saving?'正在保存…':'结束并保存';
    byId('captureTimer').hidden=!recording;
    byId('captureRetry').hidden=phase!=='unsaved';
    byId('captureDownload').hidden=phase!=='unsaved';
    byId('captureReview').hidden=!saved;
    byId('captureClubWorks').hidden=!saved;
    byId('captureManual').hidden=!ready&&!idle;
    byId('captureStatus').textContent=message;
  }

  function stopClock() {
    window.clearInterval(camera.clock);
    camera.clock=null;
  }

  function releaseCamera() {
    const stream=camera.stream;
    camera.stream=null;
    video.srcObject=null;
    stream?.getTracks().forEach(track=>track.stop());
  }

  function resetCamera() {
    camera.connection++;
    stopClock();
    releaseCamera();
    camera.pending=null;
    camera.saved=null;
    camera.context=null;
    deviceSelect.replaceChildren();
    byId('captureSound').checked=false;
    setCameraPhase('idle');
  }

  function openCapture(context=null) {
    resetCamera();
    camera.context=context;
    const groups=window.classicExtras.captureGroups;
    clubSelect.replaceChildren(...groups.map(group=>new Option(group.name,group.name)));
    const selected=context?.group?.name||window.curClub;
    if(groups.some(group=>group.name===selected))clubSelect.value=selected;
    const label=byId('captureContext');
    label.hidden=!context?.title;
    label.textContent=context?.title||'';
    setCameraPhase('idle');
    openSub('sub-capture');
  }

  function recordingContext() {
    const groups=window.classicExtras.captureGroups;
    const group=groups.find(item=>item.name===clubSelect.value)||groups[0];
    return camera.context?.group?.name===group.name?camera.context:{group};
  }

  function mediaError(error) {
    if(error?.name==='NotAllowedError'||error?.name==='SecurityError'){
      return '浏览器没有获得相机权限。可以允许访问后重试，也可以导入已拍好的视频。';
    }
    if(error?.name==='NotFoundError'||error?.name==='OverconstrainedError'){
      return '没有找到可用的相机。请检查 USB 连接和相机模式，或导入已拍好的视频。';
    }
    if(error?.name==='NotReadableError'||error?.name==='AbortError'){
      return '相机暂时无法打开。关闭其他正在使用相机的应用后再试。';
    }
    return '暂时无法连接相机。可以重试或导入已拍好的视频。';
  }

  async function connectCamera(deviceId) {
    if(camera.phase!=='idle'&&camera.phase!=='ready')return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder!=='function'){
      setCameraPhase('idle','当前浏览器无法连接相机录像，可以导入拍好的视频。');
      return;
    }
    const operation=++camera.connection;
    const audio=byId('captureSound').checked;
    releaseCamera();
    setCameraPhase('connecting','请在浏览器提示中允许使用相机。');
    try{
      const stream=await navigator.mediaDevices.getUserMedia({
        video:deviceId?{deviceId:{exact:deviceId}}:true,
        audio
      });
      if(operation!==camera.connection){stream.getTracks().forEach(track=>track.stop());return;}
      const track=stream.getVideoTracks()[0];
      if(!track){stream.getTracks().forEach(item=>item.stop());throw new DOMException('没有视频轨道','NotFoundError');}
      camera.stream=stream;
      video.srcObject=stream;
      video.play().catch(()=>{});
      track.addEventListener('ended',()=>{
        if(camera.stream!==stream)return;
        if(camera.phase==='recording')endCapture('相机已断开。');
        else if(camera.phase==='ready'){
          releaseCamera();
          setCameraPhase('idle','相机已断开，可以重新连接。');
        }
      },{once:true});
      const devices=await navigator.mediaDevices.enumerateDevices().catch(()=>[]);
      if(operation!==camera.connection)return;
      const connectedId=track.getSettings().deviceId;
      const options=devices.filter(item=>item.kind==='videoinput'&&item.deviceId);
      deviceSelect.replaceChildren(...options.map((device,index)=>new Option(device.label||'相机 '+(index+1),device.deviceId)));
      if(options.some(device=>device.deviceId===connectedId))deviceSelect.value=connectedId;
      if(track.readyState!=='live'){
        releaseCamera();
        setCameraPhase('idle','相机已断开，可以重新连接。');
        return;
      }
      setCameraPhase('ready',track.label?'已连接：'+track.label+'。请确认画面，再开始记录。':'相机已连接。请确认画面，再开始记录。');
    }catch(error){
      if(operation!==camera.connection)return;
      releaseCamera();
      setCameraPhase('idle',mediaError(error));
    }
  }

  function tick(started) {
    const seconds=Math.max(0,Math.floor((Date.now()-started)/1000));
    const hh=String(Math.floor(seconds/3600)).padStart(2,'0');
    const mm=String(Math.floor(seconds/60)%60).padStart(2,'0');
    const ss=String(seconds%60).padStart(2,'0');
    byId('captureTimer').textContent='录制中 '+hh+':'+mm+':'+ss;
  }

  function startCapture() {
    if(camera.phase!=='ready'||!camera.stream?.getVideoTracks().some(track=>track.readyState==='live'))return;
    let recorder;
    try{recorder=new MediaRecorder(camera.stream);}
    catch{setCameraPhase('ready','此相机暂时无法开始录像，可以换一台相机或导入视频。');return;}
    const take={recorder,chunks:[],id:crypto.randomUUID(),started:new Date(),context:recordingContext(),note:''};
    camera.take=take;
    recorder.addEventListener('dataavailable',event=>{if(event.data.size)take.chunks.push(event.data);});
    recorder.addEventListener('error',()=>{
      if(camera.take!==take)return;
      take.note='录像中断。';
      setCameraPhase('finishing','录像中断，正在保存已录下的画面…');
    },{once:true});
    recorder.addEventListener('stop',()=>finishCapture(take),{once:true});
    try{recorder.start(2000);}
    catch{
      camera.take=null;
      setCameraPhase('ready','相机录像未能开始。可以重试或导入视频。');
      return;
    }
    setCameraPhase('recording','正在记录现场。');
    tick(take.started.getTime());
    camera.clock=window.setInterval(()=>tick(take.started.getTime()),1000);
  }

  function endCapture(note='') {
    if(camera.phase!=='recording'||!camera.take)return;
    camera.take.note=note;
    stopClock();
    setCameraPhase('finishing',note+'正在整理录像…');
    if(camera.take.recorder.state!=='inactive')camera.take.recorder.stop();
  }

  function ymd(instant) {
    const parts=Object.fromEntries(dateFormat.formatToParts(instant).map(part=>[part.type,part.value]));
    return parts.year+'-'+parts.month+'-'+parts.day;
  }

  function finishCapture(take) {
    if(camera.take!==take)return;
    camera.take=null;
    stopClock();
    releaseCamera();
    if(!take.chunks.length){
      setCameraPhase('idle',take.note+'没有录到可保存的画面，请重新连接后再试。');
      return;
    }
    const type=take.recorder.mimeType||take.chunks[0].type||'video/webm';
    const extension=type.includes('mp4')?'mp4':type.includes('matroska')?'mkv':'webm';
    const date=ymd(take.started);
    const file=new File(take.chunks,'现场录像-'+date+'-'+take.id.slice(0,6)+'.'+extension,{type});
    camera.pending={id:take.id,file,date,context:take.context,started:take.started.toISOString(),note:take.note};
    savePending();
  }

  async function savePending() {
    if(!camera.pending||camera.phase==='saving')return;
    const take=camera.pending;
    setCameraPhase('saving',take.note+'正在保存录像…');
    try{
      const id=await window.memory.saveCapture(take);
      const group=take.context.group.name;
      camera.saved={id,group};
      camera.pending=null;
      setCameraPhase('saved',take.note+'录像已保存到「'+group+'」的活动记录。');
    }catch(error){
      setCameraPhase('unsaved',error?.name==='QuotaExceededError'?
        '本机空间不足。可以先下载录像，再清理空间后重试。':
        '录像暂时没能保存。请先下载，或点「重试保存」。');
    }
  }

  function downloadPending() {
    const file=camera.pending?.file;
    if(!file)return;
    const url=URL.createObjectURL(file);
    const link=document.createElement('a');
    link.href=url;
    link.download=file.name;
    link.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),30000);
  }

  byId('captureConnect').addEventListener('click',()=>connectCamera());
  deviceSelect.addEventListener('change',()=>connectCamera(deviceSelect.value));
  byId('captureStart').addEventListener('click',startCapture);
  byId('captureStop').addEventListener('click',()=>endCapture());
  byId('captureRetry').addEventListener('click',savePending);
  byId('captureDownload').addEventListener('click',downloadPending);
  byId('captureReview').addEventListener('click',()=>{if(camera.saved)window.memory.read(camera.saved.id);});
  byId('captureClubWorks').addEventListener('click',()=>{
    if(!camera.saved)return;
    const {id,group}=camera.saved;
    closeSub(byId('sub-capture'));
    if(byId('sub-next-activity').classList.contains('open'))closeSub(byId('sub-next-activity'));
    window.classicExtras.openClubRecords(group,id);
  });
  byId('captureManual').addEventListener('click',()=>{
    releaseCamera();
    setCameraPhase('idle');
    window.memory.recordEvent(recordingContext());
  });

  function canClose(id) {
    if(id!=='sub-capture')return true;
    if(camera.phase==='recording'||camera.phase==='finishing'||camera.phase==='saving'){
      byId('captureStatus').textContent=camera.phase==='recording'?'请先点「结束并保存」。':'请等录像保存完成。';
      return false;
    }
    if(camera.pending&&!window.confirm('录像还没保存。确定返回吗？'))return false;
    resetCamera();
    return true;
  }

  window.addEventListener('beforeunload',event=>{
    if(camera.take||camera.pending)event.preventDefault();
  });
  window.addEventListener('pagehide',()=>{
    const take=camera.take;
    camera.take=null;
    if(take?.recorder.state==='recording')take.recorder.stop();
    resetCamera();
  });

  window.facilities={openPoints,openCapture,canClose,checkIn};
})();
