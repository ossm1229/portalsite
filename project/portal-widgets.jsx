// portal-widgets.jsx — すべてのウィジェットコンポーネント

// ── 天気コード → アイコン変換 ────────────────────────────────────────────
const getWeatherInfo = (code) => {
  if (code === 0)  return { icon: '☀️', desc: '快晴' };
  if (code <= 2)   return { icon: '🌤️', desc: '晴れ' };
  if (code <= 3)   return { icon: '☁️', desc: '曇り' };
  if (code <= 48)  return { icon: '🌫️', desc: '霧' };
  if (code <= 55)  return { icon: '🌦️', desc: '霧雨' };
  if (code <= 65)  return { icon: '🌧️', desc: '雨' };
  if (code <= 75)  return { icon: '❄️', desc: '雪' };
  if (code <= 82)  return { icon: '🌦️', desc: 'にわか雨' };
  return { icon: '⛈️', desc: '雷雨' };
};

// ── モックデータ ────────────────────────────────────────────────────────
const MOCK_EMAILS = [
  { id:'1', from:'田中 太郎',    fromShort:'田', subject:'来週の会議について',             preview:'お疲れ様です。来週月曜日の定例会議ですが、時間の変更をお願いしたく…', time:'10:23', unread:true,  avatarColor:'#4CAF82' },
  { id:'2', from:'Amazon.co.jp', fromShort:'A', subject:'ご注文の発送通知 #123-4567890',   preview:'ご注文いただいた商品を発送しました。お届け予定日は明日です。',             time:'09:15', unread:true,  avatarColor:'#FF9800' },
  { id:'3', from:'山田 花子',    fromShort:'山', subject:'Re: プロジェクト進捗レポート',    preview:'ご確認ありがとうございます。修正した資料を添付しておりますので…',             time:'昨日',  unread:false, avatarColor:'#9C27B0' },
  { id:'4', from:'GitHub',       fromShort:'G', subject:'[review] feat/new-dashboard #42', preview:'nakamura-dev requested your review on Pull Request #42 in myorg/myrepo',    time:'昨日',  unread:false, avatarColor:'#24292F' },
  { id:'5', from:'Notion',       fromShort:'N', subject:'本日のタスクリマインダー',          preview:'締め切りが近いタスクが3件あります。確認してください。',                       time:'昨日',  unread:false, avatarColor:'#4a4a4a' },
];

const MOCK_TASKS = [
  { id:'1', title:'Q2レポートを提出する',    done:false, due:'今日', urgent:true  },
  { id:'2', title:'ランニング 30分',          done:false, due:'今日', urgent:false },
  { id:'3', title:'Slackメッセージに返信',    done:true,  due:null,   urgent:false },
  { id:'4', title:'請求書の確認・承認',       done:false, due:'明日', urgent:false },
  { id:'5', title:'図書館に本を返す',         done:false, due:'5/25', urgent:false },
];

const buildMockEvents = () => {
  const base = new Date();
  const ds = (offset) => {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };
  return [
    { id:'e1',  date:ds(0),  title:'チームスタンドアップ',  startHour:9,  startMin:0,  duration:30,  color:'#4CAF82' },
    { id:'e2',  date:ds(0),  title:'デザインレビュー',       startHour:11, startMin:0,  duration:60,  color:'#2D7A4F' },
    { id:'e3',  date:ds(0),  title:'1on1 with 田中さん',     startHour:15, startMin:0,  duration:30,  color:'#4CAF82' },
    { id:'e4',  date:ds(0),  title:'週次定例',               startHour:17, startMin:0,  duration:60,  color:'#2D7A4F' },
    { id:'e5',  date:ds(1),  title:'企画MTG',                startHour:10, startMin:0,  duration:60,  color:'#4CAF82' },
    { id:'e6',  date:ds(1),  title:'面談',                   startHour:14, startMin:30, duration:30,  color:'#2D7A4F' },
    { id:'e7',  date:ds(2),  title:'スプリントレビュー',     startHour:10, startMin:0,  duration:90,  color:'#4CAF82' },
    { id:'e8',  date:ds(3),  title:'朝会',                   startHour:9,  startMin:0,  duration:30,  color:'#4CAF82' },
    { id:'e9',  date:ds(3),  title:'ランチMTG',              startHour:12, startMin:0,  duration:60,  color:'#2D7A4F' },
    { id:'e10', date:ds(4),  title:'全社定例',               startHour:16, startMin:0,  duration:60,  color:'#2D7A4F' },
    { id:'e11', date:ds(-1), title:'振り返り',               startHour:11, startMin:0,  duration:60,  color:'#4CAF82' },
    { id:'e12', date:ds(-1), title:'リリース作業',           startHour:15, startMin:0,  duration:120, color:'#2D7A4F' },
  ];
};
const MOCK_EVENTS = buildMockEvents();

