// portal-app.jsx — アプリロジック・画面遷移・Google OAuth

// ── SVG アイコン ─────────────────────────────────────────────────────────
const IconGear = ({ size=18, color='#9CA3AF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const IconUser = ({ size=18, color='#9CA3AF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const IconLink = ({ size=15, color='#2D7A4F' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
);

const IconLeaf = ({ size=36, color='white' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>
);

// ── 挨拶文 ──────────────────────────────────────────────────────────────
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'おはようございます';
  if (h < 18) return 'こんにちは';
  return 'こんばんは';
};

// ── Google接続バナー ─────────────────────────────────────────────────────
const ConnectBanner = ({ onConnect }) =>
<div onClick={onConnect} style={{ background: '#E8F5EE', borderRadius: '12px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', cursor: 'pointer' }}>
    <IconLink size={15} color="#2D7A4F" />
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1A5C3A' }}>Googleアカウントに接続</div>
      <div style={{ fontSize: '0.72rem', color: '#4A9A6A', marginTop: '1px' }}>リアルタイムのGmail・カレンダーを表示</div>
    </div>
    <span style={{ fontSize: '0.9rem', color: '#2D7A4F', fontWeight: 600 }}>→</span>
  </div>;


// ── 設定画面 ─────────────────────────────────────────────────────────────
const SetupScreen = ({ onSave, onBack }) => {
  const [clientId, setClientId] = React.useState(() => localStorage.getItem('portal_client_id') || '');
  const origin = window.location.origin;
  const valid = clientId.trim().length > 0;

  const handleSave = () => {
    if (!valid) return;
    localStorage.setItem('portal_client_id', clientId.trim());
    onSave(clientId.trim());
  };

  const steps = [
  'Google Cloud Console でプロジェクトを作成',
  'Gmail API・Calendar API・Tasks API を有効化',
  'OAuth 2.0クライアントID（Webアプリ）を作成',
  `承認済みJSオリジンに「${origin}」を追加`,
  '下のフィールドにクライアントIDを貼り付け'];


  return (
    <div style={{ minHeight: '100vh', background: '#F8FAF9', padding: '0 20px 40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '20px 0 24px' }}>
        <button onClick={onBack} style={{ border: 'none', background: 'none', fontSize: '1.2rem', cursor: 'pointer', padding: '0', lineHeight: 1, color: '#374151' }}>←</button>
        <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#111827' }}>Google 接続設定</span>
      </div>

      <div style={{ background: '#fff', borderRadius: '20px', padding: '22px', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', marginBottom: '14px' }}>
        <p style={{ fontSize: '0.8rem', color: '#6B7280', margin: '0 0 20px', lineHeight: 1.75 }}>
          実際のGmail・カレンダーデータを表示するには、Google Cloud Console で OAuth 2.0クライアントIDを取得してください。
        </p>
        {steps.map((step, i) =>
        <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#E8F5EE', color: '#2D7A4F', fontSize: '0.72rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>{i + 1}</div>
            <span style={{ fontSize: '0.8rem', color: '#374151', lineHeight: 1.6 }}>{step}</span>
          </div>
        )}

        <a href="https://console.cloud.google.com" target="_blank" rel="noreferrer"
        style={{ display: 'inline-block', fontSize: '0.78rem', color: '#2D7A4F', marginBottom: '20px', textDecoration: 'none', borderBottom: '1px solid #4CAF82' }}>
          Google Cloud Console を開く →
        </a>

        <input
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
          placeholder="クライアントID (…apps.googleusercontent.com)"
          style={{ width: '100%', padding: '12px 14px', border: '1.5px solid #E5E7EB', borderRadius: '12px', fontSize: '0.78rem', color: '#111827', outline: 'none', boxSizing: 'border-box', fontFamily: 'monospace', transition: 'border-color 0.2s' }}
          onFocus={(e) => e.target.style.borderColor = '#2D7A4F'}
          onBlur={(e) => e.target.style.borderColor = '#E5E7EB'} />
        

        <button
          onClick={handleSave}
          disabled={!valid}
          style={{ width: '100%', padding: '14px', background: valid ? 'linear-gradient(135deg,#2D7A4F,#48B07A)' : '#E5E7EB', color: valid ? '#fff' : '#9CA3AF', border: 'none', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600, cursor: valid ? 'pointer' : 'not-allowed', marginTop: '12px', fontFamily: 'inherit', transition: 'all 0.2s' }}>
          設定してサインイン →
        </button>
      </div>

      <button onClick={onBack} style={{ width: '100%', background: 'none', border: '1.5px solid #E5E7EB', borderRadius: '12px', padding: '14px', fontSize: '0.875rem', color: '#6B7280', cursor: 'pointer', fontFamily: 'inherit' }}>
        デモモードに戻る
      </button>
    </div>);

};

// ── 認証画面 ─────────────────────────────────────────────────────────────
const AuthScreen = ({ clientId, onAuth, onBack }) => {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const tokenRef = React.useRef(null);

  React.useEffect(() => {
    if (!clientId) return;
    const tryInit = () => {
      if (!window.google?.accounts?.oauth2) {setTimeout(tryInit, 300);return;}
      tokenRef.current = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: [
        'https://www.googleapis.com/auth/gmail.readonly',
        'https://www.googleapis.com/auth/calendar.readonly',
        'https://www.googleapis.com/auth/tasks.readonly',
        'https://www.googleapis.com/auth/userinfo.profile'].
        join(' '),
        callback: (res) => {
          if (res.error) {setError('認証エラー: ' + res.error);setLoading(false);return;}
          const expiry = Date.now() + res.expires_in * 1000;
          localStorage.setItem('portal_access_token', res.access_token);
          localStorage.setItem('portal_token_expiry', String(expiry));
          onAuth(res.access_token);
        }
      });
    };
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.onload = tryInit;
    s.onerror = () => setError('Googleライブラリの読み込みに失敗しました');
    document.head.appendChild(s);
  }, [clientId]);

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAF9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ width: '72px', height: '72px', borderRadius: '20px', background: 'linear-gradient(135deg,#2D7A4F,#48B07A)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}><IconLeaf size={36} color="white" /></div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', margin: '0 0 8px' }}>マイポータル</h1>
      <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: '0 0 40px', textAlign: 'center', lineHeight: 1.7 }}>Googleアカウントでサインインして<br />リアルタイムのデータを表示します</p>

      <button
        onClick={() => {setLoading(true);setError(null);tokenRef.current?.requestAccessToken();}}
        disabled={loading}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', background: '#fff', border: '1.5px solid #E5E7EB', borderRadius: '14px', padding: '14px 24px', fontSize: '0.95rem', fontWeight: 500, color: '#111827', cursor: loading ? 'wait' : 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', fontFamily: 'inherit', width: '100%', maxWidth: '320px', transition: 'box-shadow 0.2s' }}
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)'}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'}>
        
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        {loading ? '認証中…' : 'Googleでサインイン'}
      </button>

      {error &&
      <div style={{ marginTop: '16px', padding: '12px 16px', background: '#FEF2F2', borderRadius: '12px', color: '#991B1B', fontSize: '0.8rem', maxWidth: '320px', textAlign: 'center' }}>
          {error}
        </div>
      }
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#9CA3AF', fontSize: '0.8rem', cursor: 'pointer', marginTop: '24px', fontFamily: 'inherit' }}>← 設定に戻る</button>
    </div>);

};

