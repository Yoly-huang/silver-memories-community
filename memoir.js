(() => {
  'use strict';

  const panel = document.getElementById('sub-memoir');
  const main = document.getElementById('memoBody');
  const title = document.getElementById('memoTitle');
  const clubs = ['朝阳京剧社', '社区合唱团', '墨香书法班'];
  const activities = {
    rehearsal: {
      id: 'rehearsal', name: '《迎新春票友联谊会》彩排', date: '2026-11-15', page: 'sub-activity',
      story: '先把这一句唱齐', place: '社区文化中心二楼', count: 6,
      own: '那天周日下午两点，我站在活动室镜子前，先唱了一句开场。唱过那么多年，上台前还是会紧张，听到胡琴进来，心才踏实下来。',
      parts: [
        ['王建国', '老生 · 开场口述', '试到「我正在城楼观山景」那一句，屋里的说话声一下就停了。我没回头，就知道大家都在听。'],
        ['李秀兰', '青衣 · 水袖整理', '我在镜子旁替他理水袖，布边别进袖口，才不容易勾住。他看着稳当，我手心倒先出了汗。'],
        ['张顺发', '主胡 · 排练口述', '他唱头一个字，我的弓子就跟上去了。以前在老文化馆也是这样，一开口，旁边的人就知道该怎么接。'],
        ['周慧芳', '老旦 · 现场口述', '中间歇了一会儿，我们也没散。有人去倒茶，有人把刚才没唱齐的地方轻轻过了一遍。'],
        ['赵国强', '花脸 · 后场口述', '定了开场和过门，我把下一遍要留神的两处写在纸上，回家还能照着练。'],
        ['陈美玲', '票友 · 排练口述', '轮到我开口时，李老师站在旁边给我对眼神。大家等了半拍，没人催，我也就敢唱了。']
      ]
    },
    performance: {
      id: 'performance', name: '重阳节社区义演', date: '2026-10-28', page: 'sub-groupstory',
      story: '那一天，我们都在台上', place: '中心广场', count: 9,
      own: '站在广场的戏台上，风把红绸吹得响。唱到熟悉的地方，我一抬眼，看见一群老朋友还坐在靠前的位置。',
      parts: [
        ['赵国强','花脸 · 后台口述','我画完脸，从后台往外看了一眼，人多得吓我一跳。手是真抖。'],
        ['周慧芳','老旦 · 演出回忆','我唱老旦，嗓子那天生争气。唱到最后一句，我自己都听见了底气。'],
        ['王建国','老生 · 演出回忆','我们在台上唱了四十年，唱的不是戏，是一帮人还在一起。'],
        ['李秀兰','青衣 · 演出回忆','刮风的时候水袖不听使唤，我就把动作放慢一点。台下有老朋友，等得住。'],
        ['张顺发','主胡 · 演出回忆','广场比排练房开阔，第一段声音出来了，我才知道胡琴在台下也能听清。']
      ]
    }
  };
  const topics = {
    '婚姻故事': '你们第一次见面是什么时候？记得那天的一件小事吗？',
    '军旅岁月': '刚到部队的第一天，你最先记住了谁或者哪件事？',
    '奋斗年华': '第一份工作在哪里？你还记得同事教你的第一件事吗？',
    '家族记忆': '小时候谁最常坐在饭桌边讲故事？挑一段你记得的写下来。',
    '下乡与远方': '第一次离开家去哪里？到达那天，你听见或看见了什么？',
    '自由讲述': '从一个人、一件东西，或者某一天说起。'
  };
  const seed = [
    {id:'fiddle', title:'手抖的胡琴，稳住的戏', source:'聊聊', updated:'2026-11-19T10:02:00+08:00', cover:'media/rehearsal.webp', others:true, text:'八六年头一回票友聚会是在老文化馆。轮我上台，张顺发在旁边给我拉胡琴。他说手有点抖，我心想我也一样。\n\n这么多年过去，再站到排练房里唱那句老词，只要听见弓子跟上来，我就知道这出戏能接着唱。'},
    {id:'coat', title:'那件蓝色棉服', source:'个人回忆', updated:'2026-11-10T20:14:00+08:00', text:'下乡的第三个冬天，邮递员把一个布包塞给我。蓝棉服叠得方正，领子里夹着一张纸，写着「冷了就多穿一件」。\n\n我在灯底下试了试，袖子有些长。翻到里襟才看到，母亲把针线也用布头裹着塞进了口袋。'},
    {id:'forty', title:'把一出戏，唱了四十年', source:'朝阳京剧社', updated:'2026-10-31T14:15:00+08:00', cover:'media/performance.webp', others:true, text:'第一次唱戏是在老文化馆。那时椅子也不多，晚到的人就挨着门站。胡琴手叫我先听四句，等他抬眼再开口。\n\n四十年里，我们换过排练的地方，也有人离开过一阵子。可一说到那出戏，记得怎么起头的还是这几个人。现在不少人走路慢了，就把排练时间往前挪一点。先泡杯茶，再从第一句唱起。'},
    {id:'first-shift', title:'进厂的第一天', source:'个人回忆', updated:'2026-10-22T20:14:00+08:00', cover:'image/yRMbeZu703iC7Js40Qgwe6.png', draft:true, text:'刚进厂那天我就走错了门。师傅听完笑了，带我去领工牌。他说先学会听机器，过两天再上手。'}
  ].map(work => ({kind:'personal', files:[], ...work, sample:true}));
  const services = {
    community:{title:'社群活动记录', summary:'把同一场活动的照片、视频和伙伴讲述放在一张记忆卡里。', detail:'适合排练、聚会和义演。可以从一张照片或一段视频开始，再补活动时间、地点和参与者。内容先保存到自己的作品。', sample:'rehearsal'},
    video:{title:'个人定制视频', summary:'挑几段影像，配上讲述，留下一段可以播放的故事。', detail:'适合想把一段经历讲给家人听的人。准备照片、手机视频或一段口述，先确定想讲的人和事，再安排画面顺序。', sample:'performance'},
    book:{title:'记忆相册与回忆书', summary:'把老照片、题注和回忆整理成可以慢慢翻看的作品。', detail:'先选几张照片和几段文字，再按时间或主题编排。可参考生活相册和示例作品，也可以先浏览志愿者整理服务。', sample:'coat'}
  };

  const views = [];
  const panelUrls = new Set();
  const homeUrls = new Set();
  const current = () => views.at(-1);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const niceDate = value => value ? new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeZone:'Asia/Shanghai'}).format(new Date(value)) : '';
  const fileSize = size => size < 1024*1024 ? Math.max(1,Math.round(size/1024))+' KB' : (size/(1024*1024)).toFixed(1)+' MB';
  let openingDb;
  let saved = [];
  let busy = false;
  let recording;
  let opener;
  let hiddenBehind = [];
  let memberActivity = 'rehearsal';
  let loadedClubs = [clubs[0]];
  let visitedClub = clubs[0];

  try {
    const stored = JSON.parse(localStorage.getItem('silver-memories-clubs') || 'null');
    if (Array.isArray(stored)) loadedClubs = stored.filter(club => clubs.includes(club));
    const visited = localStorage.getItem('silver-memories-last-club');
    if (clubs.includes(visited)) visitedClub = visited;
  } catch {}

  function db() {
    openingDb ??= new Promise((resolve,reject) => {
      const request = indexedDB.open('silver-memories',1);
      request.onupgradeneeded = () => request.result.createObjectStore('works',{keyPath:'id'});
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('请关闭其他打开的网站标签页后再试。'));
    }).catch(error => { openingDb = null; throw error; });
    return openingDb;
  }

  async function loadWorks() {
    const database = await db();
    saved = await new Promise((resolve,reject) => {
      const request = database.transaction('works').objectStore('works').getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function saveWork(work) {
    const database = await db();
    await new Promise((resolve,reject) => {
      const transaction = database.transaction('works','readwrite');
      transaction.oncomplete = resolve;
      transaction.onabort = () => reject(transaction.error || new Error('保存中断'));
      transaction.objectStore('works').put(work);
    });
    saved = saved.filter(item => item.id !== work.id).concat(work);
  }

  function allWorks() {
    const savedIds = new Set(saved.map(work => work.id));
    return saved.concat(seed.filter(work => !savedIds.has(work.id))).sort((a,b) => Date.parse(b.updated)-Date.parse(a.updated));
  }

  function urlFor(file, urls = panelUrls) {
    const url = URL.createObjectURL(file.blob);
    urls.add(url);
    return url;
  }

  function clearUrls(urls) {
    for (const url of urls) URL.revokeObjectURL(url);
    urls.clear();
  }

  function workCover(work, urls) {
    const image = work.files.find(file => file.kind==='image');
    if (image || work.cover) return '<img class="memo-cover" alt="" loading="lazy" src="'+esc(image ? urlFor(image,urls) : work.cover)+'">';
    return '<span class="memo-cover" aria-hidden="true">'+(work.files.some(file => file.kind==='video') ? '视频' : work.kind==='activity' ? '活动' : '回忆')+'</span>';
  }

  function workList(works, urls = panelUrls) {
    return '<div class="memo-work-list">'+works.map(work =>
      '<button type="button" class="memo-list-item" data-do="read" data-id="'+esc(work.id)+'">'+workCover(work,urls)+'<span><strong>'+esc(work.title)+'</strong><small>'+esc(niceDate(work.updated))+' · '+esc(work.source)+'</small><small>仅自己可见'+(work.draft?' · 草稿':work.sample?' · 示例':'')+'</small></span></button>'
    ).join('')+'</div>';
  }

  function fileCards(files, edit = false) {
    return '<div class="memo-files">'+files.map((file,index) => {
      const source = urlFor(file);
      const medium = file.kind==='image' ? '<img src="'+source+'" alt="'+esc(file.name)+'" loading="lazy">' :
        '<'+file.kind+' src="'+source+'" controls playsinline preload="metadata" aria-label="'+esc(file.name)+'"></'+file.kind+'>';
      return '<figure class="memo-file">'+medium+'<figcaption><span>'+esc(file.name)+'<br><small>'+fileSize(file.blob.size)+'</small></span>'+
        (edit?'<button type="button" class="btn ghost" data-do="remove-file" data-index="'+index+'" aria-label="移除 '+esc(file.name)+'">移除</button>':'<a class="btn ghost" href="'+source+'" download="'+esc(file.name)+'">下载</a>')+
        '</figcaption><p class="memo-error" hidden>当前浏览器无法预览这个格式，原文件可以保存和下载。</p></figure>';
    }).join('')+'</div>';
  }

  function display(name, html, focus = true) {
    const scroll = panel.scrollTop;
    if (!panel.classList.contains('open')) {
      opener=document.activeElement;
      hiddenBehind=[...panel.parentElement.children].filter(element=>element!==panel && !element.inert && element.matches('.screen,.subpage,.tabbar,.chat-input,.sheet,.sheet-mask,.lightbox'));
      hiddenBehind.forEach(element=>{element.inert=true;});
    }
    main.querySelectorAll('video,audio').forEach(el => el.pause());
    clearUrls(panelUrls);
    title.textContent = name;
    main.innerHTML = typeof html === 'function' ? html() : html;
    panel.classList.add('open');
    if (focus) {
      panel.scrollTop = 0;
      title.focus({preventScroll:true});
    } else {
      panel.scrollTop = scroll;
    }
  }

  function hidePanel(restoreFocus=false) {
    main.querySelectorAll('video,audio').forEach(media=>media.pause());
    clearUrls(panelUrls);
    panel.classList.remove('open');
    hiddenBehind.forEach(element=>{element.inert=false;});
    hiddenBehind=[];
    if(restoreFocus)opener?.focus({preventScroll:true});
    opener=null;
  }

  function push(view, replace = false) {
    if (replace) views.pop();
    views.push(view);
    draw();
  }

  function stopMic() {
    if (!recording) return;
    recording.reader.onstop = null;
    recording.stream.getTracks().forEach(track => track.stop());
    recording = undefined;
  }

  function back() {
    if (busy) return;
    const view = current();
    if (view?.type==='editor' && view.dirty && !window.confirm('这段回忆还没保存。要返回吗？')) return;
    stopMic();
    views.pop();
    if (current()) draw();
    else hidePanel(true);
  }

  function editor(work, options = {}) {
    push({
      type:'editor', work:{...work, files:[...(work.files || [])]}, dirty:false,
      ...options
    });
  }

  function start(mode='personal', topic='', initialText='') {
    const labels = {activity:'社群活动',album:'生活相册',audio:'录音讲述',media:'照片与视频',chat:'聊聊'};
    const kind = mode==='activity'?'activity':mode==='album'?'album':'personal';
    editor({
      id:crypto.randomUUID(), title:topic, text:initialText, files:[], kind,
      source:labels[mode] || '个人回忆', club:clubs.includes(window.curClub)?window.curClub:visitedClub, date:'', place:'',
    }, {mode, prompt:topics[topic]});
  }

  function recordEvent(event) {
    editor({id:crypto.randomUUID(), title:event.title||'', text:'', files:[], kind:'activity', source:'社群活动',
      club:event.group.name, date:event.date||'', place:event.group.place||''
    },{mode:'activity',prompt:event.title?'可以记下这场活动里想留住的事。':'可以配上现场的照片或视频。'});
  }

  async function saveCapture(capture) {
    const {id,file,context,date,started}=capture;
    const work={id,kind:'activity',title:context?.title||niceDate(started)+'现场记录',text:'',
      source:'现场录像',club:context?.group?.name||window.curClub||visitedClub,place:context?.group?.place||'',date,
      files:[{kind:'video',name:file.name,blob:file}],draft:false,updated:started};
    await saveWork(work);
    renderHomeWorks();
    renderPrivateActivities();
    return id;
  }

  function drawEditor(view) {
    const work = view.work;
    const activity = work.kind==='activity';
    const edit = Boolean(work.updated);
    const heading = edit?'编辑回忆':activity?'记录社群活动':view.mode==='media'?'照片与视频':view.mode==='audio'?'录一段回忆':view.mode==='clip'?'保存我的片段':'记录个人回忆';
    display(heading, () => `
      <p class="memo-brief">${esc(view.prompt || (activity?'记下活动经过，可以附上现场的照片或视频。':'写上几句话，或选照片和视频。保存后只有你在此浏览器里能看到。'))}</p>
      <form id="memoForm">
        <label for="memoName">标题</label><input id="memoName" name="title" placeholder="${activity?'例如：周五社区合唱排练':'例如：第一次登台'}" value="${esc(work.title)}" maxlength="100">
        ${activity?`<label for="memoClub">社群</label><select id="memoClub" name="club">${clubs.map(club=>'<option'+(club===work.club?' selected':'')+'>'+club+'</option>').join('')}</select>
          <label for="memoDate">活动日期</label><input type="date" id="memoDate" name="date" value="${esc(work.date)}" required>
          <label for="memoPlace">地点（选填）</label><input id="memoPlace" name="place" value="${esc(work.place)}" maxlength="100">`:''}
        <label for="memoText">${activity?'活动经过':'写一段话'}</label>
        <textarea name="text" id="memoText" placeholder="想起什么，就从哪里写。">${esc(work.text)}</textarea>
        ${view.mode==='audio'?'<button type="button" class="btn ghost media-choose" data-do="record-audio">开始录音</button>':''}
        <button type="button" class="btn ghost media-choose" data-do="choose" aria-controls="memoMedia">选择照片和视频</button>
        <input type="file" multiple id="memoMedia" accept="image/*,video/*${view.mode==='audio'?',audio/*':''},.heic,.heif,.mov,.m4v,.mkv" hidden>
        <div id="memoMediaList">${fileCards(work.files,true)}</div>
        ${view.confirmOwn?`<p class="memo-notice">片段来源：${esc(work.source)}。保存到我的回忆，仅自己可见。</p>
          <label class="memo-check"><input name="confirmed" type="checkbox"${view.confirmed?' checked':''}>我确认这是我自己的讲述或素材</label>`:''}
        <div class="memo-error" id="memoError" role="status"></div>
        <div class="memo-actions"><button class="btn primary" type="submit">保存${activity?'活动':'回忆'}</button><button class="btn ghost" type="submit" value="draft" formnovalidate>存为草稿</button></div>
      </form>`);
  }

  function drawReader(work) {
    display(work.title, () => {
      const caption = [niceDate(work.updated),work.source,work.draft?'草稿':'',work.sample?'示例':'','仅自己可见'].filter(Boolean).join(' · ');
      const schedule = work.kind==='activity' && work.date ? '<p class="memo-meta">'+esc(niceDate(work.date+'T12:00:00+08:00'))+' · '+esc(work.club)+(work.place?' · '+esc(work.place):'')+'</p>' : '';
      return '<p class="memo-meta">'+esc(caption)+'</p>'+schedule+
        (work.cover?'<figure class="memo-file"><img data-cover alt="" src="'+esc(work.cover)+'"></figure>':'')+
        (work.text?'<p class="memo-copy">'+esc(work.text)+'</p>':'')+fileCards(work.files)+
        '<div class="memo-actions"><button class="btn primary" data-do="edit">编辑</button><button class="btn ghost" data-do="share">分享</button></div>';
    });
  }

  function drawLibrary(view) {
    const works = allWorks().filter(work => !view.only || work[view.only] || work.kind===view.only);
    const heading = view.only==='draft'?'草稿箱':view.only==='activity'?'我的活动':view.only==='album'?'我的相册':'全部作品';
    display(heading, () =>
      '<p class="memo-brief">最近修改的作品排在前面。</p>'+
      (works.length?workList(works):'<div class="card"><p>这里还没有作品。</p><button class="btn primary" data-do="start">记录第一段回忆</button></div>')+
      (works.length?'<div class="memo-actions"><button class="btn primary" data-do="start">记录新回忆</button></div>':'')
    );
  }

  function drawStory(activity) {
    display(activity.story, `
      <p class="memo-meta">${esc(activity.name)} · ${niceDate(activity.date+'T12:00:00+08:00')} · ${activity.count} 位成员</p>
      <figure class="memo-file"><img data-cover src="media/${activity.id}.webp" alt="${esc(activity.place)}的写实重现"><figcaption>场景重现 · 口述示例</figcaption></figure>
      <p class="memo-copy">活动室里的胡琴先响了。王建国试唱，李秀兰整理水袖，伙伴们围着镜子听了两遍。下面几段从不同位置记下了同一场彩排。</p>
      <div class="memo-parts">${activity.parts.map(([name,source,words],index)=>`<article><h2>${name}</h2><div class="memo-meta">${source}</div><p>${words}</p>${index===0?'<button class="btn ghost" data-do="own-part">核对和编辑我的讲述</button>':''}</article>`).join('')}</div>
      <div class="memo-actions"><button class="btn primary" data-do="activity">回到本场记忆卡</button><button class="btn ghost" data-do="share-story">分享</button></div>`);
  }

  function drawShare(view) {
    const work = view.work;
    const needsCheck = work.others || work.files.length>0;
    display('分享回忆', `
      <p class="memo-brief">${esc(work.title)} · 目前仅自己可见</p>
      <form id="memoShareForm">
        <fieldset><legend>想分享给谁？</legend>
          <label class="memo-check"><input type="radio" name="audience" value="家人" required>家人</label>
          <label class="memo-check"><input type="radio" name="audience" value="社群" required>社群</label>
        </fieldset>
        ${needsCheck?`<fieldset><legend>确认素材</legend>
          ${work.others?'':`<label class="memo-check"><input type="radio" name="otherPeople" value="no" required>这些素材只有我自己</label><label class="memo-check"><input type="radio" name="otherPeople" value="yes" required>素材里还有其他人</label>`}
          <div id="memoConsent"${work.others?'':' hidden'}><p class="memo-notice">还有成员未确认时，请先移除相关片段或等待确认。</p>
          <label class="memo-check"><input type="checkbox" name="consent">相关成员都已同意这次分享</label></div>
        </fieldset>`:''}
        <div class="memo-error" id="memoError" role="status"></div>
        <button type="submit" class="btn primary block">准备分享</button>
      </form>`);
  }

  function drawShareReady(view) {
    const {work,audience} = view;
    display('分享给'+audience, () => `
      <p class="memo-brief">请在设备的分享菜单选择收件人。也可以先下载，再发送给${audience}。</p>
      <div class="card"><h2>${esc(work.title)}</h2><p>${esc(work.text || '这段回忆包含选中的媒体。')}</p></div>
      ${fileCards(work.files)}
      <div class="memo-actions"><button type="button" class="btn primary" data-do="system-share">${navigator.share?'打开分享菜单':'下载回忆文字'}</button>${navigator.share?'<button type="button" class="btn ghost" data-do="download">下载回忆文字</button>':''}</div>
      <div class="memo-error" id="memoError" role="status"></div>`);
  }

  function drawServices(view) {
    if (view.key) {
      const service = services[view.key];
      display(service.title,`<div class="card"><h2>了解服务</h2><p>${service.detail}</p></div>
        <div class="memo-actions"><button class="btn ghost" data-do="service-sample" data-key="${view.key}">查看样例</button>
        ${view.key==='book'?'<button class="btn ghost" data-do="volunteer">了解志愿者整理</button>':''}
        <button class="btn primary" data-do="choose-service" data-key="${view.key}">确认选择</button></div><div id="memoError" class="memo-error" role="status"></div>`);
      return;
    }
    display('纪念作品与服务',Object.entries(services).map(([key,service])=>`<section class="card memo-service"><h2>${service.title}</h2><p>${service.summary}</p>
      <div class="memo-actions"><button class="btn ghost" data-do="service-sample" data-key="${key}">查看样例</button><button class="btn primary" data-do="service-detail" data-key="${key}">了解服务</button></div></section>`).join(''));
  }

  function drawDirectory() {
    display('浏览社群',clubs.map(club=>`<section class="card"><h2>${club}</h2><div class="memo-actions">
      <button class="btn ghost" data-do="visit" data-id="${club}">查看活动</button>
      ${loadedClubs.includes(club)?'':'<button class="btn primary" data-do="join" data-id="'+club+'">加入社群</button>'}</div></section>`).join(''));
  }

  function draw() {
    const view = current();
    switch (view.type) {
      case 'editor': drawEditor(view); break;
      case 'reader': drawReader(view.work); break;
      case 'library': drawLibrary(view); break;
      case 'story': drawStory(view.activity); break;
      case 'share': drawShare(view); break;
      case 'share-ready': drawShareReady(view); break;
      case 'services': drawServices(view); break;
      case 'directory': drawDirectory(); break;
      case 'scene':
        display(view.activity.name,`<figure class="memo-file"><video controls playsinline preload="metadata" poster="media/${view.activity.id}.webp" src="media/${view.activity.id}.mp4" aria-label="场景重现镜头"></video><figcaption>场景重现 · 无声环视短片</figcaption></figure><p class="memo-brief">可以播放镜头，也可以回到活动卡片拖动全景。</p><button class="btn ghost block" data-do="activity">查看本场活动</button>`);
        break;
    }
  }

  function status(message) {
    const element = document.getElementById('memoError');
    if (element) element.textContent = message;
  }

  function repaintFiles(view) {
    const list = document.getElementById('memoMediaList');
    list.querySelectorAll('video,audio').forEach(media => media.pause());
    clearUrls(panelUrls);
    list.innerHTML = fileCards(view.work.files,true);
  }

  function addFiles(files) {
    const view = current();
    if (view?.type!=='editor') return;
    let accepted = 0;
    let skipped = 0;
    const extensions = {image:/\.(jpg|jpeg|png|gif|webp|avif|bmp|heic|heif|tiff?)$/i,video:/\.(mp4|m4v|mov|webm|mkv|avi|ogv|3gp)$/i,audio:/\.(mp3|wav|aac|m4a|ogg|opus)$/i};
    for (const file of files) {
      const mime = file.type.split('/')[0];
      const kind = Object.hasOwn(extensions,mime)?mime:Object.keys(extensions).find(key=>extensions[key].test(file.name));
      if (!kind || !file.size || (kind==='audio' && view.mode!=='audio')) { skipped++; continue; }
      if (view.work.files.some(existing=>existing.name===file.name&&existing.blob.size===file.size&&existing.blob.lastModified===file.lastModified)) continue;
      view.work.files.push({kind,name:file.name,blob:file});
      accepted++;
    }
    if (accepted) {
      view.dirty = true;
      repaintFiles(view);
    }
    status([accepted?'已选 '+accepted+' 个文件':'',skipped?skipped+' 个空文件或格式不支持的文件未导入。':''].filter(Boolean).join('。'));
  }

  async function toggleAudio(button) {
    if (recording?.reader.state==='recording') {
      recording.reader.stop();
      button.textContent = '开始录音';
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      status('此浏览器暂时无法录音，可以写下回忆。');
      return;
    }
    const view = current();
    button.disabled = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (current()!==view) { stream.getTracks().forEach(track=>track.stop()); return; }
      const reader = new MediaRecorder(stream);
      const chunks = [];
      recording = {reader,stream};
      reader.ondataavailable = event => { if(event.data.size) chunks.push(event.data); };
      reader.onstop = () => {
        stream.getTracks().forEach(track=>track.stop());
        recording = undefined;
        if (current()!==view || !chunks.length) return;
        const suffix = reader.mimeType.includes('mp4')?'m4a':'webm';
        addFiles([new File(chunks,'回忆录音.'+suffix,{type:reader.mimeType})]);
      };
      reader.start();
      button.textContent = '结束录音';
      status('正在录音');
    } catch { status('无法使用麦克风，可以继续写下回忆。'); }
    finally { button.disabled = false; }
  }

  async function submitEditor(event) {
    event.preventDefault();
    const view = current();
    if (busy || recording) { if(recording)status('请先结束录音。'); return; }
    const draft = event.submitter?.value==='draft';
    const form = new FormData(event.target);
    const work = view.work;
    const heading = String(form.get('title')).trim();
    const text = String(form.get('text')).trim();
    if (!heading && !text && !work.files.length) { status('写一句话或选一个文件，就可以保存。'); return; }
    if (view.confirmOwn && !view.confirmed) { status('请先确认这是你的讲述或素材。'); return; }
    const next = {
      ...work, title:heading || (work.kind==='activity'?'活动回忆':'未命名回忆'), text, draft,
      updated:new Date().toISOString(),
      club:form.get('club') || work.club, place:form.get('place') || '', date:form.get('date') || '',
      sample:work.sample || false
    };
    busy = true;
    event.target.querySelectorAll('button[type=submit]').forEach(button=>{button.disabled=true;});
    try {
      await saveWork(next);
    } catch (error) {
      status(error.name==='QuotaExceededError'?'设备空间不足。移除一个视频后再试。':'暂时无法在此浏览器保存。请保留当前页面并重试。');
      return;
    } finally {
      busy = false;
      event.target.querySelectorAll('button[type=submit]').forEach(button=>{button.disabled=false;});
    }
    const previous = views.at(-2);
    if (previous?.type==='reader' && previous.work.id===next.id) { views.pop(); previous.work = next; draw(); }
    else push({type:'reader',work:next},true);
    renderHomeWorks();
    renderPrivateActivities();
    toast(draft?'已保存到草稿箱':'已保存到我的作品，仅自己可见');
  }

  function handleEditorInput(event) {
    const view = current();
    if (!event.target.closest('#memoForm') || view?.type!=='editor') return;
    const {name,value,checked} = event.target;
    if (['title','text','club','place','date'].includes(name)) view.work[name]=value;
    if (name==='confirmed') view.confirmed=checked;
    if (name) view.dirty=true;
  }

  function submitShare(event) {
    event.preventDefault();
    const view = current();
    const data = new FormData(event.target);
    const others = view.work.others || data.get('otherPeople')==='yes';
    if (others && !data.has('consent')) {
      status('还有成员未确认，请先移除相关片段或等待确认。');
      return;
    }
    push({type:'share-ready',work:view.work,audience:data.get('audience')});
  }

  function storyText(work) {
    return [work.title,work.source,work.text].filter(Boolean).join('\n\n');
  }

  function downloadText(work) {
    const blob = new Blob([storyText(work)],{type:'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href=url;
    link.download=work.title.replace(/[\\/:*?"<>|]/g,'-')+'.txt';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }

  async function systemShare(view) {
    const {work} = view;
    if (!navigator.share) { downloadText(work); return; }
    const payload = {title:work.title,text:storyText(work)};
    const files = work.files.map(file=>new File([file.blob],file.name,{type:file.blob.type}));
    if (files.length) {
      if (!navigator.canShare?.({files})) {status('此设备的分享菜单暂不支持这些文件。可下载后发送。');return;}
      payload.files=files;
    }
    try { await navigator.share(payload); }
    catch(error) { if(error.name!=='AbortError')status('没能打开分享菜单。可下载后发送。'); }
  }

  function read(id) {
    const work = allWorks().find(item=>item.id===id);
    if (work) push({type:'reader',work});
  }

  function shareActivity(id) {
    const activity=activities[id];
    const text=activity.parts.map(([name,,words])=>name+'：'+words).join('\n\n');
    push({type:'share',work:{title:activity.story,source:activity.name,text,files:[],others:true}});
  }

  function clipGeneric(source) {
    editor({id:crypto.randomUUID(),title:source+' · 我的片段',source,kind:'snippet',text:'',files:[]},{mode:'clip',confirmOwn:true});
  }

  function shareGeneric() {
    const source=document.getElementById('adTitle').textContent;
    const text=document.querySelector('#adBody .ai-note p, #adBody .blk p')?.textContent || '';
    push({type:'share',work:{title:source,source:document.getElementById('adInfo').textContent,text,files:[],others:true}});
  }

  function ownClip(id, prefill = true) {
    const activity=activities[id];
    editor({id:crypto.randomUUID(),title:activity.name+' · 我的片段',source:activity.name+' · '+niceDate(activity.date+'T12:00:00+08:00'),kind:'snippet',
      text:prefill?activity.own:'',files:[],sample:prefill
    },{mode:'clip',confirmOwn:true,prompt:prefill?'这是从本场活动选出的示例片段。可以先编辑，再保存成自己的回忆。':'只记录你自己的讲述，也可以配上照片或视频。'});
  }

  function openActivity(id) {
    const activity=activities[id];
    if (!activity) return;
    if (views.length) {
      views.length=0;
      hidePanel();
    }
    openSub(activity.page);
  }

  function story(id) {
    if (id==='performance') {openActivity(id);return;}
    push({type:'story',activity:activities[id]});
  }

  function scene(id) {
    push({type:'scene',activity:activities[id]});
  }

  function enterClub(club) {
    if (!clubs.includes(club)) return;
    if (window.curClub!==club) switchClub(club);
    rememberClub(club);
    switchTab('community');
  }

  function rememberClub(club) {
    if (!clubs.includes(club)) return;
    visitedClub=club;
    try {localStorage.setItem('silver-memories-last-club',club);} catch {}
    renderPrivateActivities();
  }

  function visitRecent() {
    if (!loadedClubs.length) {push({type:'directory'});return;}
    enterClub(loadedClubs.includes(visitedClub)?visitedClub:loadedClubs[0]);
  }

  function renderHomeWorks() {
    const target=document.getElementById('recentMemoryWorks');
    if (!target) return;
    clearUrls(homeUrls);
    const works=allWorks();
    target.innerHTML=workList(works.filter(work=>!work.draft).slice(0,3),homeUrls);
    document.getElementById('memoryWorkCount').textContent=works.length+' 篇';
  }

  function renderPrivateActivities() {
    const target=document.getElementById('privateActivityList');
    if (!target) return;
    const works=saved.filter(work=>work.kind==='activity'&&!work.draft&&work.club===window.curClub)
      .sort((a,b)=>b.date.localeCompare(a.date));
    target.innerHTML=works.length?'<div class="section-title"><h2>我记录的活动</h2></div><div class="create-hub">'+
      works.map(work=>`<button class="record-link" data-do="read" data-id="${esc(work.id)}"><span><strong>${esc(work.title)}</strong><small>${esc(niceDate(work.date+'T12:00:00+08:00'))} · 仅自己可见</small></span></button>`).join('')+'</div>':'';
  }

  function saveChat() {
    const text=[...document.querySelectorAll('#chatBody .mine[data-local-chat] .bubble')].map(message=>message.textContent).join('\n\n');
    if (text) start('chat','',text);
    else start('chat','','');
  }

  function chooseService(key) {
    try {
      localStorage.setItem('silver-memories-service',key);
      status('已记下「'+services[key].title+'」的选择，可以继续查看样例。');
    } catch {status('此浏览器暂时无法保存服务选择。');}
  }

  function memberScene(id) {
    return memberActivity || (id==='zhao'||id==='zhou'?'performance':'rehearsal');
  }

  function memberContext(name) {
    const activity=activities[memberActivity];
    const part=activity.parts.find(entry=>entry[0]===name);
    return {name:activity.name,date:niceDate(activity.date+'T12:00:00+08:00'),place:activity.place,quote:part?.[2]};
  }

  function setupScenePreviews() {
    for (const [id,selector] of [['rehearsal','#panoStage'],['performance','#panoGStage']]) {
      document.querySelectorAll(selector+' .pano-copy>svg').forEach(svg=>{
        const photo=new Image();
        photo.className='recreated-panorama';
        photo.src='media/'+id+'.webp';
        photo.alt='';
        photo.onload=()=>svg.replaceWith(photo);
      });
    }
  }

  function activate(event) {
    const button=event.target.closest('[data-do]');
    if (!button || busy) return;
    const view=current();
    const {id,key,index}=button.dataset;
    switch(button.dataset.do){
      case 'back': back(); break;
      case 'start': start(view?.only==='activity'?'activity':view?.only==='album'?'album':'personal'); break;
      case 'read': read(id); break;
      case 'edit': editor(view.work,{mode:view.work.kind}); break;
      case 'share': push({type:'share',work:view.work}); break;
      case 'choose': document.getElementById('memoMedia').click(); break;
      case 'remove-file': view.work.files.splice(Number(index),1);view.dirty=true;repaintFiles(view);status('已从本篇回忆中移除。');break;
      case 'record-audio': toggleAudio(button); break;
      case 'own-part': ownClip(view.activity.id); break;
      case 'share-story': shareActivity(view.activity.id); break;
      case 'activity': openActivity(view.activity.id); break;
      case 'system-share': systemShare(view); break;
      case 'download': downloadText(view.work); break;
      case 'service-detail': push({type:'services',key}); break;
      case 'service-sample': key==='book'?read(services[key].sample):scene(services[key].sample); break;
      case 'choose-service': chooseService(key);break;
      case 'volunteer': views.length=0;hidePanel();openSub('sub-volunteer');break;
      case 'visit': views.length=0;hidePanel();enterClub(id);break;
      case 'join':
        loadedClubs = [...new Set(loadedClubs.concat(id))];
        try {localStorage.setItem('silver-memories-clubs',JSON.stringify(loadedClubs));} catch {}
        views.length=0;hidePanel();enterClub(id);toast('已加入'+id);break;
    }
  }

  panel.addEventListener('click',activate);
  panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();back();}});
  document.getElementById('recentMemoryWorks').addEventListener('click',activate);
  document.getElementById('privateActivityList').addEventListener('click',activate);
  panel.addEventListener('input',handleEditorInput);
  panel.addEventListener('change',event=>{
    handleEditorInput(event);
    if (event.target.id==='memoMedia') {addFiles(event.target.files);event.target.value='';}
    if (event.target.name==='otherPeople') document.getElementById('memoConsent').hidden=event.target.value!=='yes';
  });
  panel.addEventListener('submit',event=>{
    if (event.target.id==='memoForm') submitEditor(event);
    if (event.target.id==='memoShareForm') submitShare(event);
  });
  panel.addEventListener('error',event=>{
    if (['IMG','VIDEO','AUDIO'].includes(event.target.tagName)) {
      const message=event.target.closest('.memo-file')?.querySelector('.memo-error');
      if(message) message.hidden=false;
    }
  },true);

  window.memory = {
    start, recordEvent, saveCapture, read, story, scene, visitRecent, rememberClub, openActivity, ownClip, shareActivity, clipGeneric, shareGeneric, saveChat,
    library:only=>push({type:'library',only}),
    services:()=>push({type:'services'}),
    directory:()=>push({type:'directory'}),
    memberScene,memberContext,
    setMemberScene:(activity,id)=>{memberActivity=activity || (id==='zhao'||id==='zhou'?'performance':'rehearsal');},
    shareMember:()=>shareActivity(memberActivity)
  };

  const chatBar = document.getElementById('chatInputBar');
  new ResizeObserver(()=>document.getElementById('phone').style.setProperty('--memoir-chat-bar',chatBar.getBoundingClientRect().height+'px')).observe(chatBar);
  setupScenePreviews();
  renderHomeWorks();
  loadWorks().then(()=>{renderHomeWorks();renderPrivateActivities();}).catch(()=>{
    document.getElementById('memoryStorageStatus').textContent='暂时无法读取本机作品。仍可以浏览网站示例。';
  });
})();