// ── テーマ設定 ──────────────────────────────────────────────────────────
const getTheme = (variant) => variant === 'modern' ? {
  bg:             '#F2F7F4',
  cardBg:         '#FFFFFF',
  cardBorder:     'none',
  cardShadow:     '0 4px 24px rgba(0,0,0,0.09)',
  cardRadius:     '20px',
  primary:        '#1A5C3A',
  primaryLight:   '#D8EDE0',
  accent:         '#30A060',
  heroGrad:       'linear-gradient(148deg, #1A5C3A 0%, #2A7050 100%)',
  secSize:        '0.95rem',
  secWeight:      700,
  secTransform:   'none',
  secSpacing:     '0',
  secColor:       '#111827',
} : {
  bg:             '#F8FAF9',
  cardBg:         '#FFFFFF',
  cardBorder:     '1px solid #E2EDE5',
  cardShadow:     '0 2px 8px rgba(0,0,0,0.04)',
  cardRadius:     '16px',
  primary:        '#2D7A4F',
  primaryLight:   '#E8F5EE',
  accent:         '#48B07A',
  heroGrad:       'linear-gradient(135deg, #2D7A4F 0%, #48B07A 100%)',
  secSize:        '0.75rem',
  secWeight:      600,
  secTransform:   'uppercase',
  secSpacing:     '0.07em',
  secColor:       '#2D7A4F',
};

// ── 時計 + 天気 ヒーローウィジェット ───────────────────────────────────
const ClockHeroWidget = ({ variant, weatherData, locationName }) => {
  const [now, setNow] = React.useState(new Date());
  const [tick, setTick] = React.useState(true);
  React.useEffect(() => {
    const id = setInterval(() => { setNow(new Date()); setTick(v => !v); }, 1000);
    return () => clearInterval(id);
  }, []);

  const t = getTheme(variant);
  const days = ['日','月','火','水','木','金','土'];
  const hh = String(now.getHours()).padStart(2,'0');
  const mm = String(now.getMinutes()).padStart(2,'0');

  return (
    <div style={{ background:t.heroGrad, borderRadius:t.cardRadius, padding:'32px 24px 24px', color:'#fff', marginBottom:'16px', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:-50, right:-30,  width:180, height:180, borderRadius:'50%', background:'rgba(255,255,255,0.07)' }} />
      <div style={{ position:'absolute', bottom:-60, right:50, width:120, height:120, borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
      <div style={{ position:'relative', zIndex:1 }}>
        <div style={{ fontSize:'4.2rem', fontWeight:200, letterSpacing:'-3px', lineHeight:1, marginBottom:'6px' }}>
          {hh}<span style={{ opacity: tick ? 1 : 0.2, transition:'opacity 0.12s' }}>:</span>{mm}
        </div>
        <div style={{ fontSize:'0.9rem', opacity:0.85, marginBottom:'16px' }}>
          {now.getFullYear()}年{now.getMonth()+1}月{now.getDate()}日（{days[now.getDay()]}）
        </div>
        {weatherData ? (
          <div style={{ display:'flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.14)', borderRadius:'12px', padding:'9px 14px', fontSize:'0.85rem' }}>
            <span style={{ fontSize:'1.3rem' }}>{weatherData.icon}</span>
            <span style={{ opacity:0.9 }}>{locationName || '現在地'}</span>
            <span style={{ marginLeft:'auto', fontSize:'1.05rem', fontWeight:600 }}>{weatherData.temp}°C</span>
            <span style={{ opacity:0.75 }}>{weatherData.desc}</span>
          </div>
        ) : (
          <div style={{ background:'rgba(255,255,255,0.1)', borderRadius:'12px', padding:'9px 14px', fontSize:'0.8rem', opacity:0.6 }}>天気を取得中…</div>
        )}
      </div>
    </div>
  );
};

// ── セクションヘッダー ───────────────────────────────────────────────────
const SectionHeader = ({ title, actionLabel, onAction, variant }) => {
  const t = getTheme(variant);
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px', paddingLeft:'2px' }}>
      <span style={{ fontSize:t.secSize, fontWeight:t.secWeight, textTransform:t.secTransform, letterSpacing:t.secSpacing, color:t.secColor }}>
        {title}
      </span>
      {actionLabel && (
        <button onClick={onAction} style={{ border:'none', background:'none', fontSize:'0.77rem', color:t.primary, cursor:'pointer', opacity:0.8, fontFamily:'inherit', padding:'2px 4px' }}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

// ── カード ───────────────────────────────────────────────────────────────
const PortalCard = ({ children, variant, style }) => {
  const t = getTheme(variant);
  return (
    <div style={{ background:t.cardBg, borderRadius:t.cardRadius, border:t.cardBorder, boxShadow:t.cardShadow, marginBottom:'16px', overflow:'hidden', ...style }}>
      {children}
    </div>
  );
};

// ── Gmail ウィジェット ───────────────────────────────────────────────────
const MailWidget = ({ emails, variant }) => {
  const items = emails || MOCK_EMAILS;
  const unread = items.filter(e => e.unread).length;
  const [hovered, setHovered] = React.useState(null);
  const t = getTheme(variant);

  return (
    <div>
      <SectionHeader title={`受信トレイ${unread > 0 ? ` (${unread})` : ''}`} actionLabel="Gmailで開く →" onAction={() => window.open('https://mail.google.com','_blank')} variant={variant} />
      <PortalCard variant={variant}>
        {items.map((em, i) => (
          <div key={em.id}
            onMouseEnter={() => setHovered(em.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ display:'flex', alignItems:'flex-start', gap:'12px', padding:'14px 16px', borderBottom: i < items.length-1 ? '1px solid #F3F4F6' : 'none', background: hovered===em.id ? '#F9FAFB' : 'transparent', cursor:'pointer', transition:'background 0.15s' }}>
            <div style={{ width:'38px', height:'38px', borderRadius:'50%', background:em.avatarColor, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:'0.875rem', fontWeight:600, color:'#fff' }}>
              {em.fromShort}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'2px' }}>
                <span style={{ fontSize:'0.875rem', fontWeight:em.unread?600:400, color:'#111827', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:'180px' }}>{em.from}</span>
                <span style={{ fontSize:'0.72rem', color:'#9CA3AF', flexShrink:0, marginLeft:'8px' }}>{em.time}</span>
              </div>
              <div style={{ fontSize:'0.8rem', fontWeight:em.unread?500:400, color:em.unread?'#111827':'#6B7280', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', marginBottom:'2px' }}>{em.subject}</div>
              <div style={{ fontSize:'0.72rem', color:'#9CA3AF', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{em.preview}</div>
            </div>
            {em.unread && <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:t.primary, flexShrink:0, marginTop:'8px' }} />}
          </div>
        ))}
      </PortalCard>
    </div>
  );
};

// ── 今日の予定ウィジェット ───────────────────────────────────────────────
const CalendarTodayWidget = ({ events, variant }) => {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const items = (events || MOCK_EVENTS)
    .filter(e => e.date === todayStr)
    .sort((a,b) => (a.startHour*60+a.startMin) - (b.startHour*60+b.startMin));
  const nowMins = today.getHours()*60 + today.getMinutes();

  return (
    <div>
      <SectionHeader title="今日の予定" actionLabel="カレンダーで開く →" onAction={() => window.open('https://calendar.google.com','_blank')} variant={variant} />
      <PortalCard variant={variant}>
        {items.length === 0
          ? <div style={{ padding:'24px 16px', textAlign:'center', color:'#9CA3AF', fontSize:'0.875rem' }}>今日の予定はありません 🎉</div>
          : items.map((ev, i) => {
              const evMins = ev.startHour*60+ev.startMin;
              const isPast = evMins + ev.duration < nowMins;
              const isNow  = evMins <= nowMins && nowMins < evMins + ev.duration;
              return (
                <div key={ev.id} style={{ display:'flex', alignItems:'flex-start', gap:'12px', padding:'12px 16px', borderBottom: i < items.length-1 ? '1px solid #F3F4F6' : 'none', opacity: isPast ? 0.4 : 1 }}>
                  <span style={{ fontSize:'0.75rem', color:'#6B7280', minWidth:'40px', fontWeight:500, paddingTop:'2px' }}>
                    {String(ev.startHour).padStart(2,'0')}:{String(ev.startMin).padStart(2,'0')}
                  </span>
                  <div style={{ width:'3px', borderRadius:'2px', background: isPast ? '#E5E7EB' : ev.color, alignSelf:'stretch', flexShrink:0 }} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:'0.875rem', fontWeight:isNow?600:400, color:isNow?'#111827':'#374151' }}>{ev.title}</div>
                    <div style={{ fontSize:'0.72rem', color:'#9CA3AF' }}>{ev.duration}分</div>
                  </div>
                  {isNow && <span style={{ background:ev.color+'22', color:ev.color, fontSize:'0.68rem', fontWeight:700, padding:'2px 8px', borderRadius:'10px', alignSelf:'center', flexShrink:0 }}>進行中</span>}
                </div>
              );
            })
        }
      </PortalCard>
    </div>
  );
};

// ── 週間カレンダーウィジェット ──────────────────────────────────────────
const CalendarWeekWidget = ({ events, variant }) => {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const dow = today.getDay();
  const mondayOffset = dow === 0 ? -6 : 1 - dow;
  const weekDays = Array.from({length:7}, (_,i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + mondayOffset + i);
    return d;
  });
  const labels = ['月','火','水','木','金','土','日'];
  const allEvents = events || MOCK_EVENTS;

  const eventsOn = (d) => {
    const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    return allEvents.filter(e => e.date === ds);
  };
  const t = getTheme(variant);

  return (
    <div>
      <SectionHeader title="週間カレンダー" variant={variant} />
      <PortalCard variant={variant} style={{ padding:'16px 10px' }}>
        <div style={{ display:'flex', gap:'2px' }}>
          {weekDays.map((d, i) => {
            const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
            const isToday = ds === todayStr;
            const evs = eventsOn(d);
            const isSat = i===5, isSun = i===6;
            return (
              <div key={i} style={{ flex:1, textAlign:'center' }}>
                <div style={{ fontSize:'0.67rem', fontWeight:500, color: isSun?'#EF4444':isSat?'#3B82F6':'#6B7280', marginBottom:'6px' }}>{labels[i]}</div>
                <div style={{ width:'30px', height:'30px', borderRadius:'50%', background: isToday ? t.primary : 'transparent', color: isToday ? '#fff' : (isSun?'#EF4444':isSat?'#3B82F6':'#111827'), fontSize:'0.78rem', fontWeight:isToday?600:400, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 8px' }}>
                  {d.getDate()}
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:'3px', alignItems:'center' }}>
                  {evs.slice(0,3).map((ev,j) => (
                    <div key={j} style={{ width:'80%', maxWidth:'32px', height:'4px', borderRadius:'2px', background:ev.color, opacity:0.85 }} />
                  ))}
                  {evs.length > 3 && <span style={{ fontSize:'0.58rem', color:'#9CA3AF' }}>+{evs.length-3}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </PortalCard>
    </div>
  );
};

// ── タスクアイテム ───────────────────────────────────────────────────────
const TaskItem = ({ task, onToggle, isLast }) => (
  <div onClick={onToggle} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'12px 16px', borderBottom:isLast?'none':'1px solid #F3F4F6', cursor:'pointer' }}>
    <div style={{ width:'20px', height:'20px', borderRadius:'50%', border:task.done?'none':'2px solid #D1D5DB', background:task.done?'#2D7A4F':'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all 0.2s' }}>
      {task.done && <span style={{ color:'#fff', fontSize:'0.6rem', fontWeight:700 }}>✓</span>}
    </div>
    <div style={{ flex:1 }}>
      <div style={{ fontSize:'0.875rem', color:task.done?'#9CA3AF':'#111827', textDecoration:task.done?'line-through':'none', transition:'color 0.2s' }}>{task.title}</div>
      {task.due && !task.done && <div style={{ fontSize:'0.7rem', color:task.urgent?'#EF4444':'#9CA3AF', marginTop:'2px' }}>{task.due}</div>}
    </div>
    {task.urgent && !task.done && <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#EF4444', flexShrink:0 }} />}
  </div>
);

// ── タスクウィジェット ───────────────────────────────────────────────────
const TasksWidget = ({ tasks: initialTasks, variant }) => {
  const [tasks, setTasks] = React.useState(initialTasks || MOCK_TASKS);
  const [adding, setAdding] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState('');
  React.useEffect(() => { if (initialTasks) setTasks(initialTasks); }, [initialTasks]);

  const toggle = (id) => setTasks(prev => prev.map(t => t.id===id ? {...t, done:!t.done} : t));
  const addTask = () => {
    if (!newTitle.trim()) return;
    setTasks(prev => [...prev, { id:Date.now().toString(), title:newTitle.trim(), done:false, due:null, urgent:false }]);
    setNewTitle(''); setAdding(false);
  };

  const pending = tasks.filter(t => !t.done);
  const done    = tasks.filter(t =>  t.done);

  return (
    <div>
      <SectionHeader title={`タスク (${pending.length}件)`} actionLabel="＋ 追加" onAction={() => setAdding(true)} variant={variant} />
      <PortalCard variant={variant}>
        {adding && (
          <div style={{ display:'flex', gap:'8px', padding:'12px 16px', borderBottom:'1px solid #F3F4F6' }}>
            <input autoFocus value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onKeyDown={e => { if(e.key==='Enter') addTask(); if(e.key==='Escape') setAdding(false); }}
              placeholder="新しいタスクを入力…"
              style={{ flex:1, border:'none', outline:'none', fontSize:'0.875rem', color:'#111827', background:'transparent', fontFamily:'inherit' }} />
            <button onClick={addTask} style={{ border:'none', background:'#2D7A4F', color:'#fff', borderRadius:'8px', padding:'4px 12px', fontSize:'0.8rem', cursor:'pointer', fontFamily:'inherit' }}>追加</button>
          </div>
        )}
        {pending.map((t,i) => <TaskItem key={t.id} task={t} onToggle={() => toggle(t.id)} isLast={i===pending.length-1 && done.length===0} />)}
        {done.length > 0 && (
          <>
            <div style={{ padding:'8px 16px 4px', fontSize:'0.67rem', color:'#9CA3AF', letterSpacing:'0.06em', textTransform:'uppercase', borderTop:pending.length>0?'1px solid #F3F4F6':'none' }}>完了</div>
            {done.map((t,i) => <TaskItem key={t.id} task={t} onToggle={() => toggle(t.id)} isLast={i===done.length-1} />)}
          </>
        )}
        {tasks.length === 0 && <div style={{ padding:'24px', textAlign:'center', color:'#9CA3AF', fontSize:'0.875rem' }}>タスクはありません 🎉</div>}
      </PortalCard>
    </div>
  );
};

// ── window へエクスポート ───────────────────────────────────────────────
Object.assign(window, {
  getWeatherInfo, getTheme,
  MOCK_EMAILS, MOCK_EVENTS, MOCK_TASKS,
  ClockHeroWidget, SectionHeader, PortalCard,
  MailWidget, CalendarTodayWidget, CalendarWeekWidget,
  TaskItem, TasksWidget,
});
