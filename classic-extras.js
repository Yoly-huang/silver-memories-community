(() => {
  'use strict';
  const groups=[
  {
    "id": "opera",
    "name": "朝阳京剧社",
    "photo": "media/rehearsal.webp",
    "place": "社区文化中心二楼排练室",
    "day": 0,
    "start": "14:00",
    "end": "15:30",
    "sessions": [
      {
        "title": "京剧社周日排练",
        "intro": "把《空城计》的开场从头到尾合一遍。新来的伙伴可以先听胡琴过门，再跟着试一句。",
        "plan": [
          "14:00 入座、开嗓和调弦",
          "14:20 分段唱《空城计》",
          "15:00 连唱一遍，留一点时间互相说说"
        ]
      },
      {
        "title": "老戏唱段交流",
        "intro": "每位票友带一段自己喜欢的唱词。有兴趣的伙伴可以试着配一段胡琴。",
        "plan": [
          "14:00 把各自的唱段写在白板上",
          "14:20 轮流唱，每人一小段",
          "15:05 一起选下次想排的戏"
        ]
      }
    ],
    "members": [
      {
        "name": "王建国",
        "role": "社长，老生",
        "bio": "负责安排排练和照顾新来的票友，擅长老生唱段。平时喜欢收集老戏本。"
      },
      {
        "name": "李秀兰",
        "role": "记录员，青衣",
        "bio": "负责整理社群记录，也练青衣。她把排练安排写成大字，方便大家查阅。"
      },
      {
        "name": "张顺发",
        "role": "主胡",
        "bio": "为排练配胡琴，熟悉常用的过门。平时也会给刚学唱戏的伙伴帮忙对拍。"
      },
      {
        "name": "赵国强",
        "role": "花脸",
        "bio": "擅长花脸，也懂脸谱和戏服的整理。喜欢向新来的票友介绍舞台准备。"
      },
      {
        "name": "周慧芳",
        "role": "老旦",
        "bio": "练老旦多年，擅长讲解咬字和换气。她常带老唱片来和大家一起听。"
      },
      {
        "name": "陈美玲",
        "role": "票友",
        "bio": "从听戏开始慢慢学唱，是社里较晚加入的票友。喜欢记下自己学会的新唱词。"
      }
    ]
  },
  {
    "id": "choir",
    "name": "社区合唱团",
    "photo": "media/choir.webp",
    "place": "社区礼堂一楼",
    "day": 3,
    "start": "14:00",
    "end": "15:30",
    "sessions": [
      {
        "title": "四声部分组练习",
        "intro": "先轻声热嗓，再唱《茉莉花》。团员会和新伙伴一起找舒服的声部。",
        "plan": [
          "14:00 热嗓，发放大字歌谱",
          "14:20 高声部与低声部分开练",
          "15:00 合起来唱一遍"
        ]
      },
      {
        "title": "老歌合唱下午场",
        "intro": "从大家熟悉的两首歌开始，先跟琴唱，再试着接高低声部。",
        "plan": [
          "14:00 自选座位和领取歌谱",
          "14:15 从慢速齐唱开始",
          "15:00 合唱和分享本周想练的歌"
        ]
      }
    ],
    "story": {
      "title": "钢琴响起时，大家一起找到了拍子",
      "note": "从《茉莉花》第一次合排说起",
      "copy": [
        "第一次四个声部一起唱，有的人抢了半拍，有的人怕出错，越唱越轻。何玉珍把前奏慢下来，孙福生抬手给每个声部指了进来的时机。",
        "第二遍没有再停。马秀英说，她第一次听清男低音怎样把自己的声音托住。唱完大家没急着走，各自在大字谱上圈了一处下回要练的地方。"
      ],
      "links": [
        {
          "label": "查看《茉莉花》合排记录",
          "legacy": "《茉莉花》四声部合排"
        }
      ]
    },
    "members": [
      {
        "name": "刘桂英",
        "role": "团长，女高音",
        "bio": "负责协调排练、发放歌谱，也唱女高音。新成员可以找她了解适合自己的声部。"
      },
      {
        "name": "孙福生",
        "role": "指挥",
        "bio": "负责指挥和分声部练习。他习惯先示范拍子，再请大家跟着做。"
      },
      {
        "name": "马秀英",
        "role": "女中音，大字歌谱整理",
        "bio": "唱女中音，负责整理大字歌谱。她会在谱上标出换气和容易唱错的地方。"
      },
      {
        "name": "吴德海",
        "role": "男低音",
        "bio": "唱男低音，熟悉合唱的进入时机。平时愿意带刚加入的伙伴练习。"
      },
      {
        "name": "何玉珍",
        "role": "钢琴伴奏",
        "bio": "负责钢琴伴奏，擅长用慢速前奏帮大家找到起音。喜欢收集旧歌的琴谱。"
      },
      {
        "name": "徐国庆",
        "role": "男高音",
        "bio": "退休后开始练习合唱，现在唱男高音。擅长把难唱的段落拆成短句练。"
      }
    ]
  },
  {
    "id": "ink",
    "name": "墨香书法班",
    "photo": "media/calligraphy.webp",
    "place": "社区活动室一楼",
    "day": 5,
    "start": "09:30",
    "end": "11:00",
    "sessions": [
      {
        "title": "从一个字开始临帖",
        "intro": "本周先练「永」。老师会示范执笔、落笔和收笔，每个人按自己的速度写。",
        "plan": [
          "09:30 铺纸、蘸墨，先看示范",
          "09:50 分桌写一个字",
          "10:40 把满意的一张带回家"
        ]
      },
      {
        "title": "写一张送给家人的祝福",
        "intro": "准备空白卡纸，选一句想写给家人的话。也可以写自己的名字，熟悉落笔。",
        "plan": [
          "09:30 选一句想写的话",
          "09:50 先在练习纸上写，再写到卡纸",
          "10:40 晾纸、交流并收拾桌面"
        ]
      }
    ],
    "story": {
      "title": "把「之」字写慢一点",
      "note": "《兰亭序》临帖桌边的故事",
      "copy": [
        "第一次临《兰亭序》，孙玉梅并没有急着分纸。她请大家一起看三个「之」字，看看手势怎样变，哪些地方稍微停了一下。",
        "第三遍时，郑海涛说自己的手终于愿意等一等。韩建平带来一方小章，等墨晾干了，给满意的那一张盖上。"
      ],
      "links": [
        {
          "label": "查看这场临帖记录",
          "legacy": "临第三遍《兰亭序》"
        }
      ]
    },
    "members": [
      {
        "name": "孙玉梅",
        "role": "班长，楷书",
        "bio": "负责安排临帖练习，擅长楷书。她会为新手准备好握的毛笔。"
      },
      {
        "name": "郑海涛",
        "role": "行书，水写示范",
        "bio": "擅长行书与水写，平时负责示范执笔和运笔。喜欢在户外练字。"
      },
      {
        "name": "冯淑珍",
        "role": "隶书，作品整理",
        "bio": "练习隶书，也负责收集大家愿意留下的习作并整理题注。"
      },
      {
        "name": "韩建平",
        "role": "篆刻，纸墨准备",
        "bio": "擅长篆刻，负责准备纸墨和印泥。初学者可以向他了解怎样使用印章。"
      },
      {
        "name": "罗秀云",
        "role": "学员，临帖",
        "bio": "从陪朋友来旁听开始学临帖，现在坚持每周练字。她喜欢尝试不同大小的字。"
      },
      {
        "name": "杨文华",
        "role": "学员，硬笔",
        "bio": "以硬笔临帖为主，也会和伙伴交流更省力的握笔方法。"
      }
    ]
  }
];

  const dateFormat=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'});
  const shortDate=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'long',day:'numeric',weekday:'short'});
  const dayLength=86400000;
  const byId=id=>document.getElementById(id);
  const groupFor=name=>groups.find(group=>group.name===name);
  const captureGroups=groups.map(({name,place})=>({name,place}));
  const shanghai=(date,time='12:00')=>new Date(date+'T'+time+':00+08:00');
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let homeEvent;
  let upcoming=[];
  let lastTick;
  let nextStart=0;

  function dateKey(instant) {
    const fields=Object.fromEntries(dateFormat.formatToParts(instant).map(part=>[part.type,part.value]));
    return fields.year+'-'+fields.month+'-'+fields.day;
  }

  function nextSessions(group,now=new Date(),count=2) {
    const day=Date.parse(dateKey(now)+'T00:00:00Z');
    const distance=(group.day-new Date(day).getUTCDay()+7)%7;
    const events=[];
    for(let week=0;events.length<count;week++){
      const starts=day+(distance+week*7)*dayLength;
      const date=new Date(starts).toISOString().slice(0,10);
      if(shanghai(date,group.start)<=now)continue;
      const number=Math.floor(starts/(7*dayLength));
      events.push({...group.sessions[number%group.sessions.length],group,date,start:group.start,end:group.end});
    }
    return events;
  }

  function when(event) {
    return shortDate.format(shanghai(event.date))+' '+event.start;
  }

  function showTitle(title,label) {
    byId('classicDetailTitle').textContent=title;
    byId('classicDetailLabel').textContent=label;
    openSub('sub-next-activity');
    byId('sub-next-activity').scrollTop=0;
  }

  function showEvent(event) {
    if(!event)return;
    const content=byId('classicDetailBody');
    content.innerHTML='<div class="card added-card"><p><b>时间</b> '+esc(when(event))+'–'+esc(event.end)+'</p><p><b>地点</b> '+esc(event.group.place)+'</p></div>'+
      '<p>'+esc(event.intro)+'</p><h2>活动安排</h2><ol>'+event.plan.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ol>'+
      '<div class="added-event-actions"><button type="button" class="btn primary block" data-event-capture>360° 现场记录</button>'+
      '<button type="button" class="btn ghost block" data-event-write>记录这场活动</button></div>';
    content.querySelector('[data-event-capture]').onclick=()=>window.facilities.openCapture(event);
    content.querySelector('[data-event-write]').onclick=()=>window.memory.recordEvent(event);
    showTitle(event.title,event.group.name+' · 示例活动');
  }

  function showStory(group) {
    const entry=group.story;
    const content=byId('classicDetailBody');
    content.innerHTML='<figure class="added-story-image"><img src="'+esc(group.photo)+'" alt=""><figcaption>示例场景</figcaption></figure>'+
      entry.copy.map(text=>'<p>'+esc(text)+'</p>').join('');
    for(const link of entry.links){
      const button=document.createElement('button');
      button.type='button';
      button.className='btn ghost block';
      button.textContent=link.label;
      button.onclick=()=>{closeSub(byId('sub-next-activity'));openActPage(link.legacy);};
      content.append(button);
    }
    showTitle(entry.title,group.name+' · 群像故事');
  }

  function renderDates(now=new Date()) {
    lastTick=dateKey(now);
    const soon=groups.flatMap(group=>nextSessions(group,now,1));
    homeEvent=soon.sort((a,b)=>shanghai(a.date,a.start)-shanghai(b.date,b.start))[0];
    nextStart=shanghai(homeEvent.date,homeEvent.start).getTime();
    const [,month,day]=homeEvent.date.split('-');
    byId('homeEventDay').textContent=day;
    byId('homeEventMonth').textContent=Number(month)+'月';
    byId('homeEventTitle').textContent=homeEvent.title;
    byId('homeEventTime').textContent=when(homeEvent)+' · '+homeEvent.group.name;
    byId('homeEventAction').textContent='示例活动';
    byId('classicHomeEvent').setAttribute('aria-label','下一场示例活动：'+homeEvent.title+'，'+when(homeEvent));

    const group=groupFor(window.curClub)||groups[0];
    upcoming=nextSessions(group,now);
    byId('classicUpcoming').innerHTML=
      '<div class="added-capture-entry"><button type="button" class="btn ghost block" data-club-capture><svg aria-hidden="true"><use href="#i-360"/></svg>360° 现场记录</button></div>'+
      '<div class="section-title added-schedule-label"><h2>近期活动</h2><small>示例排期 · 北京时间</small></div>'+
      '<div class="timeline added-timeline">'+upcoming.map((event,index)=>
        '<div class="tl-item"><div class="tl-dot"></div><div class="tl-body"><div class="tl-date">'+esc(when(event))+'</div>'+
        '<button type="button" class="card act-card added-timeline-button" data-classic-event="'+index+'"><b>'+esc(event.title)+'</b><small>'+esc(group.place)+'</small></button></div></div>').join('')+'</div>'+
      '<div class="section-title added-schedule-label"><h2>往期回忆</h2></div>';
    if(typeof window.gcCur==='string')pin(window.gcCur,now);
  }

  function renderPeople(group) {
    const people=byId('clubPeople');
    if(!people)return;
    people.innerHTML='<section class="card member-directory" aria-labelledby="memberDirectoryTitle"><h2 id="memberDirectoryTitle">成员介绍</h2><ul>'+
      group.members.map(person=>
        '<li class="member-intro-row"><span class="avatar" aria-hidden="true">'+esc(person.name.slice(0,1))+'</span>'+
        '<div class="member-intro-body"><div class="member-intro-head"><h3>'+esc(person.name)+'</h3><span>'+esc(person.role)+'</span></div>'+
        '<p>'+esc(person.bio)+'</p></div></li>').join('')+'</ul></section>';
  }

  function refreshClub() {
    const group=groupFor(window.curClub)||groups[0];
    renderDates();
    renderPeople(group);
    byId('classicExtraStory')?.remove();
    if(group.story){
      const button=document.createElement('button');
      button.id='classicExtraStory';
      button.type='button';
      button.className='card group-story classic-extra-story';
      button.innerHTML='<span class="pill gold">群像故事</span><strong>'+esc(group.story.title)+'</strong><span>'+esc(group.story.note)+'</span>';
      button.addEventListener('click',()=>showStory(group));
      byId('seg-stories').append(button);
    }
  }

  function pin(name,now=new Date()) {
    const group=groupFor(name);
    if(!group)return false;
    const [event]=nextSessions(group,now,1);
    byId('gcPinText').textContent=when(event)+' · '+event.title+' · 示例排期';
    byId('gcPinGo').textContent='查看活动';
    const host=byId('gcPin');
    host.removeAttribute('onclick');
    host.onclick=()=>showEvent(event);
    return true;
  }

  function refreshDates() {
    const now=new Date();
    if(lastTick!==dateKey(now)||now.getTime()>=nextStart)renderDates(now);
  }

  function openClubRecords(name,workId) {
    if(!groupFor(name))return;
    if(window.curClub!==name)switchClub(name);
    switchTab('community');
    document.querySelector('[data-seg="acts"]').click();
    const card=[...byId('privateActivityList').querySelectorAll('[data-id]')].find(item=>item.dataset.id===workId);
    if(card){card.scrollIntoView({block:'center'});card.focus({preventScroll:true});}
  }

  byId('classicUpcoming').addEventListener('click',event=>{
    if(event.target.closest('[data-club-capture]')){
      window.facilities.openCapture({group:groupFor(window.curClub)||groups[0]});
      return;
    }
    const button=event.target.closest('[data-classic-event]');
    if(button)showEvent(upcoming[Number(button.dataset.classicEvent)]);
  });
  byId('classicHomeEvent').addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();showEvent(homeEvent);}
  });
  window.classicExtras={openHome:()=>showEvent(homeEvent),refreshClub,refreshDates,pin,openClubRecords,captureGroups};
  refreshClub();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDates();});
  window.setInterval(()=>{if(!document.hidden)refreshDates();},60000);
})();