// ── ダッシュボード ────────────────────────────────────────────────────────
const Dashboard = ({ accessToken, isDemo, onConnectClick, onSignOut, variant, userName }) => {
  const [emails,    setEmails]    = React.useState(null);
  const [calEvents, setCalEvents] = React.useState(null);
  const [tasks,     setTasks]     = React.useState(null);
  const [weather,   setWeather]   = React.useState(null);
  const [location,  setLocation]  = React.useState(null);
  const [userInfo,  setUserInfo]  = React.useState(null);

  // ── 並び替え ─────────────────────────────────────────────────────────
  const [editMode, setEditMode] = React.useState(false);
  const [widgetOrder, setWidgetOrder] = React.useState(() => {
    try {
      const s = localStorage.getItem('portal_widget_order');
      return s ? JSON.parse(s) : ['today', 'week', 'mail', 'tasks'];
    } catch { return ['today', 'week', 'mail', 'tasks']; }
  });
  const dragId  = React.useRef(null);
  const dropId  = React.useRef(null);

  const saveOrder = (next) => {
    localStorage.setItem('portal_widget_order', JSON.stringify(next));
    setWidgetOrder(next);
  };

  const moveWidget = (id, dir) => {
    const next = [...widgetOrder];
    const i = next.indexOf(id), j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    saveOrder(next);
  };

  const onDragStart = (id) => { dragId.current = id; };
  const onDragOver  = (e, id) => { e.preventDefault(); dropId.current = id; };
  const onDrop      = () => {
    const from = dragId.current, to = dropId.current;
    if (!from || from === to) { dragId.current = null; dropId.current = null; return; }
    const next = [...widgetOrder];
    const fi = next.indexOf(from), ti = next.indexOf(to);
    next.splice(fi, 1); next.splice(ti, 0, from);
    saveOrder(next);
    dragId.current = null; dropId.current = null;
  };

  // 天気取得（認証不要 — Open-Meteo）
  React.useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lon } }) => {
        try {
          const [wRes, gRes] = await Promise.all([
          fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`),
          fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=ja`)]
          );
          const wj = await wRes.json();
          const gj = await gRes.json();
          const code = wj.current.weather_code;
          const temp = Math.round(wj.current.temperature_2m);
          setWeather({ ...getWeatherInfo(code), temp });
          const addr = gj.address || {};
          setLocation(addr.city || addr.town || addr.village || addr.county || '');
        } catch {setWeather({ icon: '🌤️', desc: '晴れ', temp: '--' });}
      },
      () => setWeather({ icon: '🌤️', desc: '晴れ', temp: '--' })
    );
  }, []);

  // Google データ取得
  React.useEffect(() => {
    if (!accessToken) return;
    const h = { Authorization: `Bearer ${accessToken}` };

    // ユーザー情報
    fetch('https://www.googleapis.com/oauth2/v2/userinfo', { headers: h }).
    then((r) => r.json()).then(setUserInfo).catch(() => {});

    // Gmail
    fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=5&labelIds=INBOX', { headers: h }).
    then((r) => r.json()).
    then(async (data) => {
      if (!data.messages) return;
      const details = await Promise.all(
        data.messages.map((m) =>
        fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${m.id}?format=metadata&metadataHeaders=From,Subject,Date`, { headers: h }).then((r) => r.json())
        )
      );
      setEmails(details.map((msg) => {
        const hdrs = {};
        (msg.payload?.headers || []).forEach((h) => {hdrs[h.name] = h.value;});
        const raw = hdrs['From'] || '';
        const fromName = raw.replace(/<[^>]+>/g, '').replace(/"/g, '').trim() || raw;
        const d = new Date(hdrs['Date']);
        const isToday = d.toDateString() === new Date().toDateString();
        return {
          id: msg.id, from: fromName, fromShort: fromName.charAt(0).toUpperCase(),
          subject: hdrs['Subject'] || '(件名なし)', preview: msg.snippet || '',
          time: isToday ?
          `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` :
          `${d.getMonth() + 1}/${d.getDate()}`,
          unread: msg.labelIds?.includes('UNREAD') ?? false,
          avatarColor: '#2D7A4F'
        };
      }));
    }).catch(() => {});

    // Google Calendar
    const now = new Date();
    const tMin = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const tMax = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7).toISOString();
    fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${tMin}&timeMax=${tMax}&singleEvents=true&orderBy=startTime&maxResults=20`, { headers: h }).
    then((r) => r.json()).
    then((data) => {
      if (!data.items) return;
      setCalEvents(data.items.map((ev) => {
        const s = new Date(ev.start?.dateTime || ev.start?.date);
        const e = new Date(ev.end?.dateTime || ev.end?.date);
        const ds = `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}-${String(s.getDate()).padStart(2, '0')}`;
        return { id: ev.id, title: ev.summary || '(タイトルなし)', date: ds, startHour: s.getHours(), startMin: s.getMinutes(), duration: Math.round((e - s) / 60000), color: '#4CAF82' };
      }));
    }).catch(() => {});

    // Google Tasks
    fetch('https://tasks.googleapis.com/tasks/v1/lists/@default/tasks?showCompleted=false&maxResults=10', { headers: h }).
    then((r) => r.json()).
    then((data) => {
      if (!data.items) return;
      setTasks(data.items.map((t) => ({
        id: t.id, title: t.title, done: t.status === 'completed', urgent: false,
        due: t.due ? new Date(t.due).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' }) : null
      })));
    }).catch(() => {});
  }, [accessToken]);

  const t = getTheme(variant);
  const displayName = userInfo?.name || userName || '';

  return (
    <div style={{ minHeight: '100vh', background: t.bg, paddingBottom: '48px' }}>
      {/* ヘッダー */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '52px 20px 8px' }}>
        <div>
          <div style={{ fontSize: '0.73rem', color: '#9CA3AF', marginBottom: '1px' }}>{getGreeting()}</div>
          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#111827' }}>
            {displayName || 'マイポータル'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          {editMode ? (
            <button onClick={() => setEditMode(false)} style={{ border: '1.5px solid ' + t.primary, background: t.primaryLight, color: t.primary, borderRadius: '8px', padding: '5px 12px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>完了</button>
          ) : (
            <button onClick={() => setEditMode(true)} style={{ border: 'none', background: 'none', color: '#9CA3AF', fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit', padding: '4px 2px' }}>並び替え</button>
          )}
          {isDemo && <span style={{ fontSize: '0.67rem', background: t.primaryLight, color: t.primary, padding: '3px 8px', borderRadius: '8px', fontWeight: 600 }}>デモ</span>}
          {userInfo?.picture ?
          <img src={userInfo.picture} alt="" title="サインアウト" onClick={onSignOut} style={{ width: '34px', height: '34px', borderRadius: '50%', cursor: 'pointer', border: '2px solid ' + t.primaryLight }} /> :
          <button onClick={isDemo ? onConnectClick : onSignOut} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '6px', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }} title={isDemo ? '設定' : 'サインアウト'} data-comment-anchor="22b5264f6e-button-270-15">{isDemo ? <IconGear size={18} color="#9CA3AF" /> : <IconUser size={18} color="#9CA3AF" />}</button>
          }
        </div>
      </div>

      {/* コンテンツ */}
      <div style={{ padding: '8px 20px 0' }}>
        {isDemo && <ConnectBanner onConnect={onConnectClick} />}
        <ClockHeroWidget variant={variant} weatherData={weather} locationName={location} />

        {widgetOrder.map((id, i) => {
          const widgetMap = {
            today: <CalendarTodayWidget key="today" events={calEvents} variant={variant} />,
            week:  <CalendarWeekWidget  key="week"  events={calEvents} variant={variant} />,
            mail:  <MailWidget          key="mail"  emails={emails}    variant={variant} />,
            tasks: <TasksWidget         key="tasks" tasks={tasks}      variant={variant} />,
          };
          const labels = { today:'今日の予定', week:'週間カレンダー', mail:'受信トレイ', tasks:'タスク' };
          const isFirst = i === 0, isLast = i === widgetOrder.length - 1;
          return (
            <div key={id}
              draggable={editMode}
              onDragStart={() => onDragStart(id)}
              onDragOver={(e) => onDragOver(e, id)}
              onDrop={onDrop}
              style={{ transition: 'opacity 0.15s', opacity: 1 }}
            >
              {editMode && (
                <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px', paddingLeft:'2px', userSelect:'none' }}>
                  <div style={{ color:'#C0C9C4', display:'flex', alignItems:'center', cursor:'grab' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
                      <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                    </svg>
                  </div>
                  <span style={{ fontSize:'0.78rem', fontWeight:500, color:'#374151', flex:1 }}>{labels[id]}</span>
                  <div style={{ display:'flex', gap:'4px' }}>
                    <button onClick={() => moveWidget(id, -1)} disabled={isFirst}
                      style={{ border:'none', background: isFirst ? 'transparent' : t.primaryLight, color: isFirst ? '#D1D5DB' : t.primary, borderRadius:'6px', width:'26px', height:'26px', cursor: isFirst ? 'default' : 'pointer', fontSize:'0.85rem', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'inherit', transition:'all 0.15s' }}>↑</button>
                    <button onClick={() => moveWidget(id,  1)} disabled={isLast}
                      style={{ border:'none', background: isLast  ? 'transparent' : t.primaryLight, color: isLast  ? '#D1D5DB' : t.primary, borderRadius:'6px', width:'26px', height:'26px', cursor: isLast  ? 'default' : 'pointer', fontSize:'0.85rem', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'inherit', transition:'all 0.15s' }}>↓</button>
                  </div>
                </div>
              )}
              {widgetMap[id]}
            </div>
          );
        })}
      </div>
    </div>);

};

// ── メインアプリ ──────────────────────────────────────────────────────────
const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [showTweaks, setShowTweaks] = React.useState(false);

  const [screen, setScreen] = React.useState('dashboard');
  const [clientId, setClientId] = React.useState(() => localStorage.getItem('portal_client_id'));
  const [accessToken, setAccessToken] = React.useState(() => {
    const tok = localStorage.getItem('portal_access_token');
    const exp = localStorage.getItem('portal_token_expiry');
    return tok && exp && Date.now() < parseInt(exp) ? tok : null;
  });

  // 保存済み認証状態を復元
  React.useEffect(() => {
    const saved = localStorage.getItem('portal_client_id');
    const tok = localStorage.getItem('portal_access_token');
    const exp = localStorage.getItem('portal_token_expiry');
    if (saved && saved !== 'DEMO' && tok && exp && Date.now() < parseInt(exp)) {
      setClientId(saved);setAccessToken(tok);setScreen('dashboard');
    } else if (saved && saved !== 'DEMO' && !(tok && exp && Date.now() < parseInt(exp))) {
      setClientId(saved);setScreen('auth');
    }
  }, []);

  // Tweaks プロトコル
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setShowTweaks(true);
      if (e.data?.type === '__deactivate_edit_mode') setShowTweaks(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const handleSetupSave = (id) => {setClientId(id);setScreen('auth');};
  const handleAuth = (token) => {setAccessToken(token);setScreen('dashboard');};
  const handleSignOut = () => {
    ['portal_access_token', 'portal_token_expiry', 'portal_client_id'].forEach((k) => localStorage.removeItem(k));
    setAccessToken(null);setClientId(null);setScreen('dashboard');
  };

  return (
    <>
      {screen === 'dashboard' &&
      <Dashboard
        accessToken={accessToken}
        isDemo={!accessToken}
        onConnectClick={() => setScreen('setup')}
        onSignOut={handleSignOut}
        variant={tweaks.variant}
        userName={tweaks.userName} />

      }
      {screen === 'setup' &&
      <SetupScreen onSave={handleSetupSave} onBack={() => setScreen('dashboard')} />
      }
      {screen === 'auth' &&
      <AuthScreen clientId={clientId} onAuth={handleAuth} onBack={() => setScreen('setup')} />
      }

      {showTweaks &&
      <TweaksPanel onClose={() => {setShowTweaks(false);window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*');}}>
          <TweakSection title="デザインバリエーション">
            <TweakRadio
            label="スタイル"
            value={tweaks.variant}
            options={[{ label: 'さわやか', value: 'fresh' }, { label: 'モダン', value: 'modern' }]}
            onChange={(v) => setTweak('variant', v)} />
          
          </TweakSection>
          <TweakSection title="表示設定">
            <TweakText
            label="表示名"
            value={tweaks.userName}
            onChange={(v) => setTweak('userName', v)} />
          
          </TweakSection>
        </TweaksPanel>
      }
    </>);

};

const portalRoot = ReactDOM.createRoot(document.getElementById('root'));
portalRoot.render(<App />);