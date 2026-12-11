(()=>{
const data=[
['01 / STRATEGY','世界观与核心叙事','城市有边界，热爱无边界。','kv','城市即服务器；竞技与玩家探索双主线，最终汇聚 ALL ON。',['预加载','城市上线','跨城组队','共同解锁','持续在线']],
['02 / CITY IP','六城文化与战队IP','让城市文化成为玩法。','cities','广州连接、成都创造、北京策略、重庆探索、佛山反应、上海表现。战队邀约及IP授权均待确认。',['广州','成都','北京','重庆','佛山','上海']],
['03 / BATTLE ON','城市邀请赛','竞技荣耀独立于玩家能量。','arena','拟邀六城战队，线上两组三队单循环 BO3（六场）；DAY 1 开幕、创意表演赛与娱乐秀，DAY 2 两场 BO5 半决赛，DAY 3 BO7 决赛。具体晋级规则待赛事方审核。',['线上预选','六城出征','半决赛 BO5','总决赛 BO7']],
['04 / QUEST ON','沉浸式游园','现实世界，今日开放探索。','venue','六城副本、NPC、隐藏剧情、限时事件与共同任务；分时预约与轻量替代任务控制排队。',['登录','探索','协作','共创']],
['05 / PLAYER ON','人物与粉丝互动','赛场之外，也有主场。','player-board','CITY SWAP 六期微综艺、另一份简历、主场来信、主场会客厅、限定队友。参赛选手竞技优先，互动另行授权。',['城市交换','跨界技能','来信','访谈','限定队友']],
['06 / STAGE ON','原创舞台演出','同一舞台，四种世界。','show','8分钟启动秀、6分钟现实连招、8分钟城市声音、即兴喜剧、4分钟赛前影像、12/6/3分钟闭幕版本。',['开幕','竞技','综艺','颁奖','闭幕']],
['07 / LIVE ON','虎牙平台联动','不在现场，也在主场。','broadcast','官方主直播间＋云游园、人物、娱乐分频道；主播城市身份、直播间投票与跨城协作均需平台授权。',['预热','直播','有效互动','回访']],
['08 / ALL ON','六城共同解锁','每一份贡献都留下痕迹。','loop','探索、协作、创作、参与四类能量；不以消费或比赛结果改变能量。第七封信汇聚真实授权作品，未达标也如实展示。',['任务核验','共创审核','数据锁定','闭幕呈现']],
['09 / DESIGN ON','原创视觉与空间','从概念到空间。','merch','橙黑品牌、六城专属色与四种视觉语言。场馆、物料、人物及节目图为AI辅助概念，不是施工图。',['品牌','空间','人物','物料','直播']],
['10 / BUSINESS ON','商业合作与完整执行','让合作成为体验的一部分。','commercial-concept','四级赞助权益、六项专项招商、采购工作包预算及执行附件。收入与资源置换独立核算。',['招商','签约','制作','验收','复盘']]];
const el=id=>document.getElementById(id);
el('toc').innerHTML=data.map((x,i)=>`<a href="#chapter${i}">${x[0]}</a>`).join('');
el('chapters').innerHTML=data.map((x,i)=>`<article class="pitch-chapter" id="chapter${i}"><div class="pitch-copy"><div class="eyebrow">${x[0]}</div><h3>${x[1]}</h3><h4>${x[2]}</h4><p>${x[4]}</p><div class="pitch-flow">${x[5].map((a,j)=>`<span><small>${String(j+1).padStart(2,'0')}</small>${a}</span>`).join('')}</div></div><a class="pitch-image" href="visuals/${x[3]}.webp" target="_blank" rel="noopener"><img src="visuals/${x[3]}.webp" loading="lazy" alt="${x[1]}概念图"><small>AI辅助概念视觉 / 点击查看 ↗</small></a></article>`).join('');
const costs=[['赛事及战队',120],['舞台技术',110],['游园装置',100],['艺人及节目',100],['场馆',70],['直播影像',65],['宣传运营',45],['人员后勤',45],['物料其他',30],['安全保险',25],['赛事增量净成本',24]];
const fmt=n=>n.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
el('pitchCosts').innerHTML=costs.map(x=>`<div class="pitch-bar"><span>${x[0]}</span><i style="--w:${x[1]/120*100}%"></i><b>${x[1]}</b></div>`).join('');
function update(){const s=+el('pitchSponsor').value,t=+el('pitchTickets').value,p=+el('pitchPrice').value,r=+el('pitchReserve').value;const cost=734*(1+r/100),rev=s+t*p/10000+60;el('pitchCost').textContent=fmt(cost);el('pitchRevenue').textContent=fmt(rev);el('pitchGap').textContent=fmt(rev-cost);el('pitchGap').style.color=rev>=cost?'#75c99a':'#ff9870';el('pitchBreak').textContent=fmt(Math.max(0,cost-t*p/10000-60));el('pitchCover').style.width=Math.min(100,rev/cost*100)+'%';el('pitchCoverage').textContent=(rev/cost*100).toFixed(1)+'%';}
['pitchSponsor','pitchTickets','pitchPrice','pitchReserve'].forEach(k=>el(k).addEventListener('input',update));update();
})();
