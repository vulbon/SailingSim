(function () {
'use strict';
// ---------------- 介面文字（繁體中文／English） ----------------
// 預設依瀏覽器語言：中文環境用中文，其他用英文；選擇會記在瀏覽器裡
const STR = {
  zh: {
    'app.title': '臺灣帆船航行模擬', 'app.sub': 'Taiwan Sailing Simulator',
    'h.mission': '選擇任務', 'h.boat': '選擇船型', 'h.sea': '選擇海況', 'how': '怎麼開船',
    'how.1': '<b>舵</b>決定船頭方向，按住越久打得越多；船要有速度，舵才有效。',
    'how.2': '<b>帆索</b>控制帆能張開多大：帆抖動就收緊，帆失速就放鬆。',
    'how.3': '船無法正對風前進，目標在上風處時要「之」字形搶風。傳統邊架艇大約只能開到離風 60° 左右。',
    'how.4': '<b>水翼船</b>飛不飛得起來看當下的風和浪：船速到約 11–16 節才有足夠升力。↑ / ↓ 或 Q / E（以及螢幕 ▼▲）調整飛行高度；浪大時飛低一點，免得水翼破水。',
    'how.5': '<b>手把</b>：左搖桿轉舵、右搖桿轉動視角、L2 / R2 收放帆索、L1 / R1 或十字鍵 ▲ / ▼ 調整飛行高度（也可在「手把設定」對調／自訂，支援類比壓感）、A 切換自動調帆開關、X 切換視角、Y 切換地圖範圍。iOS 若剛開頁或從背景回來沒反應，點一下畫面再按手把任一鍵即可抓回連線。',
    'b.start': '揚帆出發', 'b.resume': '繼續航行', 'b.restart': '重新開始', 'b.menu': '回主選單', 'b.again': '再航一次', 'b.endMenu': '換個任務', 'b.free': '繼續自由航行',
    'b.perfOn': '顯示效能資訊', 'b.perfOff': '隱藏效能資訊', 'b.lang': 'English', 'menu': '選單',
    'q.auto': '畫質：自動', 'q.native': (n) => `畫質：最高（原生 ${n}×）`, 'q.x2': '畫質：固定 2×', 'q.eco': '畫質：省電（1.5×）',
    'hud.weather': '天氣<small>Weather</small>', 'hud.wave': '浪高<small>Wave height</small>', 'hud.windDir': '風向<small>Wind direction</small>',
    'hud.windSpd': '風速<small>Wind speed</small>', 'hud.speed': '船速<small>Boat speed</small>',
    'hud.remain': '剩餘時間<small>Remaining time</small>', 'hud.elapsed': '航行時間<small>Elapsed time</small>',
    'hud.twa': '航行風角<small>True wind angle</small>', 'chip.trim': '帆況', 'chip.heel': '橫傾', 'chip.ride': '水翼',
    'c.left': '左舵', 'c.right': '右舵', 'c.rudder': '舵角', 'c.rudderKeys': 'A / D 或 ← →', 'c.sheet': '帆索 Sheet', 'c.in': '收緊', 'c.out': '放鬆',
    'c.keys': 'W / S 或 ↑ ↓ 調整　綠框為建議角度', 'c.keysFoil': 'W / S 調帆・↑ ↓ 或 Q / E 調高度　綠框為建議角度', 'c.ride': '目標高度', 'c.auto': '自動調帆', 'cam.chase': '視角：船尾', 'cam.deck': '視角：甲板',
    'a.menu': '選單：暫停、重新開始、回主選單', 'a.map': '點擊切換地圖範圍', 'a.left': '向左轉舵', 'a.right': '向右轉舵', 'a.sheet': '帆索角度', 'a.ideal': '建議角度',
    'a.rideDn': '降低飛行高度', 'a.rideUp': '提高飛行高度', 'a.scene': '3D 帆船航行場景',
    'boat.outrigger': '邊架艇', 'boat.outrigger.d': '南島語族傳統帆船・7 m・蟹爪帆',
    'boat.foiler': '水翼雙體船', 'boat.foiler.d': '參考 SailGP F50・15 m・可以「飛」',
    'boat.foiler2': '極速水翼船', 'boat.foiler2.d': '記錄挑戰型・更快、更敏感',
    'sea.calm': '平穩', 'sea.moderate': '和風', 'sea.rough': '大浪', 'sea.storm': '暴風雨', 'sea.harbor': '港灣強風',
    'sea.detail': (w, h) => `風 ${w} m/s・浪 ${h} m`, 'sea.storm.x': '・雷雨', 'sea.harbor.x': '・風域短',
    'dir': ['北', '東北', '東', '東南', '南', '西南', '西', '西北'], 'wind.from': (zh, en) => `${zh}風 ${en}`,
    'stbd': ' 右舷', 'port': ' 左舷', 'next': (n, d) => `下一站 ${n}・${d}`, 'followCoach': '依照上方指示操作', 'freeSail': '自由航行',
    'trim.irons': '逆風區', 'trim.depower': '洩力中，避免翻船', 'trim.luff': '帆在抖動，收緊帆索', 'trim.stall': '帆失速，放鬆帆索',
    'trim.pinch': '太靠近風向，往下風轉', 'trim.good': '帆形良好',
    'ride.fly': (h) => `飛行中 ${h} m`, 'ride.takeoff': (p) => `起飛中 ${p}%`, 'ride.hull': (k) => `船身在水中・約 ${k} 節起飛`,
    'bn.capsize': ['翻船了！', '船身傾斜太久，被風壓倒了'], 'bn.heel': ['傾斜過大，快要翻船！', '立刻放鬆帆索讓帆洩風，或把船頭轉向上風一點'],
    'bn.aground': ['擱淺了！', '轉舵離開淺灘，讓風把船帶出去'], 'bn.crash': ['落水！', '水翼破出水面失去升力，船身砸回海面。在大浪裡把飛行高度調低一點'],
    'bn.irons': ['船頭正對著風', '帆無法產生推力。用舵把船頭轉離風向約 60° 以上'],
    't.start': '揚帆出發', 't.first': (n) => `前往第一站：${n}`, 't.passed': (n) => `通過${n}`, 't.nextStop': (n) => `下一站：${n}`,
    't.done': (n) => `完成：${n}`, 't.nextStep': (n) => `下一步：${n}`, 't.tack': '搶風成功', 't.tacks': (n) => `已換舷 ${n} 次`,
    't.free': '自由航行', 't.freeSub': '不計時，盡情探索', 'step': (i, n) => `第 ${i} / ${n} 步`,
    'end.capsize': '翻船了', 'end.capsizeEn': 'Capsized', 'end.timeout': '時間到', 'end.timeoutEn': 'Out of time',
    'end.capsizeText': '陣風把船壓翻了。強風時要在船身開始大幅傾斜前就放鬆帆索讓帆洩風，或把船頭稍微轉向上風減少受力。「自動調帆」也會在傾斜過大時自動放帆。',
    'end.timeoutText': (n, km) => `距離${n}還有約 ${km} 公里。試試讓帆索貼近綠框建議角度，並避免直接頂風。`,
    'st.time': '用時', 'st.top': '最高船速', 'st.dist': '航程（實際比例）', 'st.first': ['紀錄', '首次完成'], 'st.newRec': (s) => ['新紀錄', `快 ${s} 秒`], 'st.best': '最佳紀錄',
    'meta.limit': (m) => `限時 ${m} 分鐘`, 'meta.course': (k) => `航程約 ${k} 公里`,
    'h.opp': '電腦對手', 'opp.0': '無', 'opp.1': '1 艘', 'opp.3': '3 艘', 'opp.0.d': '自己練習', 'opp.1.d': '一對一', 'opp.3.d': '小船隊',
    'chip.rank': '名次', 'rank.n': (a, b) => `${a} / ${b}`, 'res.title': '成績', 'res.you': '你', 'res.rival': (i) => `對手 ${i}`, 'res.dnf': '翻船', 'res.racing': (k) => `還差 ${k} km`, 'meta.best': (t) => `這個海況與船型的最佳紀錄 ${t}`, 'meta.none': '還沒有紀錄',
    'orient': '手機橫向握持，畫面更寬廣', 'map.radius': (k) => `半徑 ${k} km`, 'perf.auto': ' 自動',
    'err.three': '3D 函式庫載入失敗，請檢查網路後重新整理頁面。', 'err.webgl': '這個瀏覽器無法啟用 WebGL，請改用較新的瀏覽器。',
    'm.lesson.name': '帆船教室', 'm.lesson.tag': '新手入門',
    'm.lesson.desc': '一步一步學會開帆船：先讓船動起來、找出最佳帆角，再練習順風、搶風和橫風回航。每一步都有提示。',
    'm.lesson.win': ['結業！', 'Course complete', '你已經學會調帆、順風和搶風。接下來試試繞標賽，或挑戰臺灣玉之路。'],
    'm.race.name': '迎風繞標賽', 'm.race.tag': '計時賽',
    'm.race.desc': '經典帆船賽航線：上風標設在正上風，要靠之字形搶風繞過去，再順風衝回終點。賽道長度依船型調整。',
    'm.race.win': ['衝線！', 'Finished', '上風段靠搶風角度，下風段靠放帆與順浪。再跑一次，看能不能刷新紀錄。'],
    'm.green.name': '環繞綠島', 'm.green.tag': '計時賽',
    'm.green.desc': '順時針繞綠島一圈：從西北角出發，依序經過東北、東南、西南三顆浮標，再回到西北角。一圈會遇到迎風、橫風和順風。',
    'm.green.win': ['環島完成', 'Island rounded', '繞島時風從各個角度吹來，每一段都要重新調帆。'],
    'm.jade.name': '臺灣玉之路', 'm.jade.tag': '限時運送',
    'm.jade.desc': '約三千年前，卑南文化的居民把花蓮豐田的臺灣玉渡海運往鄰近島嶼。古代的船很難逆風，航海者會等待合適的季風：趁東北季風從臺東出發，經綠島西南側，限時把玉料送到蘭嶼。',
    'm.jade.win': ['抵達蘭嶼', 'Arrived at Orchid Island', '臺灣玉平安送達。蘭嶼、巴丹群島到呂宋出土的玉器，許多正是這樣一段段渡海帶過去的。'],
    'm.strait.name': '黑水溝橫渡', 'm.strait.tag': '跨海航行',
    'm.strait.desc': '臺灣海峽的澎湖水道水深流急，古時被稱為「黑水溝」。從嘉義布袋外海出發，橫渡到澎湖馬公。東北季風從右側吹來，是一段漫長的橫風航程。',
    'm.strait.win': ['抵達澎湖', 'Arrived at Penghu', '你橫渡了黑水溝。早年的移民與商船，就是在這片海上冒險往返臺灣與澎湖。'],
    'm.sprint.name': '橫風衝刺', 'm.sprint.tag': '極速挑戰',
    'm.sprint.desc': '一條橫風直線賽道，風從側面吹來，是帆船最快的航向。從靜止起步，看你多快衝過終點。水翼船能在這裡飛起來，賽道也會拉長。',
    'm.sprint.win': ['衝線！', 'Finished', '橫風時視風會隨船速往前移，船越快，帆就要收得越緊。'],
    'm.free.name': '自由航行', 'm.free.tag': '不計時',
    'm.free.desc': '沒有任務也沒有時間限制。從臺東外海出發，可以一路開到綠島、蘭嶼、小琉球、澎湖，或繞臺灣一圈。點小地圖可以切到全臺範圍。',
    'l.1.t': '讓船動起來', 'l.1.x': '船頭已經擺在橫風方向。拖動右下角的帆索滑桿（或按 W / S），把白色圓鈕移到綠框上，帆吃到風船就會前進。',
    'l.2.t': '找出最佳帆角', 'l.2.x': '把帆索放鬆到帆開始抖動，再慢慢收緊到剛好不抖。帆面上紅綠兩色的風信帶都平順往後飄，就是最有效率的角度。讓「帆況」維持「帆形良好」4 秒。',
    'l.3.t': '轉向下風', 'l.3.x': '前往紅色浮標。把船頭轉離風向時，帆索要跟著放鬆；風從船後方吹來時，帆幾乎要整個張開。',
    'l.4.t': '迎風搶風', 'l.4.x': '下一顆浮標在正上風，船無法直接開過去。先往一側偏離風向約 60° 前進，再把船頭轉過風、換到另一舷，走「之」字形。轉向前先保持速度，舵才轉得過去。',
    'l.5.t': '橫風回航', 'l.5.x': '最後一段讓風從船的正側面吹來。橫風通常是最快的航向，試著把船速衝到最快，然後抵達綠色終點浮標。',
    'gp.title': '手把設定', 'gp.mapBtn': '手把設定', 'gp.swapShoulder': '對調 L1/R1 ↔ L2/R2', 'gp.reset': '恢復預設', 'gp.detect': '重新偵測', 'gp.done': '完成',
    'gp.note': '所有按鍵皆會讀取類比壓感（0%–100%）。點右側按鍵後，按一下手把按鍵或推一下搖桿即可重新對應。',
    'gp.connected': (n) => `手把已連線：${n}`, 'gp.connectedShort': '手把已連線',
    'gp.waitIos': '未偵測到手把（iOS 請先按手把任一鍵喚醒）', 'gp.wait': '未偵測到手把（按手把任一鍵自動連線）',
    'gp.reconnected': '手把已重新連線', 'gp.disconnected': '手把已斷線',
    'gp.promptTitle': '請喚醒手把連線', 'gp.promptDiscTitle': '手把連線已中斷',
    'gp.promptSteps': '從背景切換回瀏覽器時，iOS Safari 會暫停手把訊號：\n1. 先點一下畫面（或點下方「重新取得焦點」）\n2. 再按手把任意按鍵或撥動搖桿，即可抓回連線\n若仍無反應：重開手把電源或檢查「設定 › 藍牙」。',
    'gp.wakeBtn': '重新取得焦點', 'gp.wakeRefocused': '焦點已恢復，請按手把任一鍵', 'gp.dismissBtn': '改用觸控',
    'gp.listen': '請按手把按鍵 / 搖桿…', 'gp.liveIdle': '移動搖桿或輕按 L1 / R1 / L2 / R2 查看即時類比數值',
    'gp.liveNone': '尚未抓到手把：請先按手把任意鍵（iOS 請先確認藍牙已配對並點一下此頁）',
    'gp.a.steerLeft': '向左轉舵', 'gp.a.steerRight': '向右轉舵', 'gp.a.sheetIn': '收緊帆索（支援類比）', 'gp.a.sheetOut': '放鬆帆索（支援類比）',
    'gp.a.rideDown': '降低飛行高度（支援類比）', 'gp.a.rideUp': '提高飛行高度（支援類比）', 'gp.a.autoTrim': '自動調帆', 'gp.a.cam': '切換視角',
    'gp.a.mapRange': '切換地圖範圍', 'gp.a.pause': '選單／暫停',
    'prev.full': '全螢幕預覽', 'prev.menu': '顯示選單', 'prev.hint': '拖曳旋轉・縮放',
    'prev.opp0': '無對手', 'prev.oppN': (n) => `${n} 艘對手`,
    'opp.soloNote': '此任務出發時無電腦對手（選單仍可即時預覽船隊）'
  },
  en: {
    'app.title': 'Taiwan Sailing Simulator', 'app.sub': 'East Coast · Green Island · Orchid Island · Penghu',
    'h.mission': 'Mission', 'h.boat': 'Boat', 'h.sea': 'Conditions', 'how': 'How to sail',
    'how.1': 'The <b>rudder</b> steers. Hold longer for more helm. It only bites when the boat is moving.',
    'how.2': 'The <b>sheet</b> sets how far the sail can swing out: sheet in if it flutters, ease out if it stalls.',
    'how.3': 'No boat can sail straight into the wind. To reach a mark upwind, zigzag (tack). A traditional outrigger points only about 60° off the wind.',
    'how.4': 'Whether a <b>foiler</b> flies depends on the wind and waves: it needs about 11–16 knots of boat speed. ↑ / ↓ or Q / E (or ▼▲ on screen) set ride height; fly lower in waves so the foil doesn’t break the surface.',
    'how.5': '<b>Gamepad</b>: Left stick steers, right stick orbits camera, L2 / R2 trim sheet, L1 / R1 or D-pad ▲ / ▼ adjust ride height (with full analog pressure support and remapping in Controller Setup), A toggles Auto trim, X switches view, Y changes map range. On iOS, press any controller button after opening or returning to the page to wake it.',
    'b.start': 'Set sail', 'b.resume': 'Resume', 'b.restart': 'Restart', 'b.menu': 'Main menu', 'b.again': 'Sail again', 'b.endMenu': 'Change mission', 'b.free': 'Keep sailing freely',
    'b.perfOn': 'Show performance', 'b.perfOff': 'Hide performance', 'b.lang': '中文', 'menu': 'Menu',
    'q.auto': 'Quality: auto', 'q.native': (n) => `Quality: max (native ${n}×)`, 'q.x2': 'Quality: fixed 2×', 'q.eco': 'Quality: battery saver (1.5×)',
    'hud.weather': 'Weather', 'hud.wave': 'Waves', 'hud.windDir': 'Wind dir', 'hud.windSpd': 'Wind', 'hud.speed': 'Speed',
    'hud.remain': 'Time left', 'hud.elapsed': 'Elapsed', 'hud.twa': 'True wind angle', 'chip.trim': 'Sail', 'chip.heel': 'Heel', 'chip.ride': 'Foils',
    'c.left': 'Port', 'c.right': 'Stbd', 'c.rudder': 'Rudder', 'c.rudderKeys': 'A / D or ← →', 'c.sheet': 'Sheet', 'c.in': 'In', 'c.out': 'Out',
    'c.keys': 'W / S or ↑ ↓ · green box = suggested', 'c.keysFoil': 'W / S sheet · ↑ ↓ or Q / E ride height', 'c.ride': 'Ride', 'c.auto': 'Auto trim', 'cam.chase': 'View: chase', 'cam.deck': 'View: deck',
    'a.menu': 'Menu: pause, restart, main menu', 'a.map': 'Tap to change map range', 'a.left': 'Steer to port', 'a.right': 'Steer to starboard', 'a.sheet': 'Sheet angle', 'a.ideal': 'Suggested angle',
    'a.rideDn': 'Lower ride height', 'a.rideUp': 'Raise ride height', 'a.scene': '3D sailing scene',
    'boat.outrigger': 'Outrigger canoe', 'boat.outrigger.d': 'Austronesian tradition · 7 m · crab-claw sail',
    'boat.foiler': 'Foiling catamaran', 'boat.foiler.d': 'Like a SailGP F50 · 15 m · it flies',
    'boat.foiler2': 'Speed foiler', 'boat.foiler2.d': 'Record-attempt setup · faster, twitchier',
    'sea.calm': 'Calm', 'sea.moderate': 'Moderate', 'sea.rough': 'Rough', 'sea.storm': 'Storm', 'sea.harbor': 'Gusty bay',
    'sea.detail': (w, h) => `Wind ${w} m/s · Waves ${h} m`, 'sea.storm.x': ' · thunder', 'sea.harbor.x': ' · short fetch',
    'dir': ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], 'wind.from': (zh, en) => `from ${en}`,
    'stbd': ' stbd', 'port': ' port', 'next': (n, d) => `Next: ${n} · ${d}`, 'followCoach': 'Follow the coach above', 'freeSail': 'Free sail',
    'trim.irons': 'In irons', 'trim.depower': 'Depowering to stay upright', 'trim.luff': 'Luffing – sheet in', 'trim.stall': 'Stalled – ease out',
    'trim.pinch': 'Too close to the wind – bear away', 'trim.good': 'Well trimmed',
    'ride.fly': (h) => `Flying ${h} m`, 'ride.takeoff': (p) => `Taking off ${p}%`, 'ride.hull': (k) => `Hulls in water · lifts off ≈${k} kn`,
    'bn.capsize': ['Capsized!', 'The boat heeled too far for too long'], 'bn.heel': ['Heeling hard – about to capsize!', 'Ease the sheet now to spill wind, or head up a little'],
    'bn.aground': ['Aground!', 'Steer away from the shallows and let the wind carry you off'], 'bn.crash': ['Splashdown!', 'The foil broke the surface and lost lift. Fly lower in big waves'],
    'bn.irons': ['Head to wind', 'The sail can’t drive the boat. Steer at least 60° away from the wind'],
    't.start': 'Set sail', 't.first': (n) => `First mark: ${n}`, 't.passed': (n) => `Passed ${n}`, 't.nextStop': (n) => `Next: ${n}`,
    't.done': (n) => `Done: ${n}`, 't.nextStep': (n) => `Next: ${n}`, 't.tack': 'Tacked!', 't.tacks': (n) => `Tacks: ${n}`,
    't.free': 'Free sail', 't.freeSub': 'No clock – go explore', 'step': (i, n) => `Step ${i} / ${n}`,
    'end.capsize': 'Capsized', 'end.capsizeEn': 'Boat knocked down', 'end.timeout': 'Out of time', 'end.timeoutEn': 'Time limit reached',
    'end.capsizeText': 'A gust knocked the boat over. In strong wind, ease the sheet before the boat heels hard, or head up a little to unload the sail. Auto trim also eases out when heel gets too large.',
    'end.timeoutText': (n, km) => `About ${km} km short of ${n}. Keep the sheet near the green suggestion and avoid pointing straight into the wind.`,
    'st.time': 'Time', 'st.top': 'Top speed', 'st.dist': 'Distance (real scale)', 'st.first': ['Record', 'First finish'], 'st.newRec': (s) => ['New record', `${s} s faster`], 'st.best': 'Best',
    'meta.limit': (m) => `Time limit ${m} min`, 'meta.course': (k) => `Course about ${k} km`,
    'h.opp': 'Opponents', 'opp.0': 'None', 'opp.1': '1 boat', 'opp.3': '3 boats', 'opp.0.d': 'Practice alone', 'opp.1.d': 'Head to head', 'opp.3.d': 'Small fleet',
    'chip.rank': 'Place', 'rank.n': (a, b) => `${a} / ${b}`, 'res.title': 'Results', 'res.you': 'You', 'res.rival': (i) => `Rival ${i}`, 'res.dnf': 'Capsized', 'res.racing': (k) => `${k} km to go`, 'meta.best': (t) => `Best with this boat and conditions: ${t}`, 'meta.none': 'No record yet',
    'orient': 'Turn your phone sideways for a wider view', 'map.radius': (k) => `Radius ${k} km`, 'perf.auto': ' auto',
    'err.three': 'The 3D library failed to load. Check your connection and reload.', 'err.webgl': 'This browser can’t start WebGL. Please try a newer browser.',
    'm.lesson.name': 'Sailing school', 'm.lesson.tag': 'Beginner',
    'm.lesson.desc': 'Learn step by step: get moving, find the best sail trim, then practise sailing downwind, tacking upwind and reaching home. Each step comes with tips.',
    'm.lesson.win': ['Graduated!', 'Sailing school complete', 'You can trim, run and tack. Try the windward race next, or take on the Jade Route.'],
    'm.race.name': 'Windward race', 'm.race.tag': 'Time trial',
    'm.race.desc': 'A classic race course: the windward mark sits straight upwind. Tack your way up, round it, and run back to the finish. Course length depends on the boat.',
    'm.race.win': ['Finished!', 'Windward race', 'Upwind it’s all about your tacking angle; downwind, ease out and ride the waves. Go again for a better time.'],
    'm.green.name': 'Round Green Island', 'm.green.tag': 'Time trial',
    'm.green.desc': 'Sail clockwise around Green Island: start at the northwest corner, pass the NE, SE and SW buoys, and finish back at the northwest. You’ll sail upwind, reaching and downwind in one lap.',
    'm.green.win': ['Island rounded', 'Round Green Island', 'The wind hits you from every angle on the way round, so every leg needs a fresh trim.'],
    'm.jade.name': 'The Jade Route', 'm.jade.tag': 'Timed delivery',
    'm.jade.desc': 'About 3,000 years ago, the Peinan people carried Taiwan jade from Hualien across the sea to nearby islands. Ancient boats sailed poorly upwind, so voyagers waited for the right monsoon. Leave Taitung on the northeast monsoon, pass southwest of Green Island, and deliver the jade to Orchid Island in time.',
    'm.jade.win': ['Arrived at Orchid Island', 'The Jade Route', 'The jade arrived safely. Many jade artefacts found on Orchid Island, the Batanes and Luzon travelled exactly like this, one crossing at a time.'],
    'm.strait.name': 'Crossing the Black Ditch', 'm.strait.tag': 'Strait crossing',
    'm.strait.desc': 'The Penghu Channel of the Taiwan Strait, deep and fast-flowing, was once called the “Black Ditch”. Sail from off Budai, Chiayi, across to Magong in Penghu: a long beam reach on the northeast monsoon.',
    'm.strait.win': ['Arrived at Penghu', 'Crossing the Black Ditch', 'You crossed the Black Ditch, the stretch of sea early settlers and traders braved between Taiwan and Penghu.'],
    'm.sprint.name': 'Reaching sprint', 'm.sprint.tag': 'Top speed',
    'm.sprint.desc': 'A straight course with the wind on the beam, the fastest point of sail. Start from standstill and see how fast you can cross the line. Foilers can take off here, and get a longer course.',
    'm.sprint.win': ['Finished!', 'Reaching sprint', 'On a reach the apparent wind swings forward as you speed up. The faster you go, the more you sheet in.'],
    'm.free.name': 'Free sail', 'm.free.tag': 'No clock',
    'm.free.desc': 'No mission, no clock. Start off Taitung and sail to Green Island, Orchid Island, Xiaoliuqiu, Penghu, or all the way around Taiwan. Tap the minimap to zoom out to the whole island.',
    'l.1.t': 'Get moving', 'l.1.x': 'The boat is pointing across the wind. Drag the sheet slider (bottom right, or press W / S) so the white knob sits on the green box. Once the sail fills, you’ll move.',
    'l.2.t': 'Find the best trim', 'l.2.x': 'Ease the sheet until the sail starts to flutter, then sheet in until it just stops. When the red and green telltales both stream straight back, you have the most efficient angle. Keep “Well trimmed” for 4 seconds.',
    'l.3.t': 'Bear away', 'l.3.x': 'Head for the red buoy. As you turn away from the wind, ease the sheet. With the wind from behind, let the sail swing almost all the way out.',
    'l.4.t': 'Tack upwind', 'l.4.x': 'The next buoy is dead upwind and you can’t sail straight at it. Sail about 60° off the wind on one side, then turn through the wind onto the other side, zigzagging up. Keep your speed before each turn so the rudder works.',
    'l.5.t': 'Reach home', 'l.5.x': 'For the last leg, put the wind on the beam. That’s usually the fastest point of sail. Push the speed as high as you can and reach the green finish buoy.',
    'gp.title': 'Controller Setup', 'gp.mapBtn': 'Controller', 'gp.swapShoulder': 'Swap L1/R1 ↔ L2/R2', 'gp.reset': 'Reset defaults', 'gp.detect': 'Scan again', 'gp.done': 'Done',
    'gp.note': 'All buttons read full analog pressure (0%–100%). Tap any binding button, then press a controller button or move a stick to remap.',
    'gp.connected': (n) => `Connected: ${n}`, 'gp.connectedShort': 'Controller connected',
    'gp.waitIos': 'No controller yet (on iOS, press any button to wake)', 'gp.wait': 'No controller yet (press any button)',
    'gp.reconnected': 'Controller reconnected', 'gp.disconnected': 'Controller disconnected',
    'gp.promptTitle': 'Wake your controller', 'gp.promptDiscTitle': 'Controller disconnected',
    'gp.promptSteps': 'After switching apps or locking iPhone, iOS Safari pauses gamepad input:\n1. Tap the screen (or tap Refocus below)\n2. Press any controller button or move a stick to reconnect\nStill nothing? Power-cycle the controller or check iOS Settings › Bluetooth.',
    'gp.wakeBtn': 'Refocus & scan', 'gp.wakeRefocused': 'Focused – now press any controller button', 'gp.dismissBtn': 'Use touch',
    'gp.listen': 'Press button or stick…', 'gp.liveIdle': 'Move sticks or squeeze L1 / R1 / L2 / R2 to see live analog values',
    'gp.liveNone': 'No controller detected yet: press any controller button to wake Safari Gamepad API',
    'gp.a.steerLeft': 'Steer left (port)', 'gp.a.steerRight': 'Steer right (starboard)', 'gp.a.sheetIn': 'Sheet in (analog)', 'gp.a.sheetOut': 'Sheet out (analog)',
    'gp.a.rideDown': 'Lower ride height (analog)', 'gp.a.rideUp': 'Raise ride height (analog)', 'gp.a.autoTrim': 'Auto trim', 'gp.a.cam': 'Switch view',
    'gp.a.mapRange': 'Map range', 'gp.a.pause': 'Menu / Pause',
    'prev.full': 'Full preview', 'prev.menu': 'Show menu', 'prev.hint': 'Drag to orbit · Zoom',
    'prev.opp0': 'Solo', 'prev.oppN': (n) => n === 1 ? '1 rival' : `${n} rivals`,
    'opp.soloNote': 'This mission starts solo (menu still previews the fleet live)'
  }
};
let lang = 'zh';
try { lang = localStorage.getItem('sail-lang') || ((navigator.language || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en'); } catch (e) { lang = (navigator.language || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en'; }
function T(k, ...a) { const s = STR[lang][k] !== undefined ? STR[lang][k] : STR.zh[k]; return typeof s === 'function' ? s(...a) : s; }
const wpName = (w) => (lang === 'en' ? w.en : w.name);

if (typeof THREE === 'undefined') {
  document.documentElement.setAttribute('data-i18n-ready', '1');
  document.body.insertAdjacentHTML('beforeend', '<div class="err">' + T('err.three') + '</div>');
  return;
}
const $ = (id) => document.getElementById(id);
const isTouch = matchMedia('(pointer: coarse)').matches;
const lowPower = isTouch || Math.min(screen.width, screen.height) < 700;

// ---------------- Renderer / scene ----------------
const canvas = $('gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });   // 多重取樣抗鋸齒（MSAA）：Apple GPU 在晶片內做，成本很低
} catch (e) {
  document.body.insertAdjacentHTML('beforeend', '<div class="err">' + T('err.webgl') + '</div>');
  return;
}
// 解析度：從 1.5 倍起步兼顧畫質與 60fps；幀率充裕再自動升至原生，不足則快速降至 1.0
const MAX_ANISO = Math.min(8, renderer.capabilities && renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);
const DPR_NATIVE = Math.min(devicePixelRatio || 1, 3), DPR_MIN = Math.min(DPR_NATIVE, 1.0);
let dpr = Math.min(DPR_NATIVE, 1.5), dprCeil = DPR_NATIVE, qualityMode = 'auto';
renderer.setPixelRatio(dpr);
renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 14000);

const SUN_AZ = 148 * D2R, SUN_EL = 30 * D2R;
const sunDir = new THREE.Vector3(Math.sin(SUN_AZ) * Math.cos(SUN_EL), Math.sin(SUN_EL), -Math.cos(SUN_AZ) * Math.cos(SUN_EL)).normalize();

const PALETTES = {
  calm:     { zen: [0.16, 0.42, 0.86], hor: [0.70, 0.83, 0.95], sun: [1.0, 0.93, 0.8], deep: [0.02, 0.17, 0.40], sss: [0.04, 0.46, 0.62], fog: 0.00036, light: 1.05, cloud: 0.64 },
  moderate: { zen: [0.20, 0.44, 0.80], hor: [0.72, 0.82, 0.92], sun: [1.0, 0.92, 0.78], deep: [0.02, 0.16, 0.37], sss: [0.05, 0.44, 0.60], fog: 0.00042, light: 1.0, cloud: 0.52 },
  rough:    { zen: [0.36, 0.44, 0.54], hor: [0.66, 0.70, 0.74], sun: [0.75, 0.74, 0.70], deep: [0.03, 0.11, 0.18], sss: [0.06, 0.26, 0.30], fog: 0.00058, light: 0.78, cloud: 0.4 },
  storm:    { zen: [0.20, 0.23, 0.27], hor: [0.40, 0.43, 0.46], sun: [0.42, 0.42, 0.43], deep: [0.015, 0.06, 0.085], sss: [0.04, 0.15, 0.16], fog: 0.00115, light: 0.42, cloud: 0.18, rain: 1 },
  harbor:   { zen: [0.17, 0.43, 0.86], hor: [0.70, 0.83, 0.95], sun: [1.0, 0.94, 0.82], deep: [0.025, 0.19, 0.38], sss: [0.05, 0.42, 0.55], fog: 0.00034, light: 1.05, cloud: 0.62 }
};
const U = {
  uTime: { value: 0 }, uSunDir: { value: sunDir }, uSunCol: { value: new THREE.Color() },
  uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() },
  uDeep: { value: new THREE.Color() }, uSss: { value: new THREE.Color() },
  uFogD: { value: 0.0004 }, uCamPos: { value: new THREE.Vector3() },
  uW: { value: [] }, uW2: { value: [] }, uChop: { value: 1 }, uWindAng: { value: 0 },
  uDepth: { value: null }, uBox: { value: new THREE.Vector4() },
  uNormTex: { value: null }, uFoamTex: { value: null }, uFoamJ: { value: 0.85 },
  uTrail: { value: [] }, uBoat: { value: new THREE.Vector4() },
  uShadowOff: { value: new THREE.Vector2() }, uSailSh: { value: new THREE.Vector4() },
  uGust: { value: new THREE.Vector3(0, 1, 6) }, uCloudCov: { value: 0.55 }, uCloudOff: { value: new THREE.Vector2() },
  uLight: { value: 1 }, uHullC: { value: new THREE.Vector4(0.52, 3.65, 1, 0) }, uHullS: { value: new THREE.Vector4(2.7, 0.2, 2.45, 0) }, uBeams: { value: new THREE.Vector3(-1.35, 1.45, 2.8) }, uFloatImm: { value: new THREE.Vector3(0, 0, 0) }, uRain: { value: 0 }, uStreak: { value: 0 }, uCloudTex: { value: null }, uCirrus: { value: 0.4 }, uCirrusRot: { value: new THREE.Vector2(1, 0) }, uFoamMap: { value: null }, uFoamC: { value: new THREE.Vector3(0, 0, 256) }, uFoamD: { value: new THREE.Vector2() },
  uBoatInv: { value: new THREE.Matrix4() }, uHullMask: { value: 1 }, uBoatUpY: { value: 1 }, uShadowFade: { value: 1 }
};
for (let i = 0; i < 6; i++) { U.uW.value.push(new THREE.Vector4()); U.uW2.value.push(new THREE.Vector4()); }
const TRAIL_N = 20;
for (let i = 0; i < TRAIL_N; i++) U.uTrail.value.push(new THREE.Vector4(0, 0, 99, 0));
scene.fog = new THREE.FogExp2(0xbfd3e6, 0.0004);

const SKY_GLSL = `
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uZenith; uniform vec3 uHorizon;
vec3 skyCol(vec3 d) {
  float y = max(d.y, 0.0);
  vec3 col = mix(uHorizon, uZenith, pow(y, 0.5));
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (smoothstep(0.99985, 0.99996, sd) * 10.0 + pow(sd, 900.0) * 0.28 + pow(sd, 60.0) * 0.1 + pow(sd, 6.0) * 0.07);   // 真實大小的日輪（約 1°）＋由內而外的光暈
  col += uSunCol * pow(sd, 3.0) * 0.07 * (1.0 - y);                 // 貼近地平線的柔和光暈（前向散射）
  if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.82, clamp(-d.y * 4.0, 0.0, 1.0));
  return col;
}
vec3 filmic(vec3 x) {
  vec3 over = max(x - 0.65, 0.0);
  return min(x, 0.65) + 0.35 * (over / (over + 0.35));
}`;

const NOISE_GLSL = `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
uniform float uCloudCov; uniform vec2 uCloudOff; uniform sampler2D uCloudTex;
// 雲影：預先烘焙成可無縫拼接的雜訊貼圖（每 4 公里重複一次），一次取樣取代三層即時雜訊
float cloudShade(vec2 p) {
  vec2 pc = p + uSunDir.xz / max(uSunDir.y, 0.1) * 1500.0;       // 影子來自 1500 m 高的雲，沿太陽方向回推
  float n = texture2D(uCloudTex, (pc / 520.0 + uCloudOff) / 8.0).r;
  return smoothstep(uCloudCov, uCloudCov + 0.16, n);
}
// 天空中的雲層：和雲影用同一張貼圖、同一個高度，所以天上的雲、海面上的倒影、海面和山上的雲影三者對得上
uniform float uCirrus; uniform vec2 uCirrusRot;
float cdens(vec2 q) {
  float base = texture2D(uCloudTex, q).r;
  float det = texture2D(uCloudTex, q * 4.3 + vec2(0.37, 0.71)).g;
  return smoothstep(uCloudCov - 0.04, uCloudCov + 0.24, base - (1.0 - det) * 0.08);   // 細胞雜訊把邊緣啃成棉絮狀
}
float hgPhase(float c, float g) { float g2 = g * g; return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5) * 0.0796; }
// 積雲：往太陽方向在雲層裡走幾步，累積擋光的厚度（比爾定律）→ 背光面暗、迎光面亮；
// 前向散射讓靠近太陽的雲邊發亮，「粉末效應」讓稀薄處不會過亮
vec4 cumulus(vec3 d, vec3 o, float hq) {
  if (d.y < 0.01) return vec4(0.0);
  float t = (1500.0 - o.y) / (d.y + 0.042);
  vec2 q = ((o.xz + d.xz * t) / 520.0 + uCloudOff) / 8.0;
  float dens = cdens(q);
  if (dens < 0.004) return vec4(0.0);
  vec2 st = normalize(uSunDir.xz + 1e-4) * 0.0032;
  float od = cdens(q + st);
  if (hq > 0.5) od += cdens(q + st * 2.3) + cdens(q + st * 3.9); else od *= 2.7;
  float trans = exp(-od * 0.8);
  float c = dot(d, uSunDir);
  float fwd = hgPhase(c, 0.65) * 4.0;                                        // 前向散射：朝太陽看時雲邊發亮
  float sunI = clamp(length(uSunCol) / 1.65, 0.15, 1.0);
  vec3 white = mix(vec3(0.97, 0.97, 0.96), uSunCol * 0.62, 0.25);
  vec3 grey = mix(vec3(0.74, 0.77, 0.83), uZenith * 0.7 + 0.3, 0.3);         // 雲底被天空的藍光照著
  float side = 1.0 - smoothstep(0.08, 0.55, d.y);                            // 低角度看到的是雲的側面，比較亮；頭頂上看到的是雲底
  vec3 col = mix(grey, white, clamp(0.5 + 0.5 * trans + side * 0.25, 0.0, 1.0) * mix(0.6, 1.0, sunI));
  col *= 1.0 - 0.16 * dens * dens * (1.0 - trans) * (1.0 - side);              // 厚的雲心略暗
  col += uSunCol * fwd * (1.0 - dens * 0.65) * trans * sunI;                   // 薄的雲邊透出銀邊
  col *= mix(0.55, 1.0, sunI);
  col = mix(col, uHorizon * 1.02, smoothstep(3500.0, 26000.0, t) * 0.7);           // 遠方的雲被大氣染成地平線的顏色
  return vec4(col, dens * smoothstep(0.015, 0.16, d.y));
}
// 高空卷雲：約 6500 m，沿風向拉長的細絲，薄而透光
vec4 cirrus(vec3 d, vec3 o) {
  if (uCirrus <= 0.0 || d.y < 0.02) return vec4(0.0);
  float t = (6500.0 - o.y) / d.y;
  vec2 q = ((o.xz + d.xz * t) / 2600.0 + uCloudOff * 0.35) / 8.0;
  q = vec2(q.x * uCirrusRot.x - q.y * uCirrusRot.y, q.x * uCirrusRot.y + q.y * uCirrusRot.x);
  float a = smoothstep(0.5, 0.88, texture2D(uCloudTex, q).b) * uCirrus * smoothstep(0.02, 0.2, d.y);
  vec3 col = mix(uZenith, vec3(1.0), 0.72) * (0.85 + 0.5 * pow(max(dot(d, uSunDir), 0.0), 5.0));
  return vec4(col, a * 0.5);
}
vec3 skyFull(vec3 d, vec3 o, float hq) {
  vec3 s = skyCol(d);
  vec4 ci = cirrus(d, o); s = mix(s, ci.rgb, ci.a);
  vec4 cu = cumulus(d, o, hq); return mix(s, cu.rgb, cu.a);
}`;
// 雲的貼圖（256×256，可無縫拼接）
// R：雲的形狀＝值雜訊 × Worley 細胞雜訊（像積雲一團團鼓起來）；再依排序對應回原本雜訊的分布，讓各海況的雲量不變
// G：高頻細胞雜訊，用來把雲邊「啃」出細碎的棉絮感；B：拉長的條紋雜訊，給高空卷雲用
{
  const N = 256, d = new Uint8Array(N * N * 4);
  const lattice = (P, s) => { const R = rnd(s), g = new Float32Array(P * P); for (let k = 0; k < P * P; k++) g[k] = R(); return g; };
  const vnoiseP = (g, Px, Py, x, y) => {       // 週期性值雜訊，x,y ∈ [0,1)
    const fx = x * Px, fy = y * Py, xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, w = fy - yi;
    const su = u * u * (3 - 2 * u), sw = w * w * (3 - 2 * w), at = (i, j) => g[(j % Py) * Px + (i % Px)];
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), su), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), su), sw);
  };
  const cellPts = (P, s) => { const R = rnd(s), pts = new Float32Array(P * P * 2); for (let k = 0; k < P * P * 2; k++) pts[k] = R(); return pts; };
  const worley = (pts, P, x, y) => {            // 週期性 Worley F1，回傳 0（在點上）~1
    const fx = x * P, fy = y * P, xi = Math.floor(fx), yi = Math.floor(fy);
    let best = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const cx = xi + i, cy = yi + j, k = ((((cy % P) + P) % P) * P + (((cx % P) + P) % P)) * 2;
      const dx = cx + pts[k] - fx, dy = cy + pts[k + 1] - fy, dd = dx * dx + dy * dy;
      if (dd < best) best = dd;
    }
    return Math.min(1, Math.sqrt(best));
  };
  const oldOct = [[8, 0.6], [16, 0.3], [32, 0.1]].map(([P, a], i) => ({ P, a, g: lattice(P, 101 + i * 13) }));
  const valOct = [[4, 0.5], [8, 0.3], [16, 0.15], [32, 0.05]].map(([P, a], i) => ({ P, a, g: lattice(P, 211 + i * 7) }));
  const w8 = cellPts(8, 5), w16 = cellPts(16, 6), w32 = cellPts(32, 7), w64 = cellPts(64, 8);
  const cir = [[2, 16, 0.55], [4, 32, 0.3], [8, 64, 0.15]].map(([px, py, a], i) => ({ px, py, a, g: lattice(px * py, 307 + i * 11) }));
  const shape = new Float32Array(N * N), old = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, k = y * N + x;
    let o = 0; for (const q of oldOct) o += vnoiseP(q.g, q.P, q.P, u, v) * q.a; old[k] = o;
    let val = 0; for (const q of valOct) val += vnoiseP(q.g, q.P, q.P, u, v) * q.a;
    const wf = 1 - (worley(w8, 8, u, v) * 0.7 + worley(w16, 16, u, v) * 0.25 + worley(w32, 32, u, v) * 0.05);
    shape[k] = val * 0.55 + wf * 0.62;                                   // 雜訊決定分布、細胞讓輪廓鼓起來
    const det = 1 - (worley(w32, 32, u * 2 % 1, v * 2 % 1) * 0.55 + worley(w64, 64, u, v) * 0.45);
    let c = 0; for (const q of cir) c += vnoiseP(q.g, q.px, q.py, u, v) * q.a;
    d[k * 4 + 1] = clamp(det, 0, 1) * 255; d[k * 4 + 2] = clamp(c, 0, 1) * 255; d[k * 4 + 3] = 255;
  }
  // 依排序把新形狀對應到舊雜訊的數值分布：雲量門檻（各海況的 uCloudCov）意義維持不變
  const idx = Array.from({ length: N * N }, (_, i) => i).sort((a, b) => shape[a] - shape[b]);
  const oldSorted = Float32Array.from(old).sort();
  for (let r = 0; r < idx.length; r++) d[idx[r] * 4] = oldSorted[r] * 255;
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  U.uCloudTex.value = t;
}

// ---------------- Sky ----------------
const skyMat = new THREE.ShaderMaterial({
  uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
  fragmentShader: SKY_GLSL + NOISE_GLSL + `uniform vec3 uCamPos; varying vec3 vDir; void main(){ gl_FragColor = vec4(filmic(skyFull(normalize(vDir), uCamPos, 1.0)), 1.0); }`
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(10000, 32, 16), skyMat);
sky.renderOrder = 50; sky.frustumCulled = false; skyMat.depthFunc = THREE.LessEqualDepth;  // 最後才畫，被海和山擋住的像素直接略過
scene.add(sky);

// ---------------- Lights ----------------
const sunLight = new THREE.DirectionalLight(0xfff1dc, 1.0);
sunLight.position.copy(sunDir).multiplyScalar(100);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(lowPower ? 512 : 1024, lowPower ? 512 : 1024);
Object.assign(sunLight.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 120 });
sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.03;
scene.add(sunLight); scene.add(sunLight.target);
const hemi = new THREE.HemisphereLight(0xcfe2f5, 0x3a4a3a, 0.62);
scene.add(hemi);

const pmrem = new THREE.PMREMGenerator(renderer);
const envCanvas = document.createElement('canvas');
envCanvas.width = 128; envCanvas.height = 64;
const envCtx = envCanvas.getContext('2d');
const envTex = new THREE.CanvasTexture(envCanvas);
if (envTex.mapping !== undefined) envTex.mapping = THREE.EquirectangularReflectionMapping;
let envRT = null;
function updateEnvMap(P) {
  if (!P) return;
  const w = 128, h = 64, g = envCtx;
  const rgb = (c, m = 1) => `rgb(${clamp(Math.round(c[0] * m * 255), 0, 255)},${clamp(Math.round(c[1] * m * 255), 0, 255)},${clamp(Math.round(c[2] * m * 255), 0, 255)})`;
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, rgb(P.zen));
  grad.addColorStop(0.47, rgb(P.hor));
  grad.addColorStop(0.50, rgb(P.hor, 0.85));
  grad.addColorStop(0.62, rgb(P.hor, 0.45));
  grad.addColorStop(1.0, rgb([Math.max(P.deep[0] * 2.2, P.hor[0] * 0.25), Math.max(P.deep[1] * 2.2, P.hor[1] * 0.28), Math.max(P.deep[2] * 2.2, P.hor[2] * 0.32)]));
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  // 太陽方向柔和高光反射帶（控制在 [0..1] 安全範圍內，避免 RGBE 爆亮）
  const sx = w * 0.72, sy = h * 0.34;
  const sg = g.createRadialGradient(sx, sy, 0, sx, sy, w * 0.24);
  sg.addColorStop(0.0, `rgba(${clamp(Math.round(P.sun[0] * 255), 0, 255)},${clamp(Math.round(P.sun[1] * 255), 0, 255)},${clamp(Math.round(P.sun[2] * 255), 0, 255)},0.55)`);
  sg.addColorStop(1.0, 'rgba(255,255,255,0)');
  g.fillStyle = sg; g.fillRect(0, 0, w, h * 0.5);
  envTex.needsUpdate = true;
  const rt = pmrem.fromEquirectangular ? pmrem.fromEquirectangular(envTex) : pmrem.fromScene(new THREE.Scene(), 0.04);
  if (envRT) envRT.dispose();
  envRT = rt;
  scene.environment = rt.texture;
}

// ---------------- Canvas textures ----------------
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = MAX_ANISO;
  return t;
}
function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
const woodTex = canvasTex(256, 256, (g, w, h) => {
  const R = rnd(11);
  g.fillStyle = '#6b4a2e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) {
    const y = i * h / 8; g.fillStyle = `hsl(28, ${36 + R() * 14}%, ${21 + R() * 9}%)`; g.fillRect(0, y, w, h / 8 - 2);
    g.strokeStyle = 'rgba(0,0,0,.20)'; g.lineWidth = 1.2;
    for (let k = 0; k < 16; k++) { g.beginPath(); const yy = y + R() * h / 8; g.moveTo(0, yy); g.bezierCurveTo(w * .3, yy + R() * 4 - 2, w * .6, yy + R() * 4 - 2, w, yy); g.stroke(); }
    g.fillStyle = 'rgba(20,10,5,.65)'; g.fillRect(0, y + h / 8 - 2, w, 2);
  }
}, true);
const woodBump = canvasTex(256, 256, (g, w, h) => {
  const R = rnd(17);
  g.fillStyle = '#888'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) {
    const y = i * h / 8;
    g.fillStyle = `rgb(${120 + (R() * 30 | 0)},${120 + (R() * 30 | 0)},${120 + (R() * 30 | 0)})`; g.fillRect(0, y, w, h / 8 - 2);
    g.strokeStyle = 'rgba(90,90,90,.45)';
    for (let k = 0; k < 18; k++) { g.beginPath(); const yy = y + R() * h / 8; g.moveTo(0, yy); g.bezierCurveTo(w * .35, yy + R() * 3 - 1.5, w * .7, yy + R() * 3 - 1.5, w, yy); g.stroke(); }
    g.fillStyle = '#242424'; g.fillRect(0, y + h / 8 - 2, w, 2);
  }
}, true);
const outriggerHullTex = canvasTex(512, 256, (g, w, h) => {
  const R = rnd(23);
  g.fillStyle = '#6a4427'; g.fillRect(0, 0, w, h);
  const planks = 10;
  for (let i = 0; i < planks; i++) {
    const y = i * h / planks, ph = h / planks;
    g.fillStyle = `hsl(26, ${38 + R() * 14}%, ${22 + R() * 8}%)`; g.fillRect(0, y, w, ph - 1.5);
    g.strokeStyle = 'rgba(24,12,4,.22)'; g.lineWidth = 1.1;
    for (let k = 0; k < 14; k++) { const yy = y + R() * ph; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(w * .3, yy + R() * 4 - 2, w * .65, yy + R() * 4 - 2, w, yy); g.stroke(); }
    g.fillStyle = 'rgba(18,9,3,.55)'; g.fillRect(0, y + ph - 1.5, w, 1.5);
  }
  // 船緣傳統雕刻紋飾帶（上下邊緣各一道南島幾何三角帶）
  const bandH = h * 0.11;
  for (const by of [0, h - bandH]) {
    g.fillStyle = '#241b16'; g.fillRect(0, by, w, bandH);
    g.fillStyle = '#d9ccb2';
    const step = 24, dir = by === 0 ? 1 : -1, base = by === 0 ? bandH - 2 : by + 2;
    for (let x = 0; x < w; x += step) {
      g.beginPath(); g.moveTo(x + 2, base); g.lineTo(x + step * 0.5, base - dir * (bandH * 0.65)); g.lineTo(x + step - 2, base); g.closePath(); g.fill();
    }
    g.fillStyle = '#a33b28'; g.fillRect(0, by === 0 ? bandH : by - 4, w, 4);
  }
  // 吃水線以下呈現較深色的濕潤木材與防污底層
  const wet = g.createLinearGradient(0, 0, 0, h);
  wet.addColorStop(0.0, 'rgba(0,0,0,0)');
  wet.addColorStop(0.24, 'rgba(12,8,4,0.06)');
  wet.addColorStop(0.36, 'rgba(12,8,4,0.34)');
  wet.addColorStop(0.50, 'rgba(8,6,4,0.44)');
  wet.addColorStop(0.64, 'rgba(12,8,4,0.34)');
  wet.addColorStop(0.76, 'rgba(12,8,4,0.06)');
  wet.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = wet; g.fillRect(0, 0, w, h);
});
const outriggerHullRough = canvasTex(512, 256, (g, w, h) => {
  const rg = g.createLinearGradient(0, 0, 0, h);
  rg.addColorStop(0.0, 'rgb(174,174,174)');
  rg.addColorStop(0.24, 'rgb(165,165,165)');
  rg.addColorStop(0.36, 'rgb(70,70,70)');
  rg.addColorStop(0.50, 'rgb(56,56,56)');
  rg.addColorStop(0.64, 'rgb(70,70,70)');
  rg.addColorStop(0.76, 'rgb(165,165,165)');
  rg.addColorStop(1.0, 'rgb(174,174,174)');
  g.fillStyle = rg; g.fillRect(0, 0, w, h);
});
const sailTex = canvasTex(512, 512, (g, w, h) => {
  const R = rnd(5);
  g.fillStyle = '#cdb786'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 6) {
    const odd = ((x + y) / 6) % 2;
    g.fillStyle = odd ? `rgba(115,82,36,${0.10 + R() * 0.08})` : `rgba(255,244,210,${0.08 + R() * 0.06})`;
    g.fillRect(x, y, 6, 6);
  }
  // 水平拼接縫線與竹製帆條壓紋
  g.strokeStyle = 'rgba(85,55,24,.38)'; g.lineWidth = 2;
  for (let y = h * 0.16; y < h; y += h * 0.16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = 'rgba(72,46,20,.28)';
  for (const r of [0.30, 0.54, 0.76]) g.fillRect(w * 0.14, h * r - 2.5, w * 0.86, 5);
  // 帆腳、帆耳、帆頭補強三角布
  g.fillStyle = 'rgba(135,96,52,.45)';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.22, 0); g.lineTo(0, h * 0.18); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.2, h); g.lineTo(0, h * 0.8); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(w, h); g.lineTo(w * 0.78, h); g.lineTo(w, h * 0.82); g.closePath(); g.fill();
  // 前緣滾邊與細索孔邊
  g.fillStyle = 'rgba(90,62,30,.35)'; g.fillRect(0, 0, 10, h);
});
const sailBump = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) {
    g.fillStyle = ((x + y) / 3) % 2 ? '#989898' : '#6c6c6c';
    g.fillRect(x, y, 3, 3);
  }
  g.fillStyle = '#b8b8b8';
  for (const r of [0.30, 0.54, 0.76]) g.fillRect(w * 0.14, h * r - 2, w * 0.86, 4);
});
const carbonBump = canvasTex(128, 128, (g, w, h) => {
  g.fillStyle = '#707070'; g.fillRect(0, 0, w, h);
  const s = 16;
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
    const diag = ((x + y) / s) % 2;
    g.fillStyle = diag ? '#b4b4b4' : '#4a4a4a';
    g.fillRect(x + 1, y + 1, s - 2, s - 2);
  }
}, true);
carbonBump.repeat.set(8, 8);
const fHullTex = canvasTex(512, 256, (g, w, h) => {
  // 中性白色為主，讓 hullPaint.color 與 AI 船色染色維持準確；底部壓深濕水線與甲板止滑紋
  g.fillStyle = '#f5f7f9'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e2e8ed'; g.fillRect(0, 0, w, h * 0.14); g.fillRect(0, h * 0.86, w, h * 0.14);
  // 座艙防滑紋
  g.fillStyle = 'rgba(40,52,64,.22)';
  g.fillRect(w * 0.54, 0, w * 0.25, h * 0.12);
  g.fillRect(w * 0.54, h * 0.88, w * 0.25, h * 0.12);
  // 水線防污底漆＋濕潤漸層
  const wl = g.createLinearGradient(0, h * 0.28, 0, h * 0.72);
  wl.addColorStop(0.0, 'rgba(30,38,46,0)');
  wl.addColorStop(0.20, 'rgba(32,40,48,0.68)');
  wl.addColorStop(0.50, 'rgba(22,28,34,0.82)');
  wl.addColorStop(0.80, 'rgba(32,40,48,0.68)');
  wl.addColorStop(1.0, 'rgba(30,38,46,0)');
  g.fillStyle = wl; g.fillRect(0, h * 0.28, w, h * 0.44);
  // 甲板接縫線
  g.strokeStyle = 'rgba(90,104,118,.35)'; g.lineWidth = 2;
  g.strokeRect(12, h * 0.15, w - 24, h * 0.70);
});
const fHullRough = canvasTex(512, 256, (g, w, h) => {
  const rg = g.createLinearGradient(0, 0, 0, h);
  rg.addColorStop(0.0, 'rgb(96,96,96)');
  rg.addColorStop(0.28, 'rgb(88,88,88)');
  rg.addColorStop(0.38, 'rgb(46,46,46)');
  rg.addColorStop(0.50, 'rgb(40,40,40)');
  rg.addColorStop(0.62, 'rgb(46,46,46)');
  rg.addColorStop(0.72, 'rgb(88,88,88)');
  rg.addColorStop(1.0, 'rgb(96,96,96)');
  g.fillStyle = rg; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgb(185,185,185)';
  g.fillRect(w * 0.54, 0, w * 0.25, h * 0.12);
  g.fillRect(w * 0.54, h * 0.88, w * 0.25, h * 0.12);
});
function makeWingTex(bg, accent, accent2, badge) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // 前緣碳纖 D 型鼻樑
    const le = g.createLinearGradient(0, 0, w * 0.24, 0);
    le.addColorStop(0, '#272f38'); le.addColorStop(0.85, '#313a45'); le.addColorStop(1, bg);
    g.fillStyle = le; g.fillRect(0, 0, w * 0.24, h);
    // 翼根塗裝與斜角賽車條紋
    g.fillStyle = accent;
    g.beginPath(); g.moveTo(0, h * 0.66); g.lineTo(w, h * 0.54); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.fillStyle = accent2;
    g.beginPath(); g.moveTo(w * 0.18, h * 0.635); g.lineTo(w, h * 0.525); g.lineTo(w, h * 0.56); g.lineTo(w * 0.18, h * 0.67); g.closePath(); g.fill();
    // 翼肋與後緣襟翼轉軸陰影
    g.fillStyle = 'rgba(20,26,32,.32)'; g.fillRect(w * 0.615, 0, 4, h);
    g.strokeStyle = 'rgba(130,145,160,.45)'; g.lineWidth = 2;
    for (let i = 1; i < 9; i++) { const y = i * h / 9; g.beginPath(); g.moveTo(w * 0.2, y); g.lineTo(w, y); g.stroke(); }
    // 兩片高亮偏光透明 Mylar 觀景窗格
    for (const [wy, wh] of [[h * 0.66, h * 0.12], [h * 0.45, h * 0.11]]) {
      const wg = g.createLinearGradient(w * 0.26, wy, w * 0.58, wy + wh);
      wg.addColorStop(0, '#6e879c'); wg.addColorStop(0.45, '#9cb6c9'); wg.addColorStop(1, '#587186');
      g.fillStyle = wg; g.fillRect(w * 0.26, wy, w * 0.32, wh);
      g.strokeStyle = '#252e37'; g.lineWidth = 5; g.strokeRect(w * 0.26, wy, w * 0.32, wh);
    }
    // 隊號標誌
    g.fillStyle = '#f2f6f8'; g.font = 'bold 48px "Noto Sans TC", sans-serif'; g.textAlign = 'center';
    g.fillText(badge, w * 0.42, h * 0.36);
    g.fillStyle = accent; g.fillRect(w * 0.26, h * 0.12, w * 0.32, 12);
  });
}
const wingTex = makeWingTex('#eef3f5', '#1d8a5b', '#e2b13b', 'TWN');
wingTex.wrapS = wingTex.wrapT = THREE.ClampToEdgeWrapping; wingTex.flipY = true;
const wingTexFast = makeWingTex('#343d48', '#ef6d22', '#f5b342', '01');
wingTexFast.wrapS = wingTexFast.wrapT = THREE.ClampToEdgeWrapping; wingTexFast.flipY = true;
const wingRough = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = 'rgb(128,128,128)'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgb(155,155,155)'; g.fillRect(0, 0, w * 0.23, h);
  g.fillStyle = 'rgb(44,44,44)';
  g.fillRect(w * 0.26, h * 0.66, w * 0.32, h * 0.12);
  g.fillRect(w * 0.26, h * 0.45, w * 0.32, h * 0.11);
});
wingRough.wrapS = wingRough.wrapT = THREE.ClampToEdgeWrapping; wingRough.flipY = true;
const netTex = canvasTex(256, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  // 細密編織菱形網格
  const step = 16;
  g.strokeStyle = 'rgba(38,46,54,0.94)'; g.lineWidth = 3.2;
  for (let i = -w; i <= w * 2; i += step) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke();
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i - h, h); g.stroke();
  }
  g.strokeStyle = 'rgba(78,90,102,0.45)'; g.lineWidth = 1.2;
  for (let i = -w; i <= w * 2; i += step) {
    g.beginPath(); g.moveTo(i + 1, 0); g.lineTo(i + h + 1, h); g.stroke();
  }
}, true);
netTex.repeat.set(4, 4);
const puffTex = canvasTex(128, 128, (g, w, h) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});

// ---------------- Terrain ----------------
const BOX = { x: WORLD.box.x0, z: WORLD.box.z0, w: WORLD.box.x1 - WORLD.box.x0, h: WORLD.box.z1 - WORLD.box.z0, res: lowPower ? 16 : 12 };
const DW = Math.round(BOX.w / BOX.res), DH = Math.round(BOX.h / BOX.res);
const depthData = new Uint8Array(DW * DH * 4);
for (let j = 0; j < DH; j++) for (let i = 0; i < DW; i++) {
  const h = terrainHeight(BOX.x + (i + 0.5) * BOX.res, BOX.z + (j + 0.5) * BOX.res);
  const v = Math.round(clamp((h + 40) / 80, 0, 1) * 255);
  const o = (j * DW + i) * 4; depthData[o] = v; depthData[o + 1] = v; depthData[o + 2] = v; depthData[o + 3] = 255;
}
const depthTex = new THREE.DataTexture(depthData, DW, DH, THREE.RGBAFormat);
depthTex.magFilter = THREE.LinearFilter; depthTex.minFilter = THREE.LinearFilter; depthTex.needsUpdate = true;
U.uDepth.value = depthTex; U.uBox.value.set(BOX.x, BOX.z, BOX.w, BOX.h);

// 地形著色器：依坡度、高度與雜訊混合森林、草地、岩壁、礫石灘；
// 烘焙的太陽陰影與環境遮蔽、飄移的雲影、隨距離加深的大氣透視
const terrainMat = new THREE.ShaderMaterial({
  uniforms: U, fog: false,
  vertexShader: `attribute vec2 aShade; varying vec3 vW; varying vec3 vNrm; varying vec2 vS;
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vNrm = normal; vS = aShade; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: SKY_GLSL + NOISE_GLSL + `
uniform vec3 uCamPos; uniform float uFogD; uniform float uLight;
varying vec3 vW; varying vec3 vNrm; varying vec2 vS;
void main() {
  vec3 N = normalize(vNrm), p = vW;
  float n1 = vn(p.xz * 0.009), n2 = vn(p.xz * 0.05 + 3.1), n3 = vn(p.xz * 0.21 + 7.7), n4 = vn(p.xz * 0.9 + 1.3);
  float slope = 1.0 - N.y, h = p.y;
  // 植被：闊葉林為主，低處緩坡夾雜草地，高山轉為偏藍的暗綠
  vec3 forest = mix(vec3(0.075, 0.19, 0.07), vec3(0.15, 0.27, 0.10), n2 * 0.7 + n3 * 0.3);
  vec3 grass = mix(vec3(0.33, 0.42, 0.17), vec3(0.42, 0.45, 0.22), n3);
  vec3 veg = mix(forest, grass, smoothstep(0.6, 0.8, n1 + slope * 0.3) * (1.0 - smoothstep(50.0, 150.0, h)));
  veg = mix(veg, vec3(0.11, 0.20, 0.13), smoothstep(250.0, 650.0, h));
  veg *= 0.6 + 0.3 * n3 + 0.22 * n2 + 0.12 * n4;   // 樹冠的明暗斑駁
  // 岩壁與東海岸常見的灰色礫石灘
  vec3 rock = mix(vec3(0.34, 0.32, 0.29), vec3(0.52, 0.49, 0.44), n3) * (0.78 + 0.36 * n4);
  vec3 sand = mix(vec3(0.60, 0.57, 0.50), vec3(0.47, 0.45, 0.42), n2 * 0.6 + n4 * 0.4);
  float rockM = smoothstep(0.40, 0.60, slope + (n2 - 0.5) * 0.25);
  float beachM = (1.0 - smoothstep(2.2, 5.5, h + (n3 - 0.5) * 3.0)) * (1.0 - smoothstep(0.35, 0.6, slope));
  rockM = max(rockM, (1.0 - smoothstep(0.5, 3.0, h)) * (1.0 - beachM) * 0.8);
  vec3 alb = mix(veg, rock, rockM);
  alb = mix(alb, sand, beachM);
  alb *= mix(0.55, 1.0, smoothstep(-0.3, 1.0, h));          // 水線附近被浪打濕而變暗
  // 光照：烘焙陰影 × 飄移雲影，天空與地面反射的環境光乘上環境遮蔽
  float cs = cloudShade(p.xz);
  float sunV = vS.x * (1.0 - 0.62 * cs);
  float nl = dot(N, uSunDir);
  float diff = mix(max(nl, 0.0), clamp(nl * 0.5 + 0.5, 0.0, 1.0) * 0.7, 0.14);
  vec3 amb = mix(uHorizon * 0.42 + vec3(0.02, 0.03, 0.02), uZenith * 0.85, N.y * 0.5 + 0.5) * vS.y;
  vec3 col = alb * (uSunCol * diff * sunV * uLight * 1.4 + amb * 0.52);
  // 大氣透視：越遠越接近天色，高處空氣較稀薄、霧較淡
  vec3 V = p - uCamPos; float dist = length(V);
  float dens = uFogD * (1.0 - 0.45 * smoothstep(0.0, 700.0, h));
  float haze = 1.0 - exp(-pow(dens * dist, 1.55));
  vec3 hc = skyCol(normalize(vec3(V.x, 0.035 * length(V.xz), V.z)));
  gl_FragColor = vec4(filmic(mix(col, hc * 0.97, haze)), 1.0);
}`
});

// 以網格建地形：同時算法線、太陽可見度（沿太陽方向在網格上步進）與環境遮蔽
function buildTerrain(x0, z0, x1, z1, nx, nz) {
  const W = nx + 1, Hh = nz + 1, dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
  const H = new Float32Array(W * Hh);
  let hmax = -Infinity;
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const h = Math.max(-14, terrainFull(x0 + i * dx, z0 + j * dz));
    H[j * W + i] = h; if (h > hmax) hmax = h;
  }
  if (hmax < -2) return null;
  const at = (i, j) => H[clamp(j, 0, nz) * W + clamp(i, 0, nx)];
  const sample = (x, z) => {
    const fi = (x - x0) / dx, fj = (z - z0) / dz;
    if (fi < 0 || fj < 0 || fi >= nx || fj >= nz) return -40;
    const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j;
    return lerp(lerp(at(i, j), at(i + 1, j), u), lerp(at(i, j + 1), at(i + 1, j + 1), u), v);
  };
  const pos = new Float32Array(W * Hh * 3), nrm = new Float32Array(W * Hh * 3), shade = new Float32Array(W * Hh * 2);
  const sl = Math.hypot(sunDir.x, sunDir.z), sx = sunDir.x / sl, sz = sunDir.z / sl, tanE = sunDir.y / sl;
  const step = Math.min(dx, dz) * 1.3;
  const aoR1 = Math.max(2, Math.round(18 / dx)), aoR2 = Math.max(4, Math.round(60 / dx));
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const k = j * W + i, h = H[k], x = x0 + i * dx, z = z0 + j * dz;
    pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
    const gx = (at(i + 1, j) - at(i - 1, j)) / (2 * dx), gz = (at(i, j + 1) - at(i, j - 1)) / (2 * dz);
    const il = 1 / Math.hypot(gx, 1, gz);
    nrm[k * 3] = -gx * il; nrm[k * 3 + 1] = il; nrm[k * 3 + 2] = -gz * il;
    // 軟陰影：沿太陽方向步進，看地形有沒有擋住光線，擋得越多越暗
    let vis = 1;
    if (h > -3) {
      for (let d = step; d < 900; d += step * (1 + d / 300)) {
        const ray = h + d * tanE;
        if (ray > hmax) break;
        const th = sample(x + sx * d, z + sz * d);
        vis = Math.min(vis, clamp(1 - (th - ray) / (4 + d * 0.06), 0, 1));
        if (vis <= 0) break;
      }
    }
    // 環境遮蔽：比周圍低的地方（山谷、凹處）比較暗
    const a1 = (at(i + aoR1, j) + at(i - aoR1, j) + at(i, j + aoR1) + at(i, j - aoR1)) * 0.25;
    const a2 = (at(i + aoR2, j) + at(i - aoR2, j) + at(i, j + aoR2) + at(i, j - aoR2)) * 0.25;
    const ao = clamp(1 - Math.max(0, a1 - h) / 22 - Math.max(0, a2 - h) / 90, 0.35, 1);
    shade[k * 2] = vis; shade[k * 2 + 1] = ao;
  }
  const idx = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    if (H[a] < -12 && H[b] < -12 && H[c] < -12 && H[d] < -12) continue;
    idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  geo.setAttribute('aShade', new THREE.BufferAttribute(shade, 2));
  geo.setIndex(W * Hh > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
  const mesh = new THREE.Mesh(geo, terrainMat);
  scene.add(mesh);
  return mesh;
}
// 臺灣本島：先建一張 24 m 的粗網格（拿來算山的陰影與環境遮蔽，跨區塊也連續），
// 再切成 480 m 見方的區塊各自建網格：東南部航行區域用細網格，其他地方用粗網格；
// 區塊邊緣往下垂一圈「裙邊」，遮住不同解析度交界的細縫
function buildTaiwan() {
  const B = { x0: -3000, z0: -7400, x1: 2500, z1: 2600 };
  const CR = 24, CW = Math.ceil((B.x1 - B.x0) / CR) + 1, CH = Math.ceil((B.z1 - B.z0) / CR) + 1;
  const C = new Float32Array(CW * CH);
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) C[j * CW + i] = Math.max(-14, terrainFull(B.x0 + i * CR, B.z0 + j * CR));
  const cAt = (i, j) => C[clamp(j, 0, CH - 1) * CW + clamp(i, 0, CW - 1)];
  const cSample = (x, z) => {
    const fi = (x - B.x0) / CR, fj = (z - B.z0) / CR;
    if (fi < 0 || fj < 0 || fi >= CW - 1 || fj >= CH - 1) return -40;
    const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j;
    return lerp(lerp(cAt(i, j), cAt(i + 1, j), u), lerp(cAt(i, j + 1), cAt(i + 1, j + 1), u), v);
  };
  let cMax = 0; for (const v of C) if (v > cMax) cMax = v;
  const sl = Math.hypot(sunDir.x, sunDir.z), sx = sunDir.x / sl, sz = sunDir.z / sl, tanE = sunDir.y / sl;
  const sunVis = (x, z, h) => {
    let vis = 1;
    for (let d = 20; d < 1400; d += 18 * (1 + d / 400)) {
      const ray = h + d * tanE; if (ray > cMax) break;
      const th = cSample(x + sx * d, z + sz * d);
      vis = Math.min(vis, clamp(1 - (th - ray) / (5 + d * 0.06), 0, 1));
      if (vis <= 0) break;
    }
    return vis;
  };
  const aoAt = (x, z, h) => {
    const a1 = (cSample(x + 24, z) + cSample(x - 24, z) + cSample(x, z + 24) + cSample(x, z - 24)) * 0.25;
    const a2 = (cSample(x + 80, z) + cSample(x - 80, z) + cSample(x, z + 80) + cSample(x, z - 80)) * 0.25;
    return clamp(1 - Math.max(0, a1 - h) / 24 - Math.max(0, a2 - h) / 100, 0.35, 1);
  };
  const CS = 480;
  for (let cz = B.z0; cz < B.z1; cz += CS) for (let cx = B.x0; cx < B.x1; cx += CS) {
    // 這個區塊有沒有陸地？
    let mx = -40;
    for (let z = cz - CR; z <= cz + CS + CR; z += CR) for (let x = cx - CR; x <= cx + CS + CR; x += CR) mx = Math.max(mx, cSample(x, z));
    if (mx < -3) continue;
    const fine = cx + CS > -900 && cx < 1700 && cz + CS > -2800 && cz < 2700;   // 東南部航行區域
    const res = fine ? (lowPower ? 12 : 8) : (lowPower ? 26 : 18);
    const n = Math.ceil(CS / res), W = n + 1, dd = CS / n;
    // 多算一圈邊界，讓法線在區塊交界處連續
    const E = W + 2, H = new Float32Array(E * E);
    for (let j = 0; j < E; j++) for (let i = 0; i < E; i++) H[j * E + i] = Math.max(-14, terrainFull(cx + (i - 1) * dd, cz + (j - 1) * dd));
    const hAt = (i, j) => H[(j + 1) * E + (i + 1)];
    const nV = W * W + 4 * W;
    const pos = new Float32Array(nV * 3), nrm = new Float32Array(nV * 3), shade = new Float32Array(nV * 2);
    const put = (k, x, y, z, nx, ny, nz, vis, ao) => { pos.set([x, y, z], k * 3); nrm.set([nx, ny, nz], k * 3); shade[k * 2] = vis; shade[k * 2 + 1] = ao; };
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const x = cx + i * dd, z = cz + j * dd, h = hAt(i, j);
      const gx = (hAt(i + 1, j) - hAt(i - 1, j)) / (2 * dd), gz = (hAt(i, j + 1) - hAt(i, j - 1)) / (2 * dd), il = 1 / Math.hypot(gx, 1, gz);
      put(j * W + i, x, h, z, -gx * il, il, -gz * il, h > -3 ? sunVis(x, z, h) : 1, aoAt(x, z, h));
    }
    const idx = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
      if (pos[a * 3 + 1] < -12 && pos[b * 3 + 1] < -12 && pos[c * 3 + 1] < -12 && pos[d * 3 + 1] < -12) continue;
      idx.push(a, c, b, b, c, d);
    }
    if (!idx.length) continue;
    // 裙邊：四條邊各複製一排、往下 30 m
    const edges = [[...Array(W).keys()].map((i) => i), [...Array(W).keys()].map((i) => (W - 1) * W + i), [...Array(W).keys()].map((j) => j * W), [...Array(W).keys()].map((j) => j * W + W - 1)];
    let k = W * W;
    edges.forEach((e, ei) => {
      const base = k;
      for (const v of e) { put(k, pos[v * 3], pos[v * 3 + 1] - 30, pos[v * 3 + 2], nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2], shade[v * 2], shade[v * 2 + 1]); k++; }
      for (let q = 0; q < e.length - 1; q++) {
        if (pos[e[q] * 3 + 1] < -12 && pos[e[q + 1] * 3 + 1] < -12) continue;
        idx.push(e[q], e[q + 1], base + q, e[q + 1], base + q + 1, base + q);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    geo.setAttribute('aShade', new THREE.BufferAttribute(shade, 2));
    geo.setIndex(nV > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
    const mesh = new THREE.Mesh(geo, terrainMat);
    mat_side_fix(mesh);
    scene.add(mesh);
  }
}
function mat_side_fix(mesh) { mesh.material.side = THREE.DoubleSide; }   // 裙邊兩面都要畫
buildTaiwan();
for (const is of WORLD.islands) {
  const s = is.r * 2.3, n = clamp(Math.round(s * 2 / (lowPower ? 5 : 3.5)), 24, lowPower ? 110 : 160);
  buildTerrain(is.x - s, is.z - s, is.x + s, is.z + s, n, n);
}

// ---------------- Ocean ----------------
function oceanGeometry(rings, segs) {
  const pos = [0, 0, 0]; const idx = [];
  const radii = [];
  const g = Math.pow(1500 / 1.2 + 1, 1 / rings);
  for (let i = 1; i <= rings; i++) radii.push(1.2 * (Math.pow(g, i) - 1));
  radii.push(3500, 9000);
  for (const r of radii) for (let j = 0; j < segs; j++) { const a = j / segs * TAU; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
  for (let j = 0; j < segs; j++) idx.push(0, 1 + ((j + 1) % segs), 1 + j);
  for (let i = 0; i < radii.length - 1; i++) {
    const a0 = 1 + i * segs, a1 = 1 + (i + 1) * segs;
    for (let j = 0; j < segs; j++) { const j1 = (j + 1) % segs; idx.push(a0 + j, a0 + j1, a1 + j, a0 + j1, a1 + j1, a1 + j); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  return geo;
}
// 可無縫拼接的細波紋法線貼圖：以多個整數波數的正弦疊加（類似海浪頻譜），順風方向較強
function rippleTexture(N, seed) {
  const R = rnd(seed), h = new Float32Array(N * N), comps = [];
  while (comps.length < 170) {
    const kx = Math.round((R() * 2 - 1) * 26), ky = Math.round((R() * 2 - 1) * 26);
    const k = Math.hypot(kx, ky); if (k < 2 || k > 26) continue;
    const al = kx / k; const dirW = al > 0 ? 0.3 + 0.7 * al * al : 0.3 + 0.25 * al * al;
    comps.push([TAU * kx / N, TAU * ky / N, Math.pow(k, -1.25) * dirW * (0.6 + R() * 0.8), R() * TAU]);
  }
  const cx = new Float32Array(N);
  for (const [kx, ky, a, ph] of comps) {
    for (let x = 0; x < N; x++) cx[x] = kx * x + ph;
    for (let y = 0; y < N; y++) { const oy = ky * y, row = y * N; for (let x = 0; x < N; x++) h[row + x] += a * Math.cos(cx[x] + oy); }
  }
  const gx = new Float32Array(N * N), gy = new Float32Array(N * N); let rms = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    gx[i] = (h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)]) * 0.5;
    gy[i] = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * 0.5;
    rms += gx[i] * gx[i] + gy[i] * gy[i];
  }
  rms = Math.sqrt(rms / (N * N * 2)) || 1;
  const d = new Uint8Array(N * N * 4);
  let hmin = Infinity, hmax = -Infinity; for (const v of h) { if (v < hmin) hmin = v; if (v > hmax) hmax = v; }
  for (let i = 0; i < N * N; i++) {
    d[i * 4] = clamp(128 + gx[i] / rms * 32, 0, 255); d[i * 4 + 1] = clamp(128 + gy[i] / rms * 32, 0, 255);
    d[i * 4 + 2] = (h[i] - hmin) / (hmax - hmin) * 255; d[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = MAX_ANISO; t.needsUpdate = true;
  return t;
}
// 泡沫紋理：週期性脊狀雜訊，形成破碎、牽絲的白沫
function foamTexture(N, seed) {
  const d = new Uint8Array(N * N * 4);
  const lat = (P, s) => { const g = new Float32Array(P * P); const R = rnd(s); for (let i = 0; i < P * P; i++) g[i] = R(); return g; };
  const octs = [[8, 0.5], [16, 0.28], [32, 0.15], [64, 0.07]].map(([P, a], i) => ({ P, a, g: lat(P, seed + i * 17) }));
  const sample = (o, u, v) => {
    const x = u * o.P, y = v * o.P, xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf), P = o.P;
    const g = (i, j) => o.g[((j % P + P) % P) * P + ((i % P + P) % P)];
    return lerp(lerp(g(xi, yi), g(xi + 1, yi), sx), lerp(g(xi, yi + 1), g(xi + 1, yi + 1), sx), sy);
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0; for (const o of octs) v += (1 - Math.abs(sample(o, x / N, y / N) * 2 - 1)) * o.a;
    const i = (y * N + x) * 4; d[i] = d[i + 1] = d[i + 2] = clamp(v * 255, 0, 255); d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
U.uNormTex.value = rippleTexture(128, 42);
U.uFoamTex.value = foamTexture(128, 7);

const oceanMat = new THREE.ShaderMaterial({
  uniforms: U, side: THREE.DoubleSide, fog: false,
  vertexShader: `
uniform float uTime; uniform vec4 uW[6]; uniform vec4 uW2[6]; uniform vec3 uCamPos;
uniform vec4 uBoat; uniform vec4 uHullC; uniform mat4 uBoatInv; uniform float uHullMask; uniform float uBoatUpY;
varying vec3 vPos; varying vec3 vN; varying float vJac; varying float vH; varying vec2 vBase;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
  vec2 xz = p.xz; vBase = xz;
  float dist = length(xz - uCamPos.xz);
  vec3 disp = vec3(0.0); float nx = 0.0, nz = 0.0, ny = 0.0, jxx = 0.0, jzz = 0.0, jxz = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 a = uW[i]; vec4 b = uW2[i];
    float fade = 1.0 - smoothstep(b.w * 7.0, b.w * 18.0, dist);
    float amp = a.w * fade;
    float f = a.z * (dot(a.xy, xz) - b.x * uTime) + b.z;
    float c = cos(f), s = sin(f);
    float qa = b.y * amp;
    disp.x += a.x * qa * c; disp.z += a.y * qa * c; disp.y += amp * s;
    float wa = a.z * amp, wqs = b.y * wa * s;
    nx += a.x * wa * c; nz += a.y * wa * c; ny += wqs;
    jxx += a.x * a.x * wqs; jzz += a.y * a.y * wqs; jxz += a.x * a.y * wqs;
  }
  p += disp;
  vN = vec3(-nx, 1.0 - ny, -nz);
  vJac = (1.0 - jxx) * (1.0 - jzz) - jxz * jxz;
  vH = disp.y;
  vec2 bd = p.xz - uBoat.xy;
  if (uHullMask > 0.001 && dot(bd, bd) < 169.0) {
    vec3 lp = (uBoatInv * vec4(p, 1.0)).xyz;
    float depress = 0.0;
    if (uHullC.z > 0.5) {
      float zc = clamp(lp.z, -3.6, 3.6);
      float t = abs(zc) / 3.6;
      float hb = 0.5 * pow(max(0.0, 1.0 - pow(t, 2.3)), 0.62);
      float gy = 0.42 + 0.42 * pow(t, 4.0) - 0.08;
      float mx = 1.0 - smoothstep(hb + 0.15, hb + 1.6, abs(lp.x));
      float mz = 1.0 - smoothstep(3.55, 4.8, abs(lp.z));
      float m = mx * mz;
      if (m > 0.0 && lp.y > gy) depress = max(depress, (lp.y - gy) * m);
    } else {
      float zc = clamp(lp.z, -7.5, 7.5);
      float tf = (zc + 7.5) / 15.0;
      float bow = pow(min(1.0, tf / 0.55), 0.55);
      float stern = 0.72 + 0.28 * min(1.0, (1.0 - tf) / 0.12);
      float hb = 0.42 * bow * (tf > 0.88 ? stern : 1.0);
      float topH = 0.52 + 0.14 * bow;
      float mH = (1.0 - smoothstep(hb + 0.15, hb + 1.8, abs(abs(lp.x) - 4.4))) * (1.0 - smoothstep(7.4, 9.0, abs(lp.z)));
      if (mH > 0.0 && lp.y > topH) depress = max(depress, (lp.y - topH) * mH);
      float mT = (1.0 - smoothstep(4.2, 5.6, abs(lp.x))) * (1.0 - smoothstep(3.3, 4.7, abs(lp.z - 0.4)));
      if (mT > 0.0 && lp.y > 0.56) depress = max(depress, (lp.y - 0.56) * mT);
    }
    p.y -= (depress / max(uBoatUpY, 0.55)) * uHullMask;
  }
  vPos = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,
  fragmentShader: SKY_GLSL + NOISE_GLSL + `
uniform float uTime; uniform vec3 uCamPos; uniform vec3 uDeep; uniform vec3 uSss; uniform float uFogD;
uniform float uChop; uniform float uWindAng; uniform sampler2D uDepth; uniform vec4 uBox;
uniform sampler2D uNormTex; uniform sampler2D uFoamTex; uniform float uFoamJ;
uniform vec4 uTrail[${TRAIL_N}]; uniform vec4 uBoat; uniform vec2 uShadowOff; uniform vec4 uSailSh;
uniform vec3 uGust; uniform vec3 uFloatImm; uniform float uRain; uniform float uStreak; uniform float uLight; uniform vec4 uHullC; uniform vec4 uHullS; uniform vec3 uBeams;
uniform sampler2D uFoamMap; uniform vec3 uFoamC; uniform vec2 uFoamD;
uniform mat4 uBoatInv; uniform float uHullMask; uniform float uShadowFade;
varying vec3 vPos; varying vec3 vN; varying float vJac; varying float vH; varying vec2 vBase;
float gustF(vec2 p) {
  vec2 q = p - uGust.xy * uGust.z * uTime;
  return sin(q.x * 0.0131 + q.y * 0.0047 + 1.3) * sin(q.x * -0.0051 + q.y * 0.0117 + 0.4) * 0.7 + sin(q.x * 0.0213 - q.y * 0.0161 + 2.1) * 0.3;
}

vec2 ripple(vec2 p, vec2 d, vec2 e, float tile, float spd, float t) {
  vec2 uv = vec2(dot(p, d), dot(p, e)) / tile - vec2(t * spd / tile, 0.0);
  vec2 g = (texture2D(uNormTex, uv).rg - 0.5) * 4.0;
  return d * g.x + e * g.y;
}
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}
void main() {
  vec2 bp0 = vPos.xz - uBoat.xy;
  if (uHullMask > 0.001 && dot(bp0, bp0) < 100.0) {
    vec3 lp = (uBoatInv * vec4(vPos, 1.0)).xyz;
    if (uHullC.z > 0.5) {
      if (abs(lp.z) < 3.56) {
        float t = abs(lp.z) / 3.6;
        float hb = 0.5 * pow(max(0.0, 1.0 - pow(t, 2.3)), 0.62);
        float gy = 0.42 + 0.42 * pow(t, 4.0);
        float ky = -0.36 * pow(max(0.0, 1.0 - t * t), 0.55) + 0.1 * pow(t, 3.0);
        if (abs(lp.x) < hb * 0.96 && lp.y < gy + 0.04 && lp.y > ky - 0.15) discard;
      }
    } else {
      if (abs(lp.z) < 7.42) {
        float tf = (lp.z + 7.5) / 15.0;
        float bow = pow(min(1.0, tf / 0.55), 0.55);
        float stern = 0.72 + 0.28 * min(1.0, (1.0 - tf) / 0.12);
        float hb = 0.42 * bow * (tf > 0.88 ? stern : 1.0);
        float topY = 0.55 + 0.18 * bow;
        float botY = 0.55 - 0.62 * pow(min(1.0, tf / 0.4), 0.4);
        if (abs(abs(lp.x) - 4.4) < hb * 0.94 && lp.y < topY + 0.02 && lp.y > botY - 0.1) discard;
      }
      if (abs(lp.x) < 0.34 && lp.z > -2.88 && lp.z < 3.68 && lp.y > 0.58 && lp.y < 1.12) discard;
    }
  }
  vec3 V = uCamPos - vPos; float dist = length(V); V /= dist;
  vec3 N = normalize(vN);

  // --- 細波紋：三層不同尺度、不同方向漂移的法線貼圖 ---
  vec2 d1 = vec2(sin(uWindAng), -cos(uWindAng)), e1 = vec2(-d1.y, d1.x);
  vec2 d2 = vec2(sin(uWindAng + 0.6), -cos(uWindAng + 0.6)), e2 = vec2(-d2.y, d2.x);
  vec2 d3 = vec2(sin(uWindAng - 0.9), -cos(uWindAng - 0.9)), e3 = vec2(-d3.y, d3.x);
  float near = 1.0 - smoothstep(30.0, 140.0, dist);
  vec2 g = ripple(vPos.xz, d1, e1, 13.0, 1.1, uTime) * 0.055
         + ripple(vPos.xz, d2, e2, 4.7, 0.7, uTime) * 0.045;
  if (near > 0.0) g += ripple(vPos.xz, d3, e3, 1.7, 0.45, uTime) * 0.035 * near;   // 最細的一層只在近處取樣
  float gs = gustF(vPos.xz);
  float rs = (0.55 + 0.45 * uChop) * mix(0.55, 1.0, 1.0 - smoothstep(200.0, 1400.0, dist) * (1.0 - 0.4 * uStreak)) * (0.62 + 0.6 * (gs * 0.5 + 0.5));
  rs *= mix(1.0, 0.6, smoothstep(40.0, 300.0, dist) * uStreak);   // 強風時遠處波紋太密會閃爍，適度收斂
  if (uRain > 0.0) {
    // 大雨會壓平海面上最細的波紋，只留下雨點打出的小坑：近處加一點細碎擾動，遠處不加（否則會變成雜訊般的閃點）
    float rnear = 1.0 - smoothstep(12.0, 55.0, dist);
    vec2 rp = vPos.xz * 2.4 + vec2(uTime * 3.0, -uTime * 2.0);
    g = g * (1.0 - 0.35 * uRain) + (vec2(vn(rp), vn(rp + 31.7)) - 0.5) * 0.07 * uRain * rnear;
  }
  N = normalize(N + vec3(-g.x, 0.0, -g.y) * rs);

  // --- 地形深度（淺水） ---
  vec2 uv = (vPos.xz - uBox.xy) / uBox.zw;
  float th = -40.0;
  if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) th = texture2D(uDepth, uv).r * 80.0 - 40.0;
  float depth = -th;

  // --- 船的陰影與船身周圍的水線泡沫 ---
  vec2 bp = vPos.xz - uBoat.xy;
  float sp = sin(uBoat.z), cp = cos(uBoat.z);
  float shadow = 0.0;
  float bd2 = dot(bp, bp);
  if (bd2 < 160.0 * 160.0) {
    vec2 sq = bp - uShadowOff;
    float sf = sq.x * sp - sq.y * cp, sr = sq.x * cp + sq.y * sp;
    float eh = (sr / (uHullC.x * 1.2)) * (sr / (uHullC.x * 1.2)) + (sf / (uHullC.y + 0.05)) * (sf / (uHullC.y + 0.05));
    shadow = smoothstep(1.25, 0.7, eh) * uHullC.z;
    float ef = (abs(sr) - uHullS.x) / (uHullS.y * 1.2); ef = ef * ef + (sf / (uHullS.z + 0.05)) * (sf / (uHullS.z + 0.05));
    shadow = max(shadow, smoothstep(1.3, 0.6, ef) * 0.8);
    float beam = min(abs(sf - uBeams.x), abs(sf - uBeams.y));
    shadow = max(shadow, step(abs(sr), uBeams.z) * smoothstep(0.16, 0.05, beam) * 0.7);
    shadow = max(shadow, smoothstep(0.9, 0.3, segDist(vPos.xz, uSailSh.xy, uSailSh.zw)) * 0.85);
    shadow *= uShadowFade;
  }

  // --- 光照 ---
  vec3 L = uSunDir;
  float ndv = max(dot(N, V), 0.0);
  float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
  vec3 R = reflect(-V, N); R.y = abs(R.y);
  vec3 refl = skyFull(R, vPos, 0.0);                                   // 倒影裡也看得到雲
  float lit = (1.0 - shadow * 0.8) * (1.0 - 0.6 * cloudShade(vPos.xz));
  // 水體：深處偏藍，浪峰受光面帶透光的藍綠（次表面散射）
  float crest = clamp(vH * 0.45 + 0.45, 0.0, 1.0);
  float thru = pow(max(dot(V, -L) * 0.5 + 0.5, 0.0), 4.0);
  float facing = max(dot(N, L), 0.0);
  vec3 water = uDeep * (0.75 + 0.35 * N.y);
  water += uSss * (smoothstep(0.12, 0.92, crest) * (0.35 + 1.25 * thru) + facing * 0.14) * lit;
  float sh = 1.0 - smoothstep(0.5, 14.0, depth);
  water = mix(water, vec3(0.10, 0.50, 0.48) * (0.7 + 0.3 * lit), sh * 0.75);
  vec3 col = mix(water, refl, fres);
  col *= 1.0 - shadow * 0.12;
  // 陣風區水面較粗糙、反光較少而顯得較暗（風紋），無風區較平滑發亮
  col *= 1.0 - 0.13 * smoothstep(0.15, 0.85, gs) * (1.0 - smoothstep(300.0, 1600.0, dist)) + 0.05 * smoothstep(-0.3, -0.85, gs);
  // 太陽高光：遠處粗糙度提高，避免閃爍；近處細碎的波光
  vec3 H = normalize(L + V);
  float shin = mix(1400.0, 220.0, smoothstep(10.0, 900.0, dist));
  float spec = pow(max(dot(N, H), 0.0), shin) * shin * 0.0045 + pow(max(dot(R, L), 0.0), 80.0) * 0.14;
  col += uSunCol * min(spec * fres * 4.0, 5.0) * lit * smoothstep(0.45, 0.85, uLight);

  // --- 白沫：碎浪（雅可比）＋岸邊＋航跡＋船身 ---
  vec2 fu = vPos.xz / 9.0 + d1 * uTime * 0.05;
  float ft = texture2D(uFoamTex, fu).r * 0.6 + texture2D(uFoamTex, vPos.xz / 3.1 - d1 * uTime * 0.03).r * 0.4;
  // 船附近用「泡沫累積圖」：航跡、船身浪花、碎浪白沫會殘留、擴散再慢慢消失；遠處才用即時的碎浪判斷
  vec2 fuv = (vBase - uFoamD - uFoamC.xy + g * 6.0) / uFoamC.z + 0.5;   // 泡沫隨表層流漂移，並被細波紋輕微扭動
  float inside = smoothstep(0.5, 0.43, max(abs(fuv.x - 0.5), abs(fuv.y - 0.5)));
  float capMap = 0.0, wakeMap = 0.0;
  if (inside > 0.0) { vec2 fm = texture2D(uFoamMap, fuv).rg; wakeMap = fm.r * inside; capMap = fm.g * inside; }
  float cap = max(capMap, smoothstep(uFoamJ + 0.025, uFoamJ - 0.07, vJac) * smoothstep(-0.1, 0.35, vH) * 0.58 * (1.0 - inside));
  float shore = smoothstep(2.6, 0.2, depth + (ft - 0.5) * 2.4 - 0.35 * sin(uTime * 1.2 + (vPos.x + vPos.z) * 0.06));
  float wakeAmt = clamp(max(shore, wakeMap), 0.0, 1.0);
  // 碎浪白沫的紋理：強風時沿風向拉長成條紋（蒲福 7 級以上的典型海面），並且比較破碎
  vec2 sq = vec2(dot(vPos.xz, d1) * mix(1.0, 0.18, uStreak), dot(vPos.xz, e1));
  float ftc = mix(ft, texture2D(uFoamTex, sq / 6.0 + vec2(uTime * 0.05, 0.0)).r * 0.65 + texture2D(uFoamTex, sq / 2.2).r * 0.35, uStreak);
  float foamW = smoothstep(1.0 - wakeAmt * 0.85, 1.12 - wakeAmt * 0.85, ft) * (0.25 + 0.7 * wakeAmt);
  float foamC = smoothstep(1.0 - cap * 0.78, 1.16 - cap * 0.78, ftc) * (0.2 + 0.62 * cap);
  float foam = max(foamW, foamC);
  foam *= 1.0 - smoothstep(600.0, 1600.0, dist) * 0.7;
  vec3 foamCol = vec3(0.93, 0.96, 0.98) * (0.58 + 0.42 * facing * lit) + skyCol(vec3(0.0, 1.0, 0.0)) * 0.12;
  col = mix(col, foamCol, clamp(foam, 0.0, 1.0));

  float fog = 1.0 - exp(-pow(uFogD * dist, 2.0));
  if (fog > 0.002) col = mix(col, skyCol(normalize(vec3(-V.x, 0.015, -V.z))), fog);   // 近處不必算霧色
  gl_FragColor = vec4(filmic(col), 1.0);
}`
});
const ocean = new THREE.Mesh(oceanGeometry(lowPower ? 105 : 140, lowPower ? 120 : 168), oceanMat);
ocean.frustumCulled = false; ocean.renderOrder = 2;
scene.add(ocean);

// ---------------- Foam accumulation map ----------------
// 以船為中心、256 m 見方的俯視貼圖，每幀更新一次：舊的泡沫慢慢衰減、擴散，再疊上新的航跡、船身浪花與碎浪。
// 這樣每個海面像素只要讀一次貼圖，不必每個像素都去算 19 段航跡；而且泡沫會真的「留下來」。
const FOAM_N = lowPower ? 256 : 384, FOAM_S = 256;
const foamOpts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, type: THREE.UnsignedByteType, depthBuffer: false, stencilBuffer: false, generateMipmaps: false };
const foamRT = [new THREE.WebGLRenderTarget(FOAM_N, FOAM_N, foamOpts), new THREE.WebGLRenderTarget(FOAM_N, FOAM_N, foamOpts)];
let foamIdx = 0;
const foamCtr = new THREE.Vector2();
const foamUni = {
  uW: U.uW, uW2: U.uW2, uTime: U.uTime, uTrail: U.uTrail, uBoat: U.uBoat, uHullC: U.uHullC, uHullS: U.uHullS, uFloatImm: U.uFloatImm, uFoamJ: U.uFoamJ,
  uTrailBox: { value: new THREE.Vector4() },
  uDrift: { value: new THREE.Vector2() },
  uPrev: { value: null }, uFC: { value: new THREE.Vector3(0, 0, FOAM_S) }, uShift: { value: new THREE.Vector2() }, uDt: { value: 0 }, uTexel: { value: 1 / FOAM_N }
};
const foamMat = new THREE.ShaderMaterial({
  uniforms: foamUni, depthTest: false, depthWrite: false,
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
uniform sampler2D uPrev; uniform vec3 uFC; uniform vec2 uDrift; uniform vec2 uShift; uniform float uDt; uniform float uTexel; uniform float uTime;
uniform vec4 uW[6]; uniform vec4 uW2[6]; uniform vec4 uTrail[${TRAIL_N}]; uniform vec4 uBoat; uniform vec4 uHullC; uniform vec4 uHullS; uniform vec3 uFloatImm; uniform float uFoamJ; uniform vec4 uTrailBox;
varying vec2 vUv;
float hsh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  vec2 p = uFC.xy + (vUv - 0.5) * uFC.z + uDrift;   // 貼圖存在「跟著水漂」的座標系裡
  vec2 q = vUv + uShift;
  vec2 prev = vec2(0.0);
  if (q.x > uTexel && q.y > uTexel && q.x < 1.0 - uTexel && q.y < 1.0 - uTexel) {
    // 輕微擴散：泡沫會慢慢暈開變寬
    float w = min(0.05, uDt * 1.2);
    prev = texture2D(uPrev, q).rg * (1.0 - 4.0 * w)
         + (texture2D(uPrev, q + vec2(uTexel, 0.0)).rg + texture2D(uPrev, q - vec2(uTexel, 0.0)).rg
          + texture2D(uPrev, q + vec2(0.0, uTexel)).rg + texture2D(uPrev, q - vec2(0.0, uTexel)).rg) * w;
  }
  float dith = (hsh(vUv * 517.0 + fract(uTime * 7.13)) - 0.5) / 255.0;   // 抖動，避免 8 位元精度讓衰減卡住
  // R：航跡與船身浪花，約 7 秒消散；G：碎浪白沫，約 2.5 秒消散
  float R = prev.r * exp(-uDt / 7.0) - uDt * 0.012 + dith;
  float G = prev.g * exp(-uDt / 2.5) - uDt * 0.02 + dith;

  // 碎浪：和海面頂點著色器相同的雅可比行列式判斷
  float jxx = 0.0, jzz = 0.0, jxz = 0.0, hy = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 a = uW[i]; vec4 b = uW2[i];
    float f = a.z * (dot(a.xy, p) - b.x * uTime) + b.z;
    float s = sin(f), wqs = b.y * a.z * a.w * s;
    jxx += a.x * a.x * wqs; jzz += a.y * a.y * wqs; jxz += a.x * a.y * wqs; hy += a.w * s;
  }
  float J = (1.0 - jxx) * (1.0 - jzz) - jxz * jxz;
  G = max(G, smoothstep(uFoamJ + 0.03, uFoamJ - 0.09, J) * smoothstep(-0.1, 0.35, hy) * 0.58);

  // 船身與浮木／雙船身周圍的浪花（只在船附近 14 m 內計算）
  vec2 bp = p - uBoat.xy;
  float R0 = R;
  if (dot(bp, bp) < 196.0) {
  float sp = sin(uBoat.z), cp = cos(uBoat.z);
  float f = bp.x * sp - bp.y * cp, r = bp.x * cp + bp.y * sp;
  float spd = clamp(uBoat.w / 4.0, 0.0, 1.3);
  float e = (r / uHullC.x) * (r / uHullC.x) + (f / uHullC.y) * (f / uHullC.y);
  float ring = smoothstep(0.95, 1.25, e) * smoothstep(2.2 + spd * 1.5, 1.0, e);
  float hullFoam = ring * (0.1 + 0.5 * spd) * (0.35 + 0.65 * smoothstep(-1.0, 3.5, f)) * uHullC.z;
  float e2 = (abs(r) - uHullS.x) / uHullS.y; e2 = e2 * e2 + (f / uHullS.z) * (f / uHullS.z);
  float imm = r > 0.0 ? uFloatImm.y : uFloatImm.x;
  hullFoam = max(hullFoam, smoothstep(0.9, 1.3, e2) * smoothstep(3.0, 1.0, e2) * (0.08 + 0.4 * spd) * clamp(imm, 0.0, 1.4));
  hullFoam *= mix(1.0, 0.7 + 0.8 * uFloatImm.z, smoothstep(0.0, 3.0, f));
  R = max(R, hullFoam);
  }
  // 航跡：年輕的部分依年齡展開成 V 形，較舊的部分交給累積圖自然消散
  float wake = 0.0;
  // 只有落在航跡外框內的格子才需要逐段計算
  if (p.x > uTrailBox.x && p.y > uTrailBox.y && p.x < uTrailBox.z && p.y < uTrailBox.w) {
    for (int i = 0; i < ${TRAIL_N - 1}; i++) {
      vec4 A = uTrail[i]; vec4 B = uTrail[i + 1];
      vec2 pa = p - A.xy, ba = B.xy - A.xy;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
      float dd = length(pa - ba * h);
      float age = mix(A.z, B.z, h), sv = min(A.w, B.w);
      float w = 0.45 + age * 0.32;
      float decay = exp(-age * 0.22) * clamp((sv - 0.8) / 4.0, 0.0, 1.0);
      float core = smoothstep(w, w * 0.1, dd) * 0.62;
      float arm = exp(-pow((dd - w * 1.8) / (0.3 + age * 0.08), 2.0)) * 0.45;
      wake = max(wake, (core + arm) * decay);
    }
  }
  R = max(R, wake);
  gl_FragColor = vec4(clamp(R, 0.0, 1.0), clamp(G, 0.0, 1.0), 0.0, 1.0);
}`
});
const foamScene = new THREE.Scene(), foamCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const foamQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), foamMat); foamQuad.frustumCulled = false; foamScene.add(foamQuad);
for (const rt of foamRT) { renderer.setRenderTarget(rt); renderer.clear(); }
renderer.setRenderTarget(null);
U.uFoamMap.value = foamRT[0].texture;
// 表層漂流：風吹水面的漂流（約風速 3%）＋波浪的斯托克斯漂流（各成分 ω·k·a² 相加），方向朝下風
const foamDrift = new THREE.Vector2(), _drift = { x: 0, z: 0 };
function surfaceDrift() {
  let stokes = 0;
  for (const w of env.waves) stokes += Math.sqrt(G * w.k) * w.k * w.a * w.a;
  const a = env.windBase * D2R, s = 0.03 * env.windSpeed + stokes;
  _drift.x = -Math.sin(a) * s; _drift.z = Math.cos(a) * s;
  return _drift;
}
function updateFoamMap(dt) {
  const tx = FOAM_S / FOAM_N;
  const dv = surfaceDrift();
  foamDrift.x += dv.x * dt; foamDrift.y += dv.z * dt;
  const mx = st.x - foamDrift.x, mz = st.z - foamDrift.y;
  const cx = Math.round(mx / tx) * tx, cz = Math.round(mz / tx) * tx;   // 對齊網格，平移時不會糊掉
  foamUni.uDrift.value.copy(foamDrift);
  foamUni.uShift.value.set((cx - foamCtr.x) / FOAM_S, (cz - foamCtr.y) / FOAM_S);
  foamCtr.set(cx, cz);
  foamUni.uFC.value.set(cx, cz, FOAM_S);
  foamUni.uPrev.value = foamRT[foamIdx].texture;
  foamUni.uDt.value = dt;
  // 航跡外框（加上最寬的展開寬度），框外的格子跳過逐段計算
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9, wmax = 0;
  for (const t of trail) { if (t.spd <= 0.8 || t.age > 40) continue; x0 = Math.min(x0, t.x); z0 = Math.min(z0, t.z); x1 = Math.max(x1, t.x); z1 = Math.max(z1, t.z); wmax = Math.max(wmax, (0.45 + t.age * 0.32) * 1.8 + 0.3 + t.age * 0.16); }
  if (x1 < x0) foamUni.uTrailBox.value.set(0, 0, -1, -1);
  else foamUni.uTrailBox.value.set(x0 - wmax, z0 - wmax, x1 + wmax, z1 + wmax);
  renderer.setRenderTarget(foamRT[1 - foamIdx]); renderer.render(foamScene, foamCam); renderer.setRenderTarget(null);
  foamIdx = 1 - foamIdx;
  U.uFoamMap.value = foamRT[foamIdx].texture; U.uFoamC.value.set(cx, cz, FOAM_S); U.uFoamD.value.copy(foamDrift);
}

// ---------------- Sun glare ----------------
// 太陽周圍的柔光：加色混合的大片光暈，被山或船擋住時會被遮住；太陽躲進雲裡時變淡
const glareTex = canvasTex(256, 256, (g, w, h) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,250,235,0.32)'); gr.addColorStop(0.025, 'rgba(255,244,220,0.2)');
  gr.addColorStop(0.1, 'rgba(255,236,205,0.1)'); gr.addColorStop(0.35, 'rgba(255,228,195,0.035)'); gr.addColorStop(1, 'rgba(255,220,180,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});
const glare = new THREE.Sprite(new THREE.SpriteMaterial({ map: glareTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
glare.scale.set(5200, 5200, 1); glare.renderOrder = 60; scene.add(glare);
const GLARE = { calm: 0.8, moderate: 0.7, rough: 0.3, storm: 0, harbor: 0.8 };
// 在 CPU 讀同一張雲貼圖：算太陽在某點上空是不是被雲擋住（和著色器裡的雲影公式相同）
function cloudShadeCPU(x, z) {
  const tex = U.uCloudTex.value; if (!tex) return 0;
  const d = tex.image.data, N = tex.image.width;
  const px = x + sunDir.x / sunDir.y * 1500, pz = z + sunDir.z / sunDir.y * 1500;
  let u = ((px / 520 + U.uCloudOff.value.x) / 8) * N - 0.5, v = ((pz / 520 + U.uCloudOff.value.y) / 8) * N - 0.5;
  const i0 = Math.floor(u), j0 = Math.floor(v), fu = u - i0, fv = v - j0;
  const at = (i, j) => d[((((j % N) + N) % N) * N + (((i % N) + N) % N)) * 4] / 255;
  const n = lerp(lerp(at(i0, j0), at(i0 + 1, j0), fu), lerp(at(i0, j0 + 1), at(i0 + 1, j0 + 1), fu), fv);
  return smooth((n - U.uCloudCov.value) / 0.16);
}
let sunCover = 0;

// ---------------- GPU Geometry Builders ----------------
function bakeGeo(geo, pos, rot, scl) {
  if (scl) {
    geo.scale(scl[0], scl[1], scl[2]);
    if (scl[0] * scl[1] * scl[2] < 0) {
      if (!geo.index) {
        const c = geo.attributes.position.count, idx = new Uint16Array(c);
        for (let i = 0; i < c; i++) idx[i] = i;
        geo.setIndex(new THREE.BufferAttribute(idx, 1));
      }
      const a = geo.index.array;
      for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; }
      geo.index.needsUpdate = true;
    }
    geo.computeVertexNormals();
  }
  if (rot) { if (rot[2]) geo.rotateZ(rot[2]); if (rot[1]) geo.rotateY(rot[1]); if (rot[0]) geo.rotateX(rot[0]); }
  if (pos) geo.translate(pos[0], pos[1], pos[2]);
  return geo;
}
function mergeGeos(geos) {
  let totalV = 0, totalI = 0;
  for (const g of geos) {
    if (!g.attributes.normal) g.computeVertexNormals();
    const nv = g.attributes.position.count;
    totalV += nv;
    totalI += g.index ? g.index.count : nv;
  }
  const pos = new Float32Array(totalV * 3), nrm = new Float32Array(totalV * 3), uv = new Float32Array(totalV * 2);
  const idx = totalV > 65535 ? new Uint32Array(totalI) : new Uint16Array(totalI);
  let vOff = 0, iOff = 0;
  for (const g of geos) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    pos.set(p.array.subarray(0, p.count * 3), vOff * 3);
    nrm.set(n.array.subarray(0, p.count * 3), vOff * 3);
    if (u) uv.set(u.array.subarray(0, p.count * 2), vOff * 2);
    if (g.index) {
      const a = g.index.array, cnt = g.index.count;
      for (let k = 0; k < cnt; k++) idx[iOff + k] = a[k] + vOff;
      iOff += cnt;
    } else {
      for (let k = 0; k < p.count; k++) idx[iOff + k] = k + vOff;
      iOff += p.count;
    }
    vOff += p.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
function curvedTubeGeo(pts, r0, r1, segs = 16, radSegs = 8, cap = true) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const sampled = curve.getSpacedPoints(segs);
  const pos = [], uvs = [], idx = [];
  const tan = new THREE.Vector3(), nrm = new THREE.Vector3(), bin = new THREE.Vector3(), tmp = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const u = i / segs, p = sampled[i];
    if (i === 0) tan.subVectors(sampled[1], sampled[0]).normalize();
    else if (i === segs) tan.subVectors(sampled[segs], sampled[segs - 1]).normalize();
    else tan.subVectors(sampled[i + 1], sampled[i - 1]).normalize();
    if (i === 0) {
      tmp.set(Math.abs(tan.y) < 0.9 ? 0 : 1, Math.abs(tan.y) < 0.9 ? 1 : 0, 0);
      nrm.crossVectors(tmp, tan).normalize();
    } else {
      nrm.addScaledVector(tan, -nrm.dot(tan)).normalize();
    }
    bin.crossVectors(tan, nrm).normalize();
    const rad = typeof r0 === 'function' ? r0(u) : lerp(r0, r1, u);
    for (let j = 0; j <= radSegs; j++) {
      const a = (j / radSegs) * TAU, ca = Math.cos(a), sa = Math.sin(a);
      pos.push(p.x + (nrm.x * ca + bin.x * sa) * rad, p.y + (nrm.y * ca + bin.y * sa) * rad, p.z + (nrm.z * ca + bin.z * sa) * rad);
      uvs.push(u * 2, j / radSegs);
    }
  }
  const stride = radSegs + 1;
  for (let i = 0; i < segs; i++) for (let j = 0; j < radSegs; j++) {
    const a = i * stride + j, b = a + stride;
    idx.push(a, a + 1, b, a + 1, b + 1, b);
  }
  if (cap) {
    for (const end of [0, 1]) {
      const ring = end ? segs * stride : 0, p = end ? sampled[segs] : sampled[0];
      const ci = pos.length / 3;
      pos.push(p.x, p.y, p.z); uvs.push(end, 0.5);
      for (let j = 0; j < radSegs; j++) {
        if (end) idx.push(ci, ring + j + 1, ring + j);
        else idx.push(ci, ring + j, ring + j + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function airfoilBladeGeo(len, chord0, chord1, thick = 0.13, sweepZ = 0, segSpan = 10, segProf = 16) {
  const pos = [], uvs = [], idx = [];
  for (let k = 0; k <= segSpan; k++) {
    const t = k / segSpan, yy = -t * len, c = lerp(chord0, chord1, t), sw = sweepZ * t;
    for (let j = 0; j <= segProf; j++) {
      const a = (j / segProf) * TAU, xc = (1 - Math.cos(a)) * 0.5;
      const th = thick * c * (0.2969 * Math.sqrt(xc) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc ** 3 - 0.1015 * xc ** 4) * 5;
      pos.push(Math.sin(a) >= 0 ? th : -th, yy, (xc - 0.25) * c + sw);
      uvs.push(xc, t);
    }
  }
  const stride = segProf + 1;
  for (let k = 0; k < segSpan; k++) for (let j = 0; j < segProf; j++) {
    const a = k * stride + j, b = a + 1, c = a + stride, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  // 兩端蓋
  for (const end of [0, 1]) {
    const ring = end ? segSpan * stride : 0, cy = end ? -len : 0, cz = (end ? sweepZ : 0) + (end ? chord1 : chord0) * 0.2;
    const ci = pos.length / 3;
    pos.push(0, cy, cz); uvs.push(0.5, end);
    for (let j = 0; j < segProf; j++) {
      if (end) idx.push(ci, ring + j, ring + j + 1);
      else idx.push(ci, ring + j + 1, ring + j);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function segGeo(ax, ay, az, bx, by, bz, r, radSegs = 6) {
  const dx = bx - ax, dy = by - ay, dz = bz - az, len = Math.hypot(dx, dy, dz) || 1;
  const tx = dx / len, ty = dy / len, tz = dz / len;
  const rx = Math.abs(ty) < 0.9 ? 0 : 1, ry = Math.abs(ty) < 0.9 ? 1 : 0;
  let nx = ry * tz, ny = -rx * tz, nz = rx * ty - ry * tx;
  const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
  const kx = ty * nz - tz * ny, ky = tz * nx - tx * nz, kz = tx * ny - ty * nx;
  const pos = [], nrm = [], uv = [], idx = [];
  for (let i = 0; i < 2; i++) {
    const px = i ? bx : ax, py = i ? by : ay, pz = i ? bz : az;
    for (let j = 0; j <= radSegs; j++) {
      const a = (j / radSegs) * TAU, ca = Math.cos(a), sa = Math.sin(a);
      const vx = nx * ca + kx * sa, vy = ny * ca + ky * sa, vz = nz * ca + kz * sa;
      pos.push(px + vx * r, py + vy * r, pz + vz * r);
      nrm.push(vx, vy, vz); uv.push(i, j / radSegs);
    }
  }
  const s = radSegs + 1;
  for (let j = 0; j < radSegs; j++) idx.push(j, j + 1, s + j, j + 1, s + j + 1, s + j);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// ---------------- Boat model ----------------
const outriggerBoat = new THREE.Group(); outriggerBoat.rotation.order = 'YXZ'; scene.add(outriggerBoat);
let boat = outriggerBoat;
const HL = 3.6;
function halfBeam(z) { const t = Math.abs(z) / HL; return 0.5 * Math.pow(Math.max(0, 1 - Math.pow(t, 2.3)), 0.62); }
function gunY(z) { const t = z / HL; return 0.42 + 0.42 * Math.pow(t, 4); }
function keelY(z) { const t = Math.abs(z) / HL; return -0.36 * Math.pow(Math.max(0, 1 - t * t), 0.55) + 0.1 * Math.pow(t, 3); }
{
  const NS = 32, NM = 16;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= NS; i++) {
    const z = -HL + (i / NS) * HL * 2;
    const b = halfBeam(z), gy = gunY(z), ky = keelY(z);
    for (let j = 0; j <= NM; j++) {
      const ph = -Math.PI / 2 + (j / NM) * Math.PI;
      pos.push(b * Math.sin(ph), gy - (gy - ky) * Math.pow(Math.cos(ph), 0.75), z);
      uv.push(i / NS, j / NM);
    }
  }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NM; j++) {
    const a = i * (NM + 1) + j, b = a + NM + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const hull = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
    map: outriggerHullTex, roughnessMap: outriggerHullRough, bumpMap: woodBump, bumpScale: 0.024,
    roughness: 1.0, metalness: 0.02, envMapIntensity: 1.05, side: THREE.DoubleSide
  }));
  boat.add(hull);

  // water-mask cap: writes depth only for rival outriggers (player hull uses exact shader cutout)
  const cpos = [], cidx = [];
  for (let i = 0; i <= NS; i++) {
    const z = -HL + (i / NS) * HL * 2, b = halfBeam(z) * 0.98, y = gunY(z) - 0.03;
    cpos.push(-b, y, z, b, y, z);
  }
  for (let i = 0; i < NS; i++) { const a = i * 2; cidx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const cg = new THREE.BufferGeometry();
  cg.setAttribute('position', new THREE.Float32BufferAttribute(cpos, 3)); cg.setIndex(cidx);
  const cap = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }));
  cap.name = 'waterCap'; cap.visible = false; cap.renderOrder = 1; boat.add(cap);
}
const darkWood = new THREE.MeshStandardMaterial({ color: 0x563925, roughness: 0.60, metalness: 0.02, bumpMap: woodBump, bumpScale: 0.018, envMapIntensity: 1.05 });
const lightWood = new THREE.MeshStandardMaterial({ color: 0x99754c, roughness: 0.64, metalness: 0.02, bumpMap: woodBump, bumpScale: 0.015, envMapIntensity: 1.0 });
const ropeMat = new THREE.MeshStandardMaterial({ color: 0xcab47b, roughness: 0.84, metalness: 0, bumpMap: sailBump, bumpScale: 0.016, envMapIntensity: 0.9, side: THREE.DoubleSide });
const FX = BOAT.floatX, MAST_Z = -0.7, MAST_H = 6.6;
{
  const darkGeos = [], lightGeos = [], ropeGeos = [];
  // 舷緣實木護欄
  for (const sx of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const z = -HL + 0.08 + (i / 14) * (HL * 2 - 0.16);
      pts.push([sx * (halfBeam(z) + 0.012), gunY(z) + 0.02, z]);
    }
    darkGeos.push(curvedTubeGeo(pts, (u) => 0.026 + 0.015 * Math.sin(u * Math.PI), null, 20, 7));
  }
  // 船首與船尾南島翹角雕飾柱
  darkGeos.push(curvedTubeGeo([[0, 0.72, -3.35], [0, 0.90, -3.64], [0, 1.24, -3.72], [0, 1.48, -3.50]], (u) => 0.056 * (1 - 0.55 * u), null, 14, 8));
  darkGeos.push(curvedTubeGeo([[0, 0.74, 3.35], [0, 0.92, 3.60], [0, 1.20, 3.68], [0, 1.38, 3.50]], (u) => 0.050 * (1 - 0.52 * u), null, 14, 8));
  // 船艙內部彎曲肋骨
  for (const rz of [-2.0, -1.0, 0.0, 1.0, 2.0]) {
    const pts = [], b = halfBeam(rz) * 0.93, gy = gunY(rz), ky = keelY(rz);
    for (let j = 0; j <= 8; j++) {
      const ph = -Math.PI * 0.46 + (j / 8) * Math.PI * 0.92;
      pts.push([b * Math.sin(ph), gy - (gy - ky) * Math.pow(Math.cos(ph), 0.75) + 0.025, rz]);
    }
    darkGeos.push(curvedTubeGeo(pts, 0.02, 0.02, 10, 6));
  }
  // 拱形跨桿（aka）與撐腳
  for (const z of [-1.35, 1.45]) {
    const gy = gunY(z);
    darkGeos.push(curvedTubeGeo([
      [-FX - 0.16, 0.28, z], [-FX * 0.65, 0.47, z], [-0.45, gy + 0.05, z], [0, gy + 0.07, z],
      [0.45, gy + 0.05, z], [FX * 0.65, 0.47, z], [FX + 0.16, 0.28, z]
    ], 0.050, 0.050, 20, 8));
    for (const sx of [-1, 1]) {
      darkGeos.push(segGeo(sx * FX, 0.30, z, sx * FX, 0.04, z, 0.032, 7));
      darkGeos.push(segGeo(sx * (FX - 0.32), 0.44, z, sx * FX, 0.10, z, 0.020, 6));
      // 船緣與浮木綁紮藤繩
      ropeGeos.push(bakeGeo(new THREE.TorusGeometry(0.068, 0.019, 5, 10), [sx * 0.44, gy + 0.05, z], [0, Math.PI / 2, 0]));
      ropeGeos.push(bakeGeo(new THREE.TorusGeometry(0.062, 0.017, 5, 10), [sx * FX, 0.28, z], [0, Math.PI / 2, 0]));
    }
  }
  // 流線尖首浮木（ama）
  const FL = 2.5, FNS = 22, FNM = 12;
  for (const sx of [-1, 1]) {
    const fpos = [], fuv = [], fidx = [];
    for (let i = 0; i <= FNS; i++) {
      const t = i / FNS, z = -FL + t * FL * 2 + 0.05;
      const bow = Math.pow(Math.sin(Math.pow(t, 0.85) * Math.PI), 0.72);
      const lift = Math.max(0, 0.35 - t) * 0.42;
      const rx = 0.17 * bow, ry = 0.145 * bow;
      for (let j = 0; j <= FNM; j++) {
        const a = (j / FNM) * TAU, ca = Math.cos(a), sa = Math.sin(a);
        const y = lift + (sa < 0 ? Math.pow(-sa, 1.35) * -ry : sa * ry * 0.85);
        fpos.push(sx * FX + ca * rx, y, z);
        fuv.push(t * 2, j / FNM);
      }
    }
    const stride = FNM + 1;
    for (let i = 0; i < FNS; i++) for (let j = 0; j < FNM; j++) {
      const a = i * stride + j, b = a + stride;
      fidx.push(a, a + 1, b, a + 1, b + 1, b);
    }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
    fg.setAttribute('uv', new THREE.Float32BufferAttribute(fuv, 2));
    fg.setIndex(fidx); fg.computeVertexNormals();
    darkGeos.push(fg);
  }
  // 錐形木桅與頂帽
  darkGeos.push(bakeGeo(new THREE.CylinderGeometry(0.046, 0.078, MAST_H, 10), [0, MAST_H / 2 - 0.1, MAST_Z]));
  darkGeos.push(bakeGeo(new THREE.CylinderGeometry(0.068, 0.052, 0.09, 10), [0, MAST_H - 0.09, MAST_Z]));
  boat.add(new THREE.Mesh(mergeGeos(darkGeos), darkWood));

  // 甲板踏板與三張橫向木座墊
  for (let k = -2; k <= 2; k++) lightGeos.push(bakeGeo(new THREE.BoxGeometry(0.60, 0.032, 0.86), [0, -0.10, k * 1.05]));
  for (const sz of [-1.25, 0.25, 1.85]) {
    const w = halfBeam(sz) * 1.92;
    lightGeos.push(bakeGeo(new THREE.BoxGeometry(w, 0.045, 0.26), [0, gunY(sz) - 0.06, sz]));
  }
  lightGeos.push(bakeGeo(new THREE.BoxGeometry(0.32, 0.08, 0.34), [0, -0.05, MAST_Z]));
  boat.add(new THREE.Mesh(mergeGeos(lightGeos), lightWood));

  // 立體 3D 桅支索
  for (const [bx, by, bz] of [
    [0, gunY(-HL + 0.22), -HL + 0.22],
    [-FX, 0.30, -1.35], [FX, 0.30, -1.35],
    [-0.45, gunY(1.8), 1.8], [0.45, gunY(1.8), 1.8]
  ]) ropeGeos.push(segGeo(0, MAST_H - 0.2, MAST_Z, bx, by, bz, 0.011, 5));
  boat.add(new THREE.Mesh(mergeGeos(ropeGeos), ropeMat));
}
// sail group (rotates with boom angle delta)
const sailGroup = new THREE.Group(); sailGroup.position.set(0, 0, MAST_Z); boat.add(sailGroup);
const BOOM_L = 3.25, BOOM_Y = 1.15;
{
  const boomParts = [
    bakeGeo(new THREE.CylinderGeometry(0.044, 0.054, BOOM_L, 8), [0, BOOM_Y, BOOM_L / 2], [Math.PI / 2, 0, 0]),
    bakeGeo(new THREE.TorusGeometry(0.08, 0.022, 6, 12, Math.PI * 1.35), [0, BOOM_Y, 0.04], [Math.PI / 2, 0, -Math.PI * 0.18])
  ];
  sailGroup.add(new THREE.Mesh(mergeGeos(boomParts), darkWood));
}
const TACK = new THREE.Vector3(0, BOOM_Y + 0.05, 0.08), HEAD = new THREE.Vector3(0, MAST_H - 0.25, 0.08), CLEW = new THREE.Vector3(0, BOOM_Y + 0.05, BOOM_L - 0.05);
const SN = 12, STN = 14;
const sailGeo = new THREE.BufferGeometry();
const sailBase = new Float32Array((SN + 1) * (STN + 1) * 3);
{
  const uvs = [], idx = [];
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  for (let j = 0; j <= STN; j++) for (let i = 0; i <= SN; i++) {
    const s = i / SN, t = j / STN;
    tmp.copy(TACK).lerp(CLEW, s); tmp2.copy(tmp).lerp(HEAD, t);
    const o = (j * (SN + 1) + i) * 3; sailBase[o] = tmp2.x; sailBase[o + 1] = tmp2.y; sailBase[o + 2] = tmp2.z;
    uvs.push(s, t);
  }
  for (let j = 0; j < STN; j++) for (let i = 0; i < SN; i++) {
    const a = j * (SN + 1) + i, b = a + SN + 1;
    idx.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const sailPosAttr = new THREE.BufferAttribute(sailBase.slice(), 3);
  if (sailPosAttr.setUsage) sailPosAttr.setUsage(THREE.DynamicDrawUsage);
  sailGeo.setAttribute('position', sailPosAttr);
  sailGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  sailGeo.setIndex(idx); sailGeo.computeVertexNormals();
}
const sailMat = new THREE.MeshStandardMaterial({ map: sailTex, bumpMap: sailBump, bumpScale: 0.018, roughness: 0.86, metalness: 0, side: THREE.DoubleSide, emissive: new THREE.Color(0x281e0f), emissiveIntensity: 0.25 });
const sail = new THREE.Mesh(sailGeo, sailMat);
sailGroup.add(sail);
// 風信帶（telltales）：帆兩面各兩條小布條。氣流順著帆面走時會平順往後飄，
// 帆收太緊（失速）下風面的會亂翻，放太鬆時上風面的會抖起來
const TT = [{ i: 3, j: 4, side: 1 }, { i: 3, j: 8, side: 1 }, { i: 3, j: 4, side: -1 }, { i: 3, j: 8, side: -1 }];
const TT_SEG = 5;
const ttPos = new Float32Array(TT.length * (TT_SEG + 1) * 2 * 3), ttCol = new Float32Array(ttPos.length);
const ttIdx = [];
TT.forEach((t, n) => {
  const base = n * (TT_SEG + 1) * 2;
  const c = t.side > 0 ? [0.1, 0.75, 0.3] : [0.9, 0.15, 0.12];
  for (let k = 0; k <= TT_SEG; k++) for (let e = 0; e < 2; e++) ttCol.set(c, (base + k * 2 + e) * 3);
  for (let k = 0; k < TT_SEG; k++) { const a = base + k * 2; ttIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
});
const ttGeo = new THREE.BufferGeometry();
const ttPosAttr = new THREE.BufferAttribute(ttPos, 3);
if (ttPosAttr.setUsage) ttPosAttr.setUsage(THREE.DynamicDrawUsage);
ttGeo.setAttribute('position', ttPosAttr);
ttGeo.setAttribute('color', new THREE.BufferAttribute(ttCol, 3));
ttGeo.setIndex(ttIdx);
const telltales = new THREE.Mesh(ttGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
telltales.frustumCulled = false; telltales.userData.noRival = true; sailGroup.add(telltales);
const ttFlut = TT.map(() => 0);
// 立體帆索（mainsheet 3D rope ribbon）：從帆桁末端拉到船尾，吃風繃直、鬆弛自然下垂
const SHEET_N = 12;
const sheetGeo = new THREE.BufferGeometry();
{
  const spos = new THREE.BufferAttribute(new Float32Array((SHEET_N + 1) * 2 * 3), 3);
  if (spos.setUsage) spos.setUsage(THREE.DynamicDrawUsage);
  sheetGeo.setAttribute('position', spos);
  const suv = [], sidx = [];
  for (let k = 0; k <= SHEET_N; k++) suv.push(k / SHEET_N, 0, k / SHEET_N, 1);
  for (let k = 0; k < SHEET_N; k++) { const a = k * 2; sidx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  sheetGeo.setAttribute('uv', new THREE.Float32BufferAttribute(suv, 2));
  sheetGeo.setIndex(sidx);
}
const sheetLine = new THREE.Mesh(sheetGeo, ropeMat);
sheetLine.frustumCulled = false; sheetLine.userData.noRival = true; boat.add(sheetLine);

// pennant at masthead (points where apparent wind blows)
const pennant = new THREE.Group(); pennant.position.set(0, MAST_H - 0.05, MAST_Z); boat.add(pennant);
{
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.12, 0, 0, -0.12, 0, 0, 0, 1.1], 3));
  g.computeVertexNormals();
  pennant.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xc8342c, side: THREE.DoubleSide })));
}
// steering oar (merged shaft + tapered paddle blade)
const oar = new THREE.Group(); oar.position.set(0.32, gunY(HL - 0.35) + 0.05, HL - 0.35); boat.add(oar);
{
  const oarGeos = [
    bakeGeo(new THREE.CylinderGeometry(0.032, 0.038, 2.45, 8), [0, -0.35, 0.75], [0.85, 0, 0]),
    bakeGeo(new THREE.CylinderGeometry(0.04, 0.15, 0.72, 8), [0, -1.12, 1.56], [0.85, 0, 0], [0.22, 1, 1])
  ];
  oar.add(new THREE.Mesh(mergeGeos(oarGeos), lightWood));
}
// cargo: merged jade pieces and supply bundles
const jadeMat = new THREE.MeshStandardMaterial({ color: 0x2f8a5f, roughness: 0.22, metalness: 0.05, emissive: 0x0a2618, envMapIntensity: 1.4 });
const sackMat = new THREE.MeshStandardMaterial({ color: 0x9b8559, roughness: 0.86, metalness: 0, bumpMap: sailBump, bumpScale: 0.02 });
{
  const R = rnd(3), jadeGeos = [], sackGeos = [];
  for (let i = 0; i < 7; i++) {
    jadeGeos.push(bakeGeo(new THREE.DodecahedronGeometry(0.12 + R() * 0.08, 0),
      [(R() - 0.5) * 0.45, -0.02, 0.4 + R() * 1.0], [R() * 3, R() * 3, R() * 3], [1.3, 0.6, 1]));
  }
  for (let i = 0; i < 4; i++) {
    sackGeos.push(bakeGeo(new THREE.SphereGeometry(0.22, 10, 8),
      [(i % 2 ? 0.14 : -0.14), 0.05, -1.9 + i * 0.35], null, [1, 0.7, 1.3]));
  }
  const jMesh = new THREE.Mesh(mergeGeos(jadeGeos), jadeMat); jMesh.userData.noRival = true; boat.add(jMesh);
  const sMesh = new THREE.Mesh(mergeGeos(sackGeos), sackMat); sMesh.userData.noRival = true; boat.add(sMesh);
}
// sailor (hidden in deck view, seated with woven conical sun hat)
const sailor = new THREE.Group(); sailor.position.set(0, 0.05, 2.65); sailor.userData.noRival = true; boat.add(sailor);
{
  const skinMat = new THREE.MeshStandardMaterial({ color: 0x845436, roughness: 0.68, metalness: 0 });
  const tunicMat = new THREE.MeshStandardMaterial({ color: 0x563d29, roughness: 0.85, bumpMap: sailBump, bumpScale: 0.014 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xc8b27c, roughness: 0.82, bumpMap: sailBump, bumpScale: 0.018 });
  const skinGeos = [
    bakeGeo(new THREE.SphereGeometry(0.125, 12, 10), [0, 0.99, 0]),
    bakeGeo(new THREE.CylinderGeometry(0.042, 0.048, 0.12, 8), [0, 0.86, 0]),
    bakeGeo(new THREE.CylinderGeometry(0.04, 0.046, 0.48, 7), [0.22, 0.65, 0.24], [-1.05, 0, -0.15]),
    bakeGeo(new THREE.CylinderGeometry(0.04, 0.046, 0.44, 7), [-0.21, 0.68, 0.16], [-0.95, 0, 0.22])
  ];
  const tunicGeos = [
    bakeGeo(new THREE.CylinderGeometry(0.20, 0.17, 0.56, 10), [0, 0.55, 0]),
    bakeGeo(new THREE.CylinderGeometry(0.18, 0.21, 0.26, 10), [0, 0.24, 0.05], [0.25, 0, 0]),
    bakeGeo(new THREE.BoxGeometry(0.46, 0.12, 0.20), [0, 0.77, 0])
  ];
  const hatGeo = bakeGeo(new THREE.ConeGeometry(0.27, 0.14, 14), [0, 1.11, 0.01], [0.08, 0, 0]);
  sailor.add(new THREE.Mesh(mergeGeos(skinGeos), skinMat));
  sailor.add(new THREE.Mesh(mergeGeos(tunicGeos), tunicMat));
  sailor.add(new THREE.Mesh(hatGeo, hatMat));
}

boat.traverse((o) => { if (o.isMesh && o.material.colorWrite !== false) { o.castShadow = true; o.receiveShadow = true; } });
pennant.traverse((o) => { o.castShadow = false; });
telltales.castShadow = false;

// ---------------- Foiling catamaran model ----------------
// 參考 SailGP F50 的比例：兩個細長穿浪船身、空氣動力碳纖翼座與雙橫樑、L 型翼型水翼、T 型舵
const foilerBoat = new THREE.Group(); foilerBoat.rotation.order = 'YXZ'; foilerBoat.visible = false; scene.add(foilerBoat);
const carbon = new THREE.MeshStandardMaterial({
  color: 0x2c3540, roughness: 0.36, metalness: 0.22, bumpMap: carbonBump, bumpScale: 0.006, roughnessMap: carbonBump, envMapIntensity: 0.75
});
const hullPaint = new THREE.MeshStandardMaterial({
  color: 0xe9eef0, map: fHullTex, roughnessMap: fHullRough, roughness: 1.0, metalness: 0.06, envMapIntensity: 0.68
});
const jadePaint = new THREE.MeshStandardMaterial({ color: 0x1f8a5c, roughness: 0.30, metalness: 0.10, envMapIntensity: 0.70 });
const foilMat = new THREE.MeshStandardMaterial({
  color: 0x343e48, roughness: 0.28, metalness: 0.40, bumpMap: carbonBump, bumpScale: 0.005, envMapIntensity: 0.80
});
const FH = FOILER.hullX, HALF_L = 7.5;
// 船身：細長穿浪逆艏、硬折角舷側、凹陷式雙人座艙、方平船尾（合併左右兩側為單一 VBO）
function foilerSingleHullGeo() {
  const NS = 40, NM = 18, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NS; i++) {
    const t = i / NS, z = -HALF_L + t * HALF_L * 2;
    const bow = Math.pow(Math.min(1, t / 0.50), 0.50), stern = 0.72 + 0.28 * Math.min(1, (1 - t) / 0.12);
    const hb = 0.42 * bow * (t > 0.88 ? stern : 1), dep = 0.62 * Math.pow(Math.min(1, t / 0.40), 0.42);
    const cock = Math.sin(clamp((t - 0.54) / 0.24, 0, 1) * Math.PI);
    const noseLift = t < 0.08 ? (0.08 - t) * 0.55 : 0;
    for (let j = 0; j <= NM; j++) {
      const a = (j / NM) * TAU;
      const x = Math.sin(a) * hb, yy = Math.cos(a);
      const y = (yy > 0 ? 0.55 + yy * 0.19 * bow - cock * Math.pow(yy, 1.5) * 0.25 : 0.55 - Math.pow(-yy, 0.88) * dep) + noseLift;
      pos.push(x, y, z);
      uv.push(t, j / NM);
    }
  }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NM; j++) {
    const a = i * (NM + 1) + j, b = a + NM + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const fHullGeo = mergeGeos([bakeGeo(foilerSingleHullGeo(), [-FH, 0, 0]), bakeGeo(foilerSingleHullGeo(), [FH, 0, 0])]);
foilerBoat.add(new THREE.Mesh(fHullGeo, hullPaint));
// 貼合船型曲面的賽車彩繪飾條（合併左右兩側為 1 次繪製）
{
  const stripeGeos = [];
  const ST = 20;
  for (const sx of [-1, 1]) {
    const pos = [], nrm = [], uv = [], idx = [];
    for (let i = 0; i <= ST; i++) {
      const t = lerp(0.16, 0.94, i / ST), z = -HALF_L + t * HALF_L * 2;
      const bow = Math.pow(Math.min(1, t / 0.50), 0.50), stern = 0.72 + 0.28 * Math.min(1, (1 - t) / 0.12);
      const hb = 0.42 * bow * (t > 0.88 ? stern : 1);
      const x = sx * (FH + sx * (hb * 0.99 + 0.008));
      pos.push(x, 0.50, z, x, 0.62, z);
      nrm.push(sx, 0, 0, sx, 0, 0);
      uv.push(i / ST, 0, i / ST, 1);
    }
    for (let i = 0; i < ST; i++) {
      const a = i * 2;
      if (sx > 0) idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      else idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    sg.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    sg.setIndex(idx);
    stripeGeos.push(sg);
  }
  foilerBoat.add(new THREE.Mesh(mergeGeos(stripeGeos), jadePaint));
}
// 空氣動力中央翼座、翼型雙橫樑、前斜撐與操舵設備（全部合併為 1 個碳纖 GPU VBO）
{
  const carbGeos = [];
  // 流線型中央翼座機艙（水滴翼型剖面）
  const NPOD = 22, MPOD = 14, ppos = [], puv = [], pidx = [];
  for (let i = 0; i <= NPOD; i++) {
    const t = i / NPOD, z = lerp(-3.15, 4.10, t);
    const prof = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const rx = 0.36 * Math.pow(prof, 0.65) + 0.04, ry = 0.25 * Math.pow(prof, 0.6) + 0.04;
    const cy = 0.88 + 0.08 * Math.sin(t * Math.PI);
    for (let j = 0; j <= MPOD; j++) {
      const a = (j / MPOD) * TAU;
      ppos.push(Math.sin(a) * rx, cy + Math.cos(a) * ry * (Math.cos(a) > 0 ? 1.15 : 0.78), z);
      puv.push(t * 2, j / MPOD);
    }
  }
  for (let i = 0; i < NPOD; i++) for (let j = 0; j < MPOD; j++) {
    const a = i * (MPOD + 1) + j, b = a + MPOD + 1;
    pidx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const podGeo = new THREE.BufferGeometry();
  podGeo.setAttribute('position', new THREE.Float32BufferAttribute(ppos, 3));
  podGeo.setAttribute('uv', new THREE.Float32BufferAttribute(puv, 2));
  podGeo.setIndex(pidx); podGeo.computeVertexNormals();
  carbGeos.push(podGeo);
  carbGeos.push(bakeGeo(new THREE.CylinderGeometry(0.32, 0.44, 0.26, 14), [0, 1.04, -0.9]));
  // 翼型雙橫樑＋船身接縫整流罩
  for (const z of [-2.6, 3.4]) {
    carbGeos.push(bakeGeo(airfoilBladeGeo(FH * 2 + 0.2, 0.44, 0.44, 0.14, 0, 4, 12), [-(FH + 0.1), 0.94, z], [0, 0, Math.PI / 2]));
  }
  // 船首碳纖斜撐（bowsprit）與前支索
  carbGeos.push(curvedTubeGeo([[0, 0.88, -3.05], [0, 0.91, -5.4], [0, 0.96, -7.75]], 0.052, 0.022, 10, 7));
  for (const sx of [-1, 1]) {
    carbGeos.push(segGeo(0, 0.96, -7.70, sx * FH, 0.64, -6.15, 0.011, 5));
    carbGeos.push(segGeo(0, 0.90, -3.10, sx * FH, 0.92, -2.6, 0.012, 5));
    // 操舵手輪與絞盤座
    carbGeos.push(bakeGeo(new THREE.TorusGeometry(0.18, 0.018, 6, 14), [sx * FH, 1.02, 2.75], [-0.45, 0, 0]));
    carbGeos.push(bakeGeo(new THREE.CylinderGeometry(0.08, 0.10, 0.36, 8), [sx * FH, 0.85, 1.25]));
  }
  foilerBoat.add(new THREE.Mesh(mergeGeos(carbGeos), carbon));
}
// 座艙流線深色反光擋風罩（合併為 1 次繪製）
{
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x162432, roughness: 0.08, metalness: 0.38, envMapIntensity: 1.7 });
  const gParts = [-1, 1].map((sx) => bakeGeo(new THREE.CylinderGeometry(0.28, 0.33, 0.26, 10, 1, false, -Math.PI * 0.45, Math.PI * 0.9), [sx * FH, 0.78, 0.56], [0.42, 0, 0]));
  const glass = new THREE.Mesh(mergeGeos(gParts), glassMat);
  glass.userData.noRival = true;
  foilerBoat.add(glass);
}
// 編織菱形網格跳床（alphaTest 硬體裁剪，無半透明混合耗損並可投射真實網影）
const net = new THREE.Mesh(new THREE.PlaneGeometry(FH * 2 - 0.8, 5.8),
  new THREE.MeshStandardMaterial({ map: netTex, alphaTest: 0.32, roughness: 0.85, metalness: 0.02, envMapIntensity: 0.9, side: THREE.DoubleSide }));
net.rotation.x = -Math.PI / 2; net.position.set(0, 0.92, 0.4); foilerBoat.add(net);
// 船員：坐在雙船身凹陷座艙內，含緊身防撞背心、空力安全帽與深色護目鏡（共用 VBO、AI 對手自動隱藏）
const crew = [];
{
  const crewVestMat = new THREE.MeshStandardMaterial({ color: 0x253e54, roughness: 0.72, metalness: 0.05, bumpMap: sailBump, bumpScale: 0.01 });
  const helmMat = new THREE.MeshStandardMaterial({ color: 0xf2b33d, roughness: 0.24, metalness: 0.12, envMapIntensity: 1.3 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x121922, roughness: 0.08, metalness: 0.42, envMapIntensity: 1.6 });
  const bodyGeo = mergeGeos([
    bakeGeo(new THREE.CylinderGeometry(0.18, 0.20, 0.62, 10), [0, 1.02, 0]),
    bakeGeo(new THREE.BoxGeometry(0.46, 0.12, 0.22), [0, 1.28, 0]),
    bakeGeo(new THREE.CylinderGeometry(0.045, 0.055, 0.40, 7), [0.22, 1.12, 0.16], [-0.85, 0, 0]),
    bakeGeo(new THREE.CylinderGeometry(0.045, 0.055, 0.40, 7), [-0.22, 1.12, 0.16], [-0.85, 0, 0])
  ]);
  const helmGeo = bakeGeo(new THREE.SphereGeometry(0.155, 12, 10), [0, 1.48, 0], null, [0.92, 0.96, 1.15]);
  const visorGeo = bakeGeo(new THREE.CylinderGeometry(0.145, 0.145, 0.09, 10, 1, false, -0.75, 1.5), [0, 1.47, 0.02]);
  for (const [x, z] of [[-FH, 1.5], [-FH, 3.2], [FH, 1.5], [FH, 3.2]]) {
    const c = new THREE.Group(); c.userData.noRival = true;
    c.add(new THREE.Mesh(bodyGeo, crewVestMat));
    c.add(new THREE.Mesh(helmGeo, helmMat));
    c.add(new THREE.Mesh(visorGeo, visorMat));
    c.position.set(x, 0, z); foilerBoat.add(c); crew.push(c);
  }
}
// 硬帆翼：以對稱翼型截面由下往上逐漸變窄，繞 25% 弦長處的桅桿旋轉；另有一片後緣襟翼跟著弧度彎
const wingGroup = new THREE.Group(); wingGroup.position.set(0, 1.1, -0.9); foilerBoat.add(wingGroup);
const WING_H = 22, WING_NS = 16, WING_NP = 20;
const wingBase = new Float32Array((WING_NS + 1) * WING_NP * 3);
const wingGeo = new THREE.BufferGeometry();
{
  const idx = [], uvs = [];
  for (let k = 0; k <= WING_NS; k++) {
    const h = k / WING_NS, c = lerp(4.4, 1.7, Math.pow(h, 0.9)), yy = h * WING_H;
    for (let j = 0; j < WING_NP; j++) {
      const a = j / WING_NP * TAU;
      const xc = (1 - Math.cos(a)) * 0.5;                              // 0 前緣 → 1 後緣 → 0
      const th = 0.6 * 0.13 * c * (0.2969 * Math.sqrt(xc) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc ** 3 - 0.1015 * xc ** 4) * 5;
      const o = (k * WING_NP + j) * 3;
      wingBase[o] = Math.sin(a) >= 0 ? th : -th; wingBase[o + 1] = yy; wingBase[o + 2] = (xc - 0.25) * c;
      uvs.push(xc, h);
    }
  }
  for (let k = 0; k < WING_NS; k++) for (let j = 0; j < WING_NP; j++) {
    const a = k * WING_NP + j, b = k * WING_NP + (j + 1) % WING_NP, c2 = a + WING_NP, d = b + WING_NP;
    idx.push(a, b, c2, b, d, c2);
  }
  const wingPosAttr = new THREE.BufferAttribute(wingBase.slice(), 3);
  if (wingPosAttr.setUsage) wingPosAttr.setUsage(THREE.DynamicDrawUsage);
  wingGeo.setAttribute('position', wingPosAttr);
  wingGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wingGeo.setIndex(idx); wingGeo.computeVertexNormals();
}
const wingMat = new THREE.MeshStandardMaterial({ map: wingTex, roughnessMap: wingRough, roughness: 1.0, metalness: 0.06, envMapIntensity: 0.65, side: THREE.DoubleSide });
const wing = new THREE.Mesh(wingGeo, wingMat);
wingGroup.add(wing);
// 主翼鑽石撐桿（spreaders + diamond stays，隨帆翼一同轉動）
{
  const dGeos = [];
  for (const sx of [-1, 1]) {
    dGeos.push(segGeo(0, 12.2, 0.1, sx * 0.92, 12.2, 0.28, 0.018, 6));
    dGeos.push(segGeo(0, WING_H - 0.5, 0.0, sx * 0.92, 12.2, 0.28, 0.009, 5));
    dGeos.push(segGeo(sx * 0.92, 12.2, 0.28, sx * 0.16, 0.7, 0.0, 0.009, 5));
  }
  wingGroup.add(new THREE.Mesh(mergeGeos(dGeos), foilMat));
}
// 帆翼頂端的風向帶
const fPennant = new THREE.Group(); fPennant.position.set(0, WING_H + 1.2, -0.9); foilerBoat.add(fPennant);
{
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.2, 0, 0, -0.2, 0, 0, 0, 1.8], 3));
  fPennant.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xc8342c, side: THREE.DoubleSide })));
}
// L 型翼型水翼：NACA 垂直支柱 + 圓弧彎折肘部 + 後掠錐形升力翼 + 小翼端（單一合併網格）
const boards = [];
for (const sx of [-1, 1]) {
  const g = new THREE.Group(); g.position.set(sx * FH, 0, -0.3); foilerBoat.add(g);
  const strut = bakeGeo(airfoilBladeGeo(FOILER.foilDepth + 0.52, 0.42, 0.30, 0.12, 0.12, 8, 14), [0, 0.56, 0]);
  const elbow = curvedTubeGeo([[0, -FOILER.foilDepth + 0.22, 0.08], [-sx * 0.14, -FOILER.foilDepth - 0.01, 0.10], [-sx * 0.34, -FOILER.foilDepth - 0.03, 0.12]], 0.10, 0.075, 6, 8);
  const lift = bakeGeo(airfoilBladeGeo(FOILER.foilOut + 0.05, 0.38, 0.20, 0.10, 0.22, 8, 14), [-sx * 0.30, -FOILER.foilDepth - 0.03, 0.12], [0, 0, -sx * Math.PI / 2]);
  const tiplet = bakeGeo(airfoilBladeGeo(0.24, 0.20, 0.11, 0.10, 0.06, 4, 10), [-sx * (FOILER.foilOut + 0.34), -FOILER.foilDepth + 0.18, 0.34], [0, 0, sx * 0.28]);
  g.add(new THREE.Mesh(mergeGeos([strut, elbow, lift, tiplet]), foilMat));
  boards.push({ g, side: sx, raise: 1 });
}
// T 型舵：NACA 翼型垂直舵片 + 水平昇降 T 翼（單一合併網格）
const rudders = [];
for (const sx of [-1, 1]) {
  const g = new THREE.Group(); g.position.set(sx * FH, 0.2, HALF_L - 0.5); foilerBoat.add(g);
  const blade = bakeGeo(airfoilBladeGeo(2.30, 0.32, 0.22, 0.11, 0.05, 6, 12), [0, 0.18, 0]);
  const elev = bakeGeo(airfoilBladeGeo(1.16, 0.25, 0.19, 0.10, 0.02, 6, 12), [0.58, -2.10, 0.04], [0, 0, -Math.PI / 2]);
  g.add(new THREE.Mesh(mergeGeos([blade, elev]), foilMat));
  rudders.push(g);
}
foilerBoat.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
net.castShadow = false;
fPennant.traverse((o) => { o.castShadow = false; });

function updateFoilerVisual(dt) {
  wingGroup.rotation.y = st.delta;
  fPennant.rotation.y = st.deltaFree;
  // 帆翼弧度：迎角越大、風越強，後段彎得越多（模擬雙片式翼的襟翼）；翻覆後歸零
  const p = wingGeo.attributes.position.array;
  const sign = st.alpha < 0 ? -1 : 1, aa = Math.abs(st.alpha);
  const camber = st.capsized ? 0 : sign * 0.09 * smooth((aa - 2 * D2R) / (12 * D2R));
  for (let k = 0; k <= WING_NS; k++) {
    const c = lerp(4.4, 1.7, Math.pow(k / WING_NS, 0.9));
    for (let j = 0; j < WING_NP; j++) {
      const o = (k * WING_NP + j) * 3;
      const xc = wingBase[o + 2] / c + 0.25;
      const flap = xc > 0.62 ? (xc - 0.62) / 0.38 : 0;
      p[o] = wingBase[o] + camber * c * (4 * xc * (1 - xc) * 0.35 + flap * flap * 1.3);
    }
  }
  wingGeo.attributes.position.needsUpdate = true; wingGeo.computeVertexNormals();
  for (const b of boards) {
    const target = b.side === st.board ? 1 - st.boardDown : 1;
    b.raise += (target - b.raise) * Math.min(1, dt * 3);
    b.g.position.y = b.raise * (FOILER.foilDepth + 0.3);
  }
  for (const r of rudders) r.rotation.y = st.rudder * 0.3;
  for (const c of crew) c.rotation.z = st.capsized ? 0 : -st.heel * 0.45;
}

// ---------------- Waypoint markers ----------------
let markers = [];
const buoyBodyGeo = mergeGeos([
  bakeGeo(new THREE.CylinderGeometry(0.95, 1.15, 0.72, 14), [0, 0.16, 0]),
  bakeGeo(new THREE.CylinderGeometry(0.45, 0.95, 0.48, 14), [0, 0.76, 0]),
  bakeGeo(new THREE.CylinderGeometry(1.15, 0.35, 0.45, 14), [0, -0.42, 0])
]);
const buoyStripeGeo = bakeGeo(new THREE.CylinderGeometry(1.01, 1.06, 0.22, 14), [0, 0.24, 0]);
const buoyTowerGeo = mergeGeos([
  segGeo(0.32, 0.98, 0, 0.13, 3.15, 0, 0.032, 5),
  segGeo(-0.16, 0.98, 0.28, -0.065, 3.15, 0.11, 0.032, 5),
  segGeo(-0.16, 0.98, -0.28, -0.065, 3.15, -0.11, 0.032, 5),
  bakeGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 10), [0, 3.16, 0]),
  bakeGeo(new THREE.CylinderGeometry(0.035, 0.045, 3.05, 6), [0, 4.70, 0])
]);
const buoyLampGeo = bakeGeo(new THREE.CylinderGeometry(0.13, 0.16, 0.24, 10), [0, 3.30, 0]);
const buoyStripeMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.42, envMapIntensity: 1.0 });
const buoyTowerMat = new THREE.MeshStandardMaterial({ color: 0x3b444e, roughness: 0.4, metalness: 0.65, envMapIntensity: 1.2 });
const beamGeo = bakeGeo(new THREE.CylinderGeometry(2.1, 2.1, 130, 16, 1, true), [0, 65, 0]);
function makeMarker(wp) {
  const g = new THREE.Group();
  const fg = new THREE.Group(); g.add(fg);
  const col = wp.finish ? 0x3fae7c : (wp.color || 0xe0463c);
  const mats = [], geos = [];
  const bMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: 0.08, envMapIntensity: 1.1 }); mats.push(bMat);
  const buoy = new THREE.Mesh(buoyBodyGeo, bMat); buoy.castShadow = true; fg.add(buoy);
  fg.add(new THREE.Mesh(buoyStripeGeo, buoyStripeMat));
  const tower = new THREE.Mesh(buoyTowerGeo, buoyTowerMat); tower.castShadow = true; fg.add(tower);
  const lampMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.2, roughness: 0.25 }); mats.push(lampMat);
  fg.add(new THREE.Mesh(buoyLampGeo, lampMat));
  const flagG = new THREE.BufferGeometry();
  flagG.setAttribute('position', new THREE.Float32BufferAttribute([0, 6.2, 0, 0, 5.1, 0, 0, 5.65, 1.9], 3));
  geos.push(flagG);
  const flagMat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }); mats.push(flagMat);
  const flag = new THREE.Mesh(flagG, flagMat); fg.add(flag);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { uCol: { value: new THREE.Color(col) } }, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uCol; varying vec2 vUv; void main(){ float a = 0.28 * smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.30, vUv.y); if (a < 0.005) discard; gl_FragColor = vec4(uCol, a); }'
  }); mats.push(beamMat);
  const beam = new THREE.Mesh(beamGeo, beamMat); beam.renderOrder = 5; g.add(beam);
  const ringG = new THREE.RingGeometry(wp.r - 1.2, wp.r, 64); geos.push(ringG);
  const ringMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }); mats.push(ringMat);
  const ring = new THREE.Mesh(ringG, ringMat);
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.6; ring.renderOrder = 6; g.add(ring);
  g.position.set(wp.x, 0, wp.z);
  scene.add(g);
  return { g, fg, flag, lampMat, beam, ring, wp, mats, geos };
}
function buildMarkers(wps) {
  for (const mk of markers) {
    scene.remove(mk.g);
    for (const m of mk.mats) m.dispose();
    for (const gg of mk.geos) gg.dispose();
  }
  markers = wps.map(makeMarker);
}

// ---------------- Particles: spray ----------------
const NP = lowPower ? 360 : 700;
const pPos = new Float32Array(NP * 3), pAlpha = new Float32Array(NP), pSize = new Float32Array(NP);
const parts = [];
for (let i = 0; i < NP; i++) parts.push({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 1 });
const pGeo = new THREE.BufferGeometry();
const pPosA = new THREE.BufferAttribute(pPos, 3), pAlphaA = new THREE.BufferAttribute(pAlpha, 1), pSizeA = new THREE.BufferAttribute(pSize, 1);
if (pPosA.setUsage) { pPosA.setUsage(THREE.DynamicDrawUsage); pAlphaA.setUsage(THREE.DynamicDrawUsage); pSizeA.setUsage(THREE.DynamicDrawUsage); }
pGeo.setAttribute('position', pPosA);
pGeo.setAttribute('aAlpha', pAlphaA);
pGeo.setAttribute('aSize', pSizeA);
const pUni = { map: { value: puffTex }, uScale: { value: 400 }, uCol: { value: new THREE.Color(0.95, 0.97, 1.0) } };
const pMat = new THREE.ShaderMaterial({
  uniforms: pUni, transparent: true, depthWrite: false,
  vertexShader: `attribute float aAlpha; attribute float aSize; uniform float uScale; varying float vA;
    void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(aSize * uScale / -mv.z, 1.0, 96.0); gl_Position = projectionMatrix * mv; vA = aAlpha; }`,
  fragmentShader: `uniform sampler2D map; uniform vec3 uCol; varying float vA;
    void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < 0.01) discard; gl_FragColor = vec4(uCol, a); }`
});
const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; points.renderOrder = 7; scene.add(points);
let pNext = 0;
function emit(x, y, z, vx, vy, vz, life, size) {
  const p = parts[pNext]; pNext = (pNext + 1) % NP;
  p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.life = life; p.max = life; p.size = size;
}
// 航跡歷史點（船尾位置），給海面著色器畫白沫
const trail = [];
for (let i = 0; i < TRAIL_N; i++) trail.push({ x: 0, z: 0, age: 99, spd: 0 });
let trailTimer = 0;
function resetTrail() { for (const t of trail) { t.age = 99; t.spd = 0; t.x = st.x; t.z = st.z; } }

// ---------------- Wind streaks ----------------
const NW = lowPower ? 26 : 44;
const wPos = new Float32Array(NW * 6);
const streaks = [];
for (let i = 0; i < NW; i++) streaks.push({ x: (Math.random() - 0.5) * 80, y: 1 + Math.random() * 14, z: (Math.random() - 0.5) * 80, ph: Math.random() * TAU });
const wGeo = new THREE.BufferGeometry();
const wPosA = new THREE.BufferAttribute(wPos, 3);
if (wPosA.setUsage) wPosA.setUsage(THREE.DynamicDrawUsage);
wGeo.setAttribute('position', wPosA);
const wMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, depthWrite: false, fog: false });
const windLines = new THREE.LineSegments(wGeo, wMat); windLines.frustumCulled = false; windLines.renderOrder = 8; scene.add(windLines);

// ---------------- Rain & lightning (GPU vertex shader) ----------------
const NR = lowPower ? 700 : 1600;
const rGeo = new THREE.BufferGeometry();
{
  const rPos = new Float32Array(NR * 6), rEnd = new Float32Array(NR * 2), rSpd = new Float32Array(NR * 2);
  const R = rnd(91);
  for (let i = 0; i < NR; i++) {
    const x = R() * 70, y = R() * 32, z = R() * 70, sp = 9.0 + R() * 3.5;
    rPos.set([x, y, z, x, y, z], i * 6);
    rEnd[i * 2] = 0; rEnd[i * 2 + 1] = 1;
    rSpd[i * 2] = sp; rSpd[i * 2 + 1] = sp;
  }
  rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  rGeo.setAttribute('aEnd', new THREE.BufferAttribute(rEnd, 1));
  rGeo.setAttribute('aSpeed', new THREE.BufferAttribute(rSpd, 1));
}
const rainUni = { uTime: U.uTime, uCamPos: U.uCamPos, uRainVel: { value: new THREE.Vector3(0, -1, 0) } };
const rainMat = new THREE.ShaderMaterial({
  uniforms: rainUni, transparent: true, depthWrite: false, fog: false,
  vertexShader: `attribute float aEnd; attribute float aSpeed; uniform float uTime; uniform vec3 uCamPos; uniform vec3 uRainVel;
    void main() {
      vec3 vel = vec3(uRainVel.x, -aSpeed, uRainVel.z);
      vec3 box = vec3(70.0, 32.0, 70.0), off = vec3(35.0, 8.0, 35.0);
      vec3 rel = mod(position + vel * uTime - uCamPos + off, box) - off;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(uCamPos + rel - vel * (0.055 * aEnd), 1.0);
    }`,
  fragmentShader: 'void main(){ gl_FragColor = vec4(0.784, 0.824, 0.863, 0.34); }'
});
const rain = new THREE.LineSegments(rGeo, rainMat);
rain.frustumCulled = false; rain.renderOrder = 9; rain.visible = false; scene.add(rain);
const basePal = { zen: new THREE.Color(), hor: new THREE.Color(), spray: new THREE.Color(0.95, 0.97, 1.0), hemi: 0.6 };
// 閃電：一道鋸齒狀的光，閃光照亮天空與海面，隨距離延遲傳來雷聲
const BOLT_N = 28;
const boltGeo = new THREE.BufferGeometry(); boltGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(BOLT_N * 6), 3));
const bolt = new THREE.LineSegments(boltGeo, new THREE.LineBasicMaterial({ color: 0xf4f6ff, transparent: true, opacity: 1, fog: false, depthWrite: false }));
bolt.frustumCulled = false; bolt.renderOrder = 10; bolt.visible = false; scene.add(bolt);
let nextStrike = 6, strikeT = -1, flash = 0;
function strike() {
  const a = Math.random() * TAU, d = 900 + Math.random() * 2600;
  const bx = camera.position.x + Math.cos(a) * d, bz = camera.position.z + Math.sin(a) * d;
  const arr = boltGeo.attributes.position.array;
  let x = bx, y = 520 + Math.random() * 200, z = bz;
  for (let i = 0; i < BOLT_N; i++) {
    const nx = x + (Math.random() - 0.5) * 60, ny = y - (y / (BOLT_N - i)) * (0.7 + Math.random() * 0.6), nz = z + (Math.random() - 0.5) * 60;
    arr.set([x, y, z, nx, Math.max(0, ny), nz], i * 6); x = nx; y = Math.max(0, ny); z = nz;
  }
  boltGeo.attributes.position.needsUpdate = true;
  strikeT = 0;
  if (audio) setTimeout(() => thunder(d), d / 340 * 1000 * 0.35);
}
function thunder(d) {
  if (!audio || mode === 'paused' || seaKey !== 'storm') return;
  const ctx = audio.ctx, t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = audio.buf;
  const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 180 + 400 * (1 - d / 3500);
  const g = ctx.createGain(); const peak = 0.9 * (1.2 - d / 3500);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.08); g.gain.exponentialRampToValueAtTime(peak * 0.35, t + 0.8);
  g.gain.exponentialRampToValueAtTime(0.001, t + 3.2);
  src.connect(fl).connect(g).connect(ctx.destination); src.start(t); src.stop(t + 3.4);
}

// ---------------- Boat kinds ----------------
const KINDS = {
  outrigger: { name: '邊架艇', create: createBoatState, step: stepBoat, ideal: idealSheet, min: BOAT.sheetMin, max: BOAT.sheetMax,
    cam: 17, camH: 2.2, deck: [0.05, 1.7, 3.25], shadow: 9, heelWarn: 0.47, luff: 8, stall: 30,
    hullC: [0.52, 3.65, 1], hullS: [2.7, 0.2, 2.45], beams: [-1.35, 1.45, 2.8], stern: 3.3 },
  foiler: { name: '水翼雙體船', create: createFoilerState, step: stepFoiler, ideal: idealSheetFoiler, min: FOILER.sheetMin, max: FOILER.sheetMax,
    cam: 32, camH: 4.5, deck: [0, 1.9, 3.4], shadow: 17, heelWarn: 0.3, luff: 5, stall: 22,
    hullC: [0.001, 0.001, 0], hullS: [FOILER.hullX, 0.4, 7.3], beams: [-2.6, 3.4, FOILER.hullX], stern: 7 }
};
KINDS.foiler2 = Object.assign({}, KINDS.foiler, { create: () => createFoilerState(FOILER_FAST), cam: 34 });
let boatKind = 'outrigger';
const isFoil = () => boatKind !== 'outrigger';
const K = () => KINDS[boatKind];
function setBoatKind(kind) {
  boatKind = kind;
  const k = K();
  outriggerBoat.visible = kind === 'outrigger'; foilerBoat.visible = kind !== 'outrigger';
  // 極速版換上碳纖黑船身、橘色條紋與專屬賽車帆翼塗裝
  hullPaint.color.set(kind === 'foiler2' ? 0x38414c : 0xe9eef0); jadePaint.color.set(kind === 'foiler2' ? 0xf07a2a : 0x1f8a5c);
  wingMat.map = kind === 'foiler2' ? wingTexFast : wingTex; wingMat.needsUpdate = true;
  boat = kind === 'outrigger' ? outriggerBoat : foilerBoat;
  U.uHullC.value.set(k.hullC[0], k.hullC[1], k.hullC[2], 0);
  U.uHullS.value.set(k.hullS[0], k.hullS[1], k.hullS[2], 0);
  U.uBeams.value.set(k.beams[0], k.beams[1], k.beams[2]);
  const sc = sunLight.shadow.camera; sc.left = sc.bottom = -k.shadow; sc.right = sc.top = k.shadow; sc.far = kind !== 'outrigger' ? 160 : 120; sc.updateProjectionMatrix();
  camDist = k.cam;
  $('rideRow').hidden = kind === 'outrigger';
  $('cRide').hidden = kind === 'outrigger';
  if ($('sheetKeys')) $('sheetKeys').textContent = T(kind === 'outrigger' ? 'c.keys' : 'c.keysFoil');
  const tr = $('track');
  if (tr) { tr.setAttribute('aria-valuemin', Math.round(k.min * R2D)); tr.setAttribute('aria-valuemax', Math.round(k.max * R2D)); }
}

// ---------------- Game state ----------------
let seaKey = 'moderate';
let env = null, st = null;
let simT = 0, acc = 0, hudT = 0;
let mode = 'title'; // title | play | paused | end | free
let elapsed = 0, timeLimit = 600, wpIndex = 0, distSailed = 0, maxSpeed = 0;
let lastBanner = '';
const hudState = {
  trim: 'good', trimHold: 0,
  ride: 'hull', rideHold: 0,
  heelBad: false,
  banner: '', bannerHold: 0,
  twaSide: 1,
  windDeg: null,
  dispIdeal: null,
  dispRide: 0,
  dispLift: 0
};
const hudCache = {};
function resetHudState() {
  Object.assign(hudState, {
    trim: 'good', trimHold: 0, ride: 'hull', rideHold: 0,
    heelBad: false, banner: '', bannerHold: 0, twaSide: 1,
    windDeg: null, dispIdeal: null, dispRide: 0, dispLift: 0
  });
  for (const k in hudCache) delete hudCache[k];
}
function setTxt(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $(id).textContent = v; } }
function setCls(id, v) { const k = id + ':c'; if (hudCache[k] !== v) { hudCache[k] = v; $(id).className = v; } }
let missionKey = 'jade', mission = null, wps = [], lesson = null;
let rudCmd = 0, capsizeTimer = 0;
const sailPath = []; let trackT = 0;   // 小地圖上的航行軌跡
let autoTrim = false, camMode = 'chase';
let sheetTarget = 30 * D2R;
let orbitYaw = 0, orbitPitch = 0, camDist = 17, lastDrag = -10, camYaw = 0, camY = 0;
let previewPeek = false, previewDistTarget = 20, userZoomedTitle = false, previewMissionKey = '', capSplashed = false;
const input = { left: false, right: false, sheetIn: false, sheetOut: false, arrowUp: false, arrowDown: false, rideUp: false, rideDown: false };
const gpInput = { steer: 0, steerActive: false, sheetDelta: 0, ride: 0 };

function applyPalette(key) {
  const P = PALETTES[key];
  U.uZenith.value.setRGB(...P.zen); U.uHorizon.value.setRGB(...P.hor); U.uSunCol.value.setRGB(...P.sun);
  U.uDeep.value.setRGB(...P.deep); U.uSss.value.setRGB(...P.sss); U.uFogD.value = P.fog;
  scene.fog.color.setRGB(P.hor[0] * 0.96, P.hor[1] * 0.97, P.hor[2]); scene.fog.density = P.fog;
  sunLight.color.setRGB(...P.sun); sunLight.intensity = P.light * 0.72;
  hemi.color.setRGB(Math.min(1, P.hor[0] * 1.08), Math.min(1, P.hor[1] * 1.08), Math.min(1, P.hor[2] * 1.12));
  hemi.groundColor.setRGB(P.hor[0] * 0.45, P.hor[1] * 0.48, P.hor[2] * 0.52);
  hemi.intensity = 0.66 + (1.05 - P.light) * 0.42;
  U.uLight.value = P.light; U.uCloudCov.value = P.cloud;
  U.uCirrus.value = { calm: 0.75, moderate: 0.55, rough: 0.25, storm: 0, harbor: 0.7 }[key];
  U.uCirrusRot.value.set(Math.cos(42 * D2R), Math.sin(42 * D2R));
  U.uRain.value = P.rain || 0; rain.visible = !!P.rain;
  basePal.zen.setRGB(...P.zen); basePal.hor.setRGB(...P.hor); basePal.hemi = hemi.intensity;
  basePal.spray.setRGB(lerp(P.hor[0], 1, 0.55) * (0.55 + 0.45 * P.light), lerp(P.hor[1], 1, 0.55) * (0.55 + 0.45 * P.light), lerp(P.hor[2], 1, 0.6) * (0.55 + 0.45 * P.light));
  pUni.uCol.value.copy(basePal.spray);
  updateEnvMap(P);
  document.body.style.background = `rgb(${P.hor.map((v) => v * 255 | 0).join(',')})`;
}
function setupSea(key) {
  seaKey = key;
  const S = SEA_STATES[key];
  env = { windBase: 42, windSpeed: S.wind, hs: S.hs, gustAmp: S.gust, dirVar: S.dirVar, waves: makeWaves(S.hs, 42, S.Ls) };
  env.waves.forEach((w, i) => {
    U.uW.value[i].set(w.dx, w.dz, w.k, w.a);
    U.uW2.value[i].set(w.c, w.q, w.phase, w.L);
  });
  U.uChop.value = clamp(0.35 + S.wind * 0.11, 0.8, 1.9);   // 細碎波紋主要由當下的風吹出來（和浪高無關）
  U.uFoamJ.value = { calm: 0.9, moderate: 0.835, rough: 0.78, storm: 0.775, harbor: 0.84 }[key];
  U.uStreak.value = smooth((S.wind - 8) / 6);   // 風越強，白沫越被吹成順風的條紋
  U.uGust.value.set(-Math.sin(42 * D2R), Math.cos(42 * D2R), S.wind * 0.9);
  if (!PALETTES[key].rain) { strikeT = -1; flash = 0; bolt.visible = false; }
  applyPalette(key);
}
function resetBoat(start) {
  clearTimeout(capsizeTimer); capsizeTimer = 0; capSplashed = false;
  st = K().create();
  if (start) { st.x = start.x; st.z = start.z; st.psi = ((start.psi % 360) + 360) % 360 * D2R; }
  st.wind = windAt(env, simT);
  if (isFoil()) { st.sheet = 60 * D2R; st.delta = -55 * D2R; }   // 水翼船起步先放開帆翼，免得強風一來就翻
  sheetTarget = st.sheet; rudCmd = 0;
  wpIndex = 0; elapsed = 0; distSailed = 0; maxSpeed = 0;
  resetHudState();
  for (const p of parts) { p.life = 0; p.y = -999; }
  resetTrail();
  sailPath.length = 0; trackT = 0;
  camYaw = -st.psi; camY = st.y; updateMarkers();
}
setupSea('moderate');
resetBoat({ x: 200, z: 0, psi: 118 });

function updateMarkers() {
  markers.forEach((m, i) => {
    const active = i === wpIndex;
    const done = i < wpIndex;
    m.beam.visible = !done; m.ring.visible = !done;
    m.beam.material.opacity = active ? 0.42 : 0.14;
    m.ring.material.opacity = active ? 0.45 : 0.15;
    m.g.visible = true;
  });
}

// ---------------- Input ----------------
const keyMap = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', KeyW: 'sheetIn', KeyS: 'sheetOut', ArrowUp: 'arrowUp', ArrowDown: 'arrowDown', KeyE: 'rideUp', KeyQ: 'rideDown' };
addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  const k = keyMap[e.code];
  if (k) { input[k] = true; e.preventDefault(); }
  if (e.code === 'KeyV' || e.code === 'KeyC') toggleCam();
  if (e.code === 'KeyT') toggleAuto();
  if (e.code === 'KeyP' || e.code === 'Escape') {
    if (gpRebindAction) { gpRebindAction = null; renderGpBinds(); e.preventDefault(); }
    else if (!$('gpOv').hidden) { closeGpOv(); e.preventDefault(); }
    else if (mode === 'title' && previewPeek) { setPreviewPeek(false); e.preventDefault(); }
    else togglePause();
  }
});
addEventListener('keyup', (e) => { const k = keyMap[e.code]; if (k) input[k] = false; });
addEventListener('blur', () => { for (const k in input) input[k] = false; });
function holdButton(el, key) {
  const on = (e) => { e.preventDefault(); input[key] = true; el.classList.add('down'); el.setPointerCapture && el.setPointerCapture(e.pointerId); hideGpPrompt(); };
  const off = () => { input[key] = false; el.classList.remove('down'); };
  el.addEventListener('pointerdown', on);
  el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}
holdButton($('bLeft'), 'left'); holdButton($('bRight'), 'right');

const track = $('track'), knob = $('knob'), idealEl = $('ideal');
const windArrowSvg = $('hWindArrow').querySelector('svg'), rudderDial = $('rudderDial');
function syncSheetUi() {
  const k = K();
  const t = clamp((sheetTarget - k.min) / (k.max - k.min), 0, 1);
  knob.style.transform = `translateX(${(t * 100).toFixed(2)}cqi)`;
  const deg = (sheetTarget * R2D).toFixed(0);
  setTxt('sheetVal', deg + '°');
  if (hudCache.sheetAria !== deg) { hudCache.sheetAria = deg; track.setAttribute('aria-valuenow', deg); }
}
function sheetFromClientX(x) {
  if (autoTrim) return;
  const r = track.getBoundingClientRect();
  const t = clamp((x - r.left) / r.width, 0, 1);
  sheetTarget = lerp(K().min, K().max, t);
  syncSheetUi();
}
let dragSheet = false;
track.addEventListener('pointerdown', (e) => { dragSheet = true; track.setPointerCapture(e.pointerId); sheetFromClientX(e.clientX); hideGpPrompt(); e.preventDefault(); });
track.addEventListener('pointermove', (e) => { if (dragSheet) sheetFromClientX(e.clientX); });
track.addEventListener('pointerup', () => { dragSheet = false; });
track.addEventListener('pointercancel', () => { dragSheet = false; });
track.addEventListener('keydown', (e) => {
  if (autoTrim) return;
  if (e.code === 'ArrowLeft') { sheetTarget = clamp(sheetTarget - 3 * D2R, K().min, K().max); syncSheetUi(); e.preventDefault(); e.stopPropagation(); }
  if (e.code === 'ArrowRight') { sheetTarget = clamp(sheetTarget + 3 * D2R, K().min, K().max); syncSheetUi(); e.preventDefault(); e.stopPropagation(); }
});

function toggleCam() {
  camMode = camMode === 'chase' ? 'deck' : 'chase';
  $('bCam').textContent = T(camMode === 'chase' ? 'cam.chase' : 'cam.deck');
  orbitYaw = 0; orbitPitch = 0;
}
function toggleAuto(force) {
  autoTrim = typeof force === 'boolean' ? force : !autoTrim;
  $('bAuto').setAttribute('aria-pressed', String(autoTrim));
  const sh = document.querySelector('.sheet');
  if (sh) sh.classList.toggle('auto-on', autoTrim);
}
function togglePause() {
  if (mode === 'play') { mode = 'paused'; $('pauseOv').hidden = false; $('pauseMission').textContent = mission ? MT(missionKey, 'name') : ''; }
  else if (mode === 'paused') { mode = 'play'; $('pauseOv').hidden = true; }
}
$('bCam').addEventListener('click', toggleCam);
$('bAuto').addEventListener('click', () => toggleAuto());
$('menuBtn').addEventListener('click', (e) => { e.stopPropagation(); togglePause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') togglePause(); });

// camera orbit (drag on canvas), zoom (wheel / pinch)
const pointers = new Map(); let pinch0 = 0, dist0 = 17;
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = camDist; } });
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId); if (!p) return;
  if (pointers.size === 1) {
    const dx = (e.clientX - p.x) * 0.006, dy = (e.clientY - p.y) * 0.004;
    if (mode === 'title') {
      titleSpin -= dx; orbitPitch = clamp(orbitPitch + dy, -0.18, 0.78);
    } else {
      orbitYaw -= dx; orbitPitch = clamp(orbitPitch + dy, -0.35, 0.9);
    }
    lastDrag = performance.now() / 1000;
  } else if (pointers.size === 2) {
    p.x = e.clientX; p.y = e.clientY;
    const [a, b] = [...pointers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch0 > 0) { camDist = clamp(dist0 * pinch0 / d, 8, 85); if (mode === 'title') userZoomedTitle = true; }
    return;
  }
  p.x = e.clientX; p.y = e.clientY;
});
const endPtr = (e) => { pointers.delete(e.pointerId); pinch0 = 0; };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', (e) => { camDist = clamp(camDist * (1 + Math.sign(e.deltaY) * 0.1), 8, 85); if (mode === 'title') userZoomedTitle = true; e.preventDefault(); }, { passive: false });

// ---------------- Audio (wind + water noise) ----------------
let audio = null;
function initAudio() {
  if (audio) { if (audio.ctx.state === 'suspended') audio.ctx.resume(); return; }
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    const mk = (type, f, q) => { const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; src.connect(fl).connect(g).connect(ctx.destination); src.start(); return { g, fl }; };
    const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 200;
    const of = ctx.createBiquadFilter(); of.type = 'bandpass'; of.frequency.value = 600; of.Q.value = 6;
    const og = ctx.createGain(); og.gain.value = 0; osc.connect(of).connect(og).connect(ctx.destination); osc.start();
    audio = { ctx, buf, wind: mk('bandpass', 500, 0.6), water: mk('lowpass', 900, 0.4), rain: mk('highpass', 2500, 0.3), hum: { osc, of, og } };
  } catch (e) { audio = null; }
}

// ---------------- HUD helpers ----------------
const DIRS_EN = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
function dirName(deg) { const i = Math.round((((deg % 360) + 360) % 360) / 45) % 8; return [STR.zh.dir[i], DIRS_EN[i]]; }
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const WEATHER_ICON = {
  sun: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#ffd36b" stroke-width="2"><circle cx="12" cy="12" r="4.5" fill="#ffd36b"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  cloud: '<svg class="ico" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.5" fill="#ffd36b"/><path d="M7 19h10a4 4 0 0 0 0-8 5 5 0 0 0-9.6 1.4A3.3 3.3 0 0 0 7 19z" fill="#e8eef3"/></svg>',
  wind: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#e8eef3" stroke-width="2" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/></svg>',
  storm: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 15h11a4 4 0 0 0 0-8 5 5 0 0 0-9.6 1.4A3.3 3.3 0 0 0 6 15z" fill="#aeb7c1"/><path d="M12.5 13l-3 5h3l-1.5 4 4.5-6h-3l1.5-3z" fill="#ffd36b"/><path d="M6 18l-1 2M9 18l-1 2M17 17l-1 2" stroke="#9fc4e6" stroke-width="1.6" stroke-linecap="round"/></svg>'
};
let bannerOn = false, toastTimer = 0;
function showBanner(t, sub, on) { const b = $('banner'); if (on) b.innerHTML = t + (sub ? '<small>' + sub + '</small>' : ''); b.classList.toggle('show', on); bannerOn = on; }
function toast(t, sub) { const el = $('toast'); el.innerHTML = t + (sub ? '<small>' + sub + '</small>' : ''); el.classList.add('show'); toastTimer = 2.6; }

// ---------------- Minimap ----------------
const TRACK_COLS = ['#6fa8ff', '#5fd1e0', '#6fe0a0', '#d9e36a', '#ffc24a', '#ff7a45'];   // 慢 → 快
const map = $('map'), mctx = map.getContext('2d');
const landImg = document.createElement('canvas'); landImg.width = DW; landImg.height = DH;
{
  const lc = landImg.getContext('2d'); const id = lc.createImageData(DW, DH);
  for (let i = 0; i < DW * DH; i++) {
    const h = depthData[i * 4] / 255 * 80 - 40, o = i * 4;
    if (h > 0) { id.data[o] = 214; id.data[o + 1] = 222; id.data[o + 2] = 206; id.data[o + 3] = 255; }
    else if (h > -12) { id.data[o] = 110; id.data[o + 1] = 150; id.data[o + 2] = 175; id.data[o + 3] = 150; }
  }
  lc.putImageData(id, 0, 0);
}
let mapRange = 520;
map.addEventListener('click', () => { mapRange = mapRange < 1000 ? 1600 : mapRange < 3000 ? 5200 : 520; });   // 近／中／全臺三段
function drawMap() {
  const W = map.width, C = W / 2, R = W * 0.34;
  const g = mctx; g.clearRect(0, 0, W, W);
  const psi = st.psi;
  // bezel
  g.save(); g.translate(C, C);
  g.beginPath(); g.arc(0, 0, R + 30, 0, TAU); g.fillStyle = 'rgba(214,222,230,0.92)'; g.fill();
  g.beginPath(); g.arc(0, 0, R + 5, 0, TAU); g.fillStyle = '#5f7087'; g.fill();
  g.rotate(-psi);
  g.fillStyle = '#56657a'; g.font = '700 24px "Noto Sans TC", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['N', 'E', 'S', 'W'].forEach((l, i) => { g.save(); g.rotate(i * Math.PI / 2); g.fillText(l, 0, -R - 17); g.restore(); });
  g.strokeStyle = '#8b99aa'; g.lineWidth = 2;
  for (let i = 0; i < 36; i++) { if (i % 9 === 0) continue; g.save(); g.rotate(i * TAU / 36); g.beginPath(); g.moveTo(0, -R - 9); g.lineTo(0, -R - (i % 3 === 0 ? 21 : 15)); g.stroke(); g.restore(); }
  g.restore();
  // map body
  g.save(); g.translate(C, C);
  g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip();
  g.fillStyle = '#3a4d6a'; g.fillRect(-R, -R, R * 2, R * 2);
  const sc = R / mapRange;
  g.rotate(-psi); g.scale(sc, sc); g.translate(-st.x, -st.z);
  g.imageSmoothingEnabled = true;
  g.drawImage(landImg, BOX.x, BOX.z, BOX.w, BOX.h);
  // 航行軌跡：依當時船速分段上色（藍＝慢、黃紅＝快）
  if (sailPath.length > 1) {
    const vmax = isFoil() ? (boatKind === 'foiler2' ? 25 : 18) : 4.5, lim = (mapRange * 1.6) ** 2;
    g.lineWidth = 7 / sc; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = 0.9;
    const bins = TRACK_COLS.map(() => new Path2D());
    for (let i = 1; i <= sailPath.length; i++) {
      const a = sailPath[i - 1], b = i < sailPath.length ? sailPath[i] : { x: st.x, z: st.z, v: Math.max(0, st.u) };
      const dx = b.x - st.x, dz = b.z - st.z;
      if (dx * dx + dz * dz > lim) continue;
      const k = Math.min(TRACK_COLS.length - 1, Math.floor(clamp(b.v / vmax, 0, 0.999) * TRACK_COLS.length));
      bins[k].moveTo(a.x, a.z); bins[k].lineTo(b.x, b.z);
    }
    bins.forEach((p, k) => { g.strokeStyle = TRACK_COLS[k]; g.stroke(p); });
    g.globalAlpha = 1;
  }
  // route
  const rest = wps.slice(wpIndex);
  if (rest.length) {
    g.setLineDash([22 / sc * 0.5, 16 / sc * 0.5]); g.lineWidth = 5 / sc; g.strokeStyle = '#e0463c';
    g.beginPath(); g.moveTo(st.x, st.z); for (const w of rest) g.lineTo(w.x, w.z); g.stroke(); g.setLineDash([]);
  }
  for (const r of rivals) {   // 對手的位置
    g.fillStyle = '#' + r.color.toString(16).padStart(6, '0'); g.strokeStyle = '#fff'; g.lineWidth = 2 / sc;
    g.beginPath(); g.arc(r.s.x, r.s.z, 9 / sc, 0, TAU); g.fill(); g.stroke();
  }
  wps.forEach((w, i) => {
    g.beginPath(); g.arc(w.x, w.z, Math.max(w.r, 9 / sc), 0, TAU);
    g.fillStyle = i < wpIndex ? 'rgba(255,255,255,.25)' : (w.finish ? 'rgba(63,174,124,.85)' : (w.color ? 'rgba(242,179,61,.9)' : 'rgba(224,70,60,.85)')); g.fill();
  });
  g.restore();
  // wind arrows (flow direction, heading-up)
  const flow = (st.wind.dir + 180) * D2R - psi;
  g.save(); g.translate(C + R * 0.42, C - R * 0.42); g.rotate(flow);
  g.strokeStyle = '#4fe07a'; g.fillStyle = '#4fe07a'; g.lineWidth = 4;
  for (let k = -1; k <= 1; k++) {
    g.save(); g.translate(k * 16, Math.abs(k) * 8);
    g.beginPath(); g.moveTo(0, 24); g.lineTo(0, -18); g.stroke();
    g.beginPath(); g.moveTo(0, -28); g.lineTo(-8, -14); g.lineTo(8, -14); g.closePath(); g.fill();
    g.restore();
  }
  g.restore();
  // boat icon
  g.save(); g.translate(C, C);
  g.fillStyle = '#f3f6f8'; g.strokeStyle = '#1c2733'; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(12, -4, 8, 20); g.lineTo(-8, 20); g.quadraticCurveTo(-12, -4, 0, -24); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#e0463c'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(0, -6); g.lineTo(Math.sin(st.delta) * 22, -6 + Math.cos(st.delta) * 22); g.stroke();
  g.fillStyle = '#35b0ff'; g.fillRect(-14, 24, 28, 5);
  g.restore();
  // range label
  const lbl = T('map.radius', (mapRange / WORLD.KM).toFixed(0));
  g.font = '500 18px "Noto Sans TC", sans-serif';
  const pw = g.measureText(lbl).width + 26, px = C - pw / 2, py = C + R + 35, ph = 26, pr = 13;
  g.fillStyle = 'rgba(24, 36, 52, 0.78)';
  g.beginPath();
  g.moveTo(px + pr, py); g.arcTo(px + pw, py, px + pw, py + ph, pr);
  g.arcTo(px + pw, py + ph, px, py + ph, pr); g.arcTo(px, py + ph, px, py, pr);
  g.arcTo(px, py, px + pw, py, pr); g.closePath(); g.fill();
  g.fillStyle = '#f3f6f8'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(lbl, C, py + ph / 2 + 1);
}

// ---------------- Sail cloth animation ----------------
function updateSail(dt) {
  const p = sailGeo.attributes.position.array;
  const aa = Math.abs(st.alpha);
  const press = clamp(st.aws / 7, 0, 1.6);
  const luff = st.capsized ? 0 : 1 - smooth(aa / (8 * D2R));
  const fill = st.capsized ? 0 : smooth((aa - 2 * D2R) / (14 * D2R)) * Math.min(1, press);
  const sign = st.alpha < 0 ? -1 : 1;
  const depth = st.capsized ? 0.05 : 0.12 + 0.36 * fill;
  for (let j = 0; j <= STN; j++) for (let i = 0; i <= SN; i++) {
    const s = i / SN, t = j / STN, o = (j * (SN + 1) + i) * 3;
    const cam = 4 * s * (1 - s) * Math.pow(1 - t, 0.5);
    let off = sign * depth * cam * (1 - luff * 0.7);
    if (st.capsized) off += Math.sin(simT * 2.2 + s * 4 + t * 3) * 0.03 * s;
    else off += luff * Math.sin(simT * 17 + s * 7 + t * 5) * 0.16 * s * (1 - t) * Math.min(1, st.aws / 4);
    p[o] = sailBase[o] + off;
    p[o + 1] = sailBase[o + 1]; p[o + 2] = sailBase[o + 2];
  }
  sailGeo.attributes.position.needsUpdate = true;
  sailGeo.computeVertexNormals();

  // 風信帶
  const aaD = aa * R2D, lee = sign;
  const calm = st.capsized ? 1 : clamp(1 - st.aws / 2.5, 0, 1);
  TT.forEach((t, n) => {
    const o = (t.j * (SN + 1) + t.i) * 3;
    const bx = p[o] + t.side * 0.035, by = p[o + 1], bz = p[o + 2];
    // 這條是在上風面還是下風面？
    const leeward = t.side === lee;
    let target = 0;
    if (leeward && aaD > 27) target = clamp((aaD - 27) / 12, 0, 1);        // 失速：下風面氣流剝離
    if (!leeward && aaD < 9) target = clamp((9 - aaD) / 6, 0, 1);          // 太鬆：上風面氣流亂
    if (aaD > 60) target = 1;
    ttFlut[n] += (target - ttFlut[n]) * Math.min(1, dt * 4);
    const f = ttFlut[n];
    let x = bx, y = by, z = bz;
    const base = n * (TT_SEG + 1) * 2 * 3;
    for (let k = 0; k <= TT_SEG; k++) {
      if (k > 0) {
        const ph = simT * (14 + n * 1.7) + k * 1.3 + n * 2.1;
        // 平順：沿帆面往後；亂流：往外翻、上下捲；無風：下垂
        let vx = t.side * (0.05 + 0.8 * f * (0.6 + 0.4 * Math.sin(ph))), vy = -0.12 + f * 0.7 * Math.sin(ph * 1.3), vz = 1 - f * 0.9 * (0.5 + 0.5 * Math.cos(ph * 0.8));
        vx += Math.sin(ph * 0.5) * 0.05 * (1 - f);
        vx = lerp(vx, 0, calm); vy = lerp(vy, -1, calm); vz = lerp(vz, 0.15, calm);
        const L = 0.075 / Math.hypot(vx, vy, vz);
        x += vx * L; y += vy * L; z += vz * L;
      }
      ttPos[base + k * 6] = x; ttPos[base + k * 6 + 1] = y + 0.012; ttPos[base + k * 6 + 2] = z;
      ttPos[base + k * 6 + 3] = x; ttPos[base + k * 6 + 4] = y - 0.012; ttPos[base + k * 6 + 5] = z;
    }
  });
  ttGeo.attributes.position.needsUpdate = true;

  // 立體帆索鬆緊
  const cd = Math.cos(st.delta), sd = Math.sin(st.delta), bl = BOOM_L - 0.15;
  const ax = sd * bl, ay = BOOM_Y, az = MAST_Z + cd * bl;
  const bx2 = 0, by2 = gunY(2.95) + 0.03, bz2 = 2.95;
  const slack = clamp(st.sheet - Math.abs(st.delta), 0, 1);
  const sag = 0.02 + slack * 1.4;
  const sp = sheetGeo.attributes.position.array;
  for (let k = 0; k <= SHEET_N; k++) {
    const u = k / SHEET_N;
    const x = lerp(ax, bx2, u), y = lerp(ay, by2, u) - sag * 4 * u * (1 - u), z = lerp(az, bz2, u);
    const o = k * 6;
    sp[o] = x - 0.013; sp[o + 1] = y; sp[o + 2] = z;
    sp[o + 3] = x + 0.013; sp[o + 4] = y + 0.008; sp[o + 5] = z;
  }
  sheetGeo.attributes.position.needsUpdate = true;
}

// ---------------- Foiler spray ----------------
let wasCrash = 0, rideHold = 0;
function foilerSpray(dt, spd, fx, fz, rx, rz) {
  const water = waveHeight(env.waves, st.x, st.z, simT);
  // 下風側支柱切過水面的「公雞尾」水花
  if (st.depth > 0.1 && spd > 4) {
    const bx = st.x + rx * FOILER.hullX * st.board - fx * 0.3, bz = st.z + rz * FOILER.hullX * st.board - fz * 0.3;
    const wy = waveHeight(env.waves, bx, bz, simT);
    let n = Math.floor(spd * (lowPower ? 1.2 : 2) * dt * 10 + Math.random());
    while (n-- > 0) {
      const up = 1.2 + Math.random() * (1.5 + spd * 0.12), back = spd * (0.35 + Math.random() * 0.25);
      emit(bx, wy + 0.05, bz, st.vx - fx * back + rx * (Math.random() - 0.5) * 1.5, up, st.vz - fz * back + rz * (Math.random() - 0.5) * 1.5, 0.7 + Math.random() * 0.6, 0.3 + Math.random() * 0.4);
    }
    // 舵的支柱也會切出小水花
    if (Math.random() < spd * 0.08) for (const sx of [-1, 1]) {
      const ex = st.x + rx * FOILER.hullX * sx + fx * -7, ez = st.z + rz * FOILER.hullX * sx + fz * -7;
      emit(ex, waveHeight(env.waves, ex, ez, simT) + 0.05, ez, st.vx - fx * spd * 0.3, 0.8 + Math.random() * 1.5, st.vz - fz * spd * 0.3, 0.5, 0.25);
    }
  }
  // 船身在水中高速前進時的船首浪
  for (let i = 0; i < 2; i++) {
    const imm = st.imm[i];
    if (imm > 0.05 && spd > 3 && Math.random() < imm * spd * 0.15) {
      const sx = i ? 1 : -1, bx = st.x + rx * FOILER.hullX * sx + fx * 6.5, bz = st.z + rz * FOILER.hullX * sx + fz * 6.5;
      for (let k = 0; k < 3; k++) emit(bx, waveHeight(env.waves, bx, bz, simT) + 0.1, bz, st.vx * 0.5 + rx * (Math.random() - 0.5) * 3, 1 + Math.random() * 2, st.vz * 0.5 + rz * (Math.random() - 0.5) * 3, 0.8, 0.35 + Math.random() * 0.4);
    }
  }
  // 撞水瞬間的大片水花
  if (st.crash > 0.95 && wasCrash < 0.95) {
    for (let k = 0; k < (lowPower ? 90 : 180); k++) {
      const sx = Math.random() < 0.5 ? -1 : 1, bx = st.x + rx * FOILER.hullX * sx + fx * (2 + Math.random() * 5), bz = st.z + rz * FOILER.hullX * sx + fz * (2 + Math.random() * 5);
      emit(bx, water + 0.2, bz, st.vx * 0.7 + rx * sx * (1 + Math.random() * 4), 2 + Math.random() * 6, st.vz * 0.7 + rz * sx * (1 + Math.random() * 4), 1 + Math.random(), 0.5 + Math.random() * 0.8);
    }
  }
  wasCrash = st.crash;
  U.uFloatImm.value.set(clamp(st.imm[0] / 0.22, 0, 1.5), clamp(st.imm[1] / 0.22, 0, 1.5), 0);
}
function rideButton(el, dir) {
  const on = (e) => { e.preventDefault(); rideHold = dir; el.classList.add('down'); hideGpPrompt(); };
  const off = () => { rideHold = 0; el.classList.remove('down'); };
  el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('pointerleave', off);
}
rideButton($('bRideDn'), -1); rideButton($('bRideUp'), 1);

// ---------------- Computer opponents ----------------
// 電腦對手和玩家用同一套物理（同一種船、同一個風場與浪），只是由自動駕駛來掌舵與調帆：
// 目標在上風就沿最佳迎風角走到「layline」再換舷，目標在正下風就走寬角度順風；
// 每艘船的技術略有不同（迎風角、調帆誤差、反應速度），所以不會每次都同一艘贏
sailGroup.name = 'sailGroup'; pennant.name = 'pennant'; oar.name = 'oar'; wingGroup.name = 'wingGroup'; fPennant.name = 'fPennant';
boards.forEach((b) => { b.g.name = 'board' + b.side; });
const RIVAL_COLORS = [0xe0463c, 0x3f7fe0, 0xf2b33d, 0x9a5ce0];
let rivals = [];
function clearRivals() {
  for (const r of rivals) {
    scene.remove(r.g);
    if (r.mats) for (const m of r.mats) m.dispose();
  }
  rivals = [];
}
function rivalModel(kind, color) {
  const g = (kind === 'outrigger' ? outriggerBoat : foilerBoat).clone(true);
  g.visible = true;
  const tint = new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.35);
  const mats = [];
  g.traverse((o) => {
    if (o.userData && o.userData.noRival) { o.visible = false; return; }
    if (!o.isMesh && !o.isLine) return;
    o.castShadow = false; o.receiveShadow = false;
    if (o.name === 'waterCap') { o.visible = true; return; }
    if (o.geometry === ttGeo || o.geometry === sheetGeo) { o.visible = false; return; }
    if (o.geometry === sailGeo || o.geometry === wingGeo) { o.material = o.material.clone(); o.material.color.copy(tint); mats.push(o.material); }   // 每艘船的帆染上自己的顏色
    if (o.geometry === fHullGeo) { o.material = o.material.clone(); o.material.color.set(color); mats.push(o.material); }
  });
  scene.add(g);
  return {
    g, mats,
    sailGroup: g.getObjectByName('sailGroup'),
    pennant: g.getObjectByName('pennant'),
    oar: g.getObjectByName('oar'),
    waterCap: g.getObjectByName('waterCap'),
    wingGroup: g.getObjectByName('wingGroup'),
    fPennant: g.getObjectByName('fPennant'),
    boardM: g.getObjectByName('board-1'),
    boardP: g.getObjectByName('board1')
  };
}
const PREVIEW_FORM = {
  outrigger: { 1: [[9.5, -3.5]], 3: [[-10.0, -4.5], [10.0, -5.5], [-19.0, -11.5]] },
  foiler:    { 1: [[18.5, -7.0]], 3: [[-19.5, -9.0], [19.5, -11.5], [-36.0, -21.0]] }
};
function spawnPreviewRivals(n) {
  clearRivals();
  if (!n) return;
  for (let i = 0; i < n; i++) {
    const s = K().create();
    const rm = rivalModel(boatKind, RIVAL_COLORS[i % 4]);
    rivals.push({ s, kind: boatKind, g: rm.g, mats: rm.mats, parts: rm, color: RIVAL_COLORS[i % 4],
      wp: 0, done: false, time: 0, dnf: false, skill: 1, tack: 0, sheetErr: 0, name: i, lastUp: false, tackT: 0 });
  }
  updatePreviewRivals(0);
  rivalVisuals(0);
}
function updatePreviewRivals(dt) {
  if (!rivals.length || !st) return;
  const slots = (isFoil() ? PREVIEW_FORM.foiler : PREVIEW_FORM.outrigger)[rivals.length] || PREVIEW_FORM.foiler[3];
  const fx = Math.sin(st.psi), fz = -Math.cos(st.psi), rx = Math.cos(st.psi), rz = Math.sin(st.psi);
  const spanL = isFoil() ? 6.5 : 3.3, spanW = isFoil() ? FOILER.hullX : BOAT.floatX;
  for (let i = 0; i < rivals.length; i++) {
    const r = rivals[i], s = r.s, sl = slots[i % slots.length];
    const waveLat = Math.sin(simT * 0.55 + i * 2.1) * (isFoil() ? 0.8 : 0.45);
    const waveAft = Math.cos(simT * 0.42 + i * 1.7) * (isFoil() ? 1.0 : 0.55);
    const lat = sl[0] + waveLat, aft = sl[1] + waveAft;
    s.x = st.x + rx * lat + fx * aft;
    s.z = st.z + rz * lat + fz * aft;
    s.psi = st.psi + Math.sin(simT * 0.35 + i * 1.9) * 0.025;
    const hb = waveHeight(env.waves, s.x + fx * spanL, s.z + fz * spanL, simT);
    const hst_ = waveHeight(env.waves, s.x - fx * spanL, s.z - fz * spanL, simT);
    const hp = waveHeight(env.waves, s.x - rx * spanW, s.z - rz * spanW, simT);
    const hst = waveHeight(env.waves, s.x + rx * spanW, s.z + rz * spanW, simT);
    const hc = waveHeight(env.waves, s.x, s.z, simT);
    const baseRide = isFoil() ? Math.max(0, st.ride || 0) : 0.03;
    const targetY = hc + baseRide;
    s.y = dt > 0 ? lerp(s.y, targetY, Math.min(1, dt * 8)) : targetY;
    const targetPitch = isFoil() && (st.foiling || 0) > 0.5 ? 0.015 : Math.atan2(hb - hst_, spanL * 2) * 0.85;
    s.pitch = dt > 0 ? lerp(s.pitch, targetPitch, Math.min(1, dt * 8)) : targetPitch;
    s.roll = isFoil() ? 0 : Math.atan2(hst - hp, spanW * 2) * 0.85;
    s.heel = st.heel * (0.9 + 0.06 * i);
    s.delta = st.delta * (0.96 + 0.03 * i);
    s.deltaFree = st.deltaFree;
    s.rudder = st.rudder;
    if (isFoil()) { s.board = st.board; s.boardDown = st.boardDown; }
  }
}
function spawnRivals(n, start) {
  clearRivals();
  if (!n || missionKey === 'lesson' || missionKey === 'free') return;
  const len = isFoil() ? 16 : 8;
  const ux = Math.cos(start.psi * D2R), uz = Math.sin(start.psi * D2R);   // 起點橫向排開
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, k = Math.floor(i / 2) + 1;
    let x = start.x + ux * side * k * len * 2.2, z = start.z + uz * side * k * len * 2.2;
    if (terrainHeight(x, z) > -6) { x = start.x - ux * side * k * len * 2.2; z = start.z - uz * side * k * len * 2.2; }
    const s = K().create();
    s.x = x; s.z = z; s.psi = st.psi; s.wind = windAt(env, simT, x, z);
    if (isFoil()) { s.sheet = 60 * D2R; s.delta = -55 * D2R; }
    const skill = 0.86 + 0.14 * ((i * 0.618 + 0.3) % 1);
    const rm = rivalModel(boatKind, RIVAL_COLORS[i % 4]);
    rivals.push({ s, kind: boatKind, g: rm.g, mats: rm.mats, parts: rm, color: RIVAL_COLORS[i % 4], wp: 0, done: false, time: 0, dnf: false,
      skill, tack: 0, sheetErr: (Math.random() - 0.5) * 0.12 * (1 - skill) * 6, name: i, lastUp: false, tackT: 0 });
  }
}
function rivalStep(r, dt) {
  const s = r.s, foil = r.kind !== 'outrigger', step = foil ? stepFoiler : stepBoat, ideal = foil ? idealSheetFoiler : idealSheet;
  let rud = 0, sheetT = s.sheet;
  if (!r.done && wps.length) {
    const W = windAt(env, simT, s.x, s.z), tg = wps[Math.min(r.wp, wps.length - 1)];
    const brg = Math.atan2(tg.x - s.x, -(tg.z - s.z)) * R2D;
    const rel = ((brg - W.dir + 540) % 360) - 180;                     // 目標相對於風來向的角度
    const upA = (foil ? 46 : 60) + (1 - r.skill) * 25, downA = foil ? 145 : 170;
    let head = brg;
    r.tackT += dt;
    if (Math.abs(rel) < upA + (r.lastUp ? 3 : 0)) {                     // 目標在上風：走迎風角，到 layline 才換舷
      if (!r.tack) r.tack = Math.sign(wrapPi(s.psi - W.dir * D2R)) || 1;   // 先沿目前這一舷走，不要一開始就硬轉過風
      const ahead = terrainHeight(s.x + Math.sin((W.dir + upA * r.tack) * D2R) * 90, s.z - Math.cos((W.dir + upA * r.tack) * D2R) * 90);
      if (ahead > -6 && r.tackT > 6) { r.tack = -r.tack; r.tackT = 0; }   // 前面是陸地就提早換舷
      head = W.dir + upA * r.tack; r.lastUp = true;
    } else if (Math.abs(rel) > downA) {                                 // 目標在正下風：走寬角度順風、交替
      if (!r.tack) r.tack = Math.sign(rel) || 1;
      head = W.dir + downA * r.tack; r.lastUp = false;
    } else { r.tack = 0; r.lastUp = false; }
    const err = Math.atan2(Math.sin(head * D2R - s.psi), Math.cos(head * D2R - s.psi));
    rud = clamp(err * (2.2 + r.skill) - s.r * 2, -1, 1);
    sheetT = ideal(s) + r.sheetErr;
    if (Math.hypot(tg.x - s.x, tg.z - s.z) < tg.r) {
      if (tg.finish) { r.done = true; r.time = elapsed; } else r.wp++;
    }
  } else sheetT = (foil ? FOILER : BOAT).sheetMax;                      // 完賽後放帆慢下來
  step(s, env, { rudder: rud, sheetTarget: sheetT, ride: 0 }, simT, dt);
  if (s.overheel > 0.8 && !s.capsized) { s.capsized = true; s.capSide = Math.sign(s.heel) || 1; r.dnf = true; r.done = true; }
  // 與玩家、其他對手的碰撞：兩船重疊時互相推開並吸收一部分速度
  const minD = foil ? 15 : 7.5;
  for (let j = -1; j < rivals.length; j++) {
    const o = j < 0 ? st : rivals[j].s;
    if (o === s) continue;
    const dx = s.x - o.x, dz = s.z - o.z, d = Math.hypot(dx, dz);
    if (d > 0.01 && d < minD) {
      const push = (minD - d) * 0.5, nx = dx / d, nz = dz / d;
      s.x += nx * push; s.z += nz * push; o.x -= nx * push; o.z -= nz * push;
      const rv = (s.vx - o.vx) * nx + (s.vz - o.vz) * nz;
      if (rv < 0) { s.vx -= nx * rv * 0.6; s.vz -= nz * rv * 0.6; o.vx += nx * rv * 0.6; o.vz += nz * rv * 0.6; }
    }
  }
}
function rivalVisuals(dt) {
  for (const r of rivals) {
    const s = r.s, p = r.parts;
    r.g.position.set(s.x, s.y + 0.02, s.z);
    r.g.rotation.set(s.pitch, -s.psi, s.roll + s.heel);
    if (p.waterCap) p.waterCap.visible = !s.capsized && Math.abs(s.heel) < 0.85;
    if (r.kind === 'outrigger') {
      p.sailGroup.rotation.y = s.delta;
      p.pennant.rotation.y = s.deltaFree;
      p.oar.rotation.y = s.rudder * 0.5;
    } else {
      p.wingGroup.rotation.y = s.delta;
      p.fPennant.rotation.y = s.deltaFree;
      if (p.boardM) p.boardM.position.y = (-1 === s.board ? 1 - s.boardDown : 1) * (FOILER.foilDepth + 0.3);
      if (p.boardP) p.boardP.position.y = (1 === s.board ? 1 - s.boardDown : 1) * (FOILER.foilDepth + 0.3);
    }
  }
}
// 名次：已完賽的依完賽時間，其他的依「通過幾個標」與離下一個標的距離
function standings() {
  const prog = (s, wp, done, time, dnf) => {
    if (dnf) return -1e9;
    if (done) return 1e9 - time;
    const t = wps[Math.min(wp, wps.length - 1)];
    return wp * 1e6 - Math.hypot(t.x - s.x, t.z - s.z);
  };
  const list = [{ me: true, p: prog(st, wpIndex, mode === 'end' && finishedOk, elapsed, false), done: mode === 'end' && finishedOk, time: elapsed, s: st, wp: wpIndex },
    ...rivals.map((r, i) => ({ me: false, i, p: prog(r.s, r.wp, r.done && !r.dnf, r.time, r.dnf), done: r.done && !r.dnf, dnf: r.dnf, time: r.time, s: r.s, wp: r.wp, color: r.color }))];
  return list.sort((a, b) => b.p - a.p);
}
let finishedOk = false;

// ---------------- Main loop ----------------
const clock = new THREE.Clock();
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
let titleSpin = 0;
const WORLD_UP = new THREE.Vector3(0, 1, 0);

function idealPreviewDist(kind, oppN) {
  if (kind === 'outrigger') return oppN >= 3 ? 27 : oppN >= 1 ? 21 : 16;
  return oppN >= 3 ? 49 : oppN >= 1 ? 39 : 30;
}
function applyPreviewOffset() {
  if (mode !== 'title' || previewPeek) { camera.clearViewOffset(); return; }
  const ov = $('startOv'), card = ov && ov.querySelector('.card');
  if (!ov || ov.hidden || !card) { camera.clearViewOffset(); return; }
  const w = innerWidth, h = innerHeight;
  const r = card.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) { camera.clearViewOffset(); return; }
  if (w <= 760 && h > 520) {
    const bar = $('previewBar');
    const barB = bar ? bar.getBoundingClientRect().bottom : 0;
    const targetY = Math.max(barB + 60, (barB + r.top) * 0.5);
    camera.setViewOffset(w, h, 0, h * 0.5 - targetY, w, h);
  } else {
    const openW = Math.max(160, w - r.right);
    const targetX = r.right + openW * 0.5;
    camera.setViewOffset(w, h, w * 0.5 - targetX, 0, w, h);
  }
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 72 : 58;
  camera.updateProjectionMatrix();
  applyPreviewOffset();
  pUni.uScale.value = h * renderer.getPixelRatio() / (2 * Math.tan(camera.fov * D2R / 2));
}
addEventListener('resize', resize); resize();
let ftAcc = 0, ftN = 0, ftSkip = 20;
// 效能資訊（暫停選單可開關）：實際幀率、每幀時間、目前解析度倍率
let perfOn = false, pfAcc = 0, pfN = 0, pfT = 0;
function perfTick(raw) {
  if (!perfOn || raw <= 0 || raw > 0.25) return;
  pfAcc += raw; pfN++; pfT += raw;
  if (pfT > 0.5) {
    const ms = pfAcc / pfN * 1000;
    const ri = renderer.info && renderer.info.render;
    const gpuStr = ri ? `・${ri.calls} dc・${(ri.triangles / 1000).toFixed(1)}k tri` : '';
    $('perf').innerHTML = `${(1000 / ms).toFixed(0)} fps・${ms.toFixed(1)} ms<br>×${dpr.toFixed(2)}${qualityMode === 'auto' ? T('perf.auto') : ''}・${renderer.domElement.width}×${renderer.domElement.height}${gpuStr}`;
    pfAcc = 0; pfN = 0; pfT = 0;
  }
}
// 自動解析度：從 1.5 倍開始；約 1 秒評估一次幀時間，有餘裕逐步升到原生，低於目標則迅速降階保住流暢度
let refFrame = 1, lastUp = -1;
function setDpr(v) { dpr = v; renderer.setPixelRatio(dpr); resize(); ftSkip = 20; ftAcc = 0; ftN = 0; }
function adaptResolution(raw) {
  perfTick(raw);
  if (qualityMode !== 'auto' || document.hidden || mode === 'paused' || raw <= 0 || raw > 0.25) return;
  if (ftSkip > 0) { ftSkip--; return; }
  ftAcc += raw; ftN++;
  if (ftAcc < 1.0 || ftN < 16) return;
  const avg = ftAcc / ftN; ftAcc = 0; ftN = 0;
  refFrame = Math.min(refFrame, avg);
  if (lastUp >= 0 && avg > refFrame * 1.05) {
    dprCeil = lastUp - 0.25; lastUp = -1; setDpr(Math.max(DPR_MIN, dpr - 0.25)); return;
  }
  lastUp = -1;
  if (avg > 1 / 30 && dpr > DPR_MIN + 0.01) { setDpr(Math.max(DPR_MIN, dpr - 0.5)); return; }
  if (avg > Math.max(1 / 48, refFrame * 1.25) && dpr > DPR_MIN + 0.01) { setDpr(Math.max(DPR_MIN, dpr - 0.25)); return; }
  if (avg < Math.min(1 / 54, refFrame * 1.06) && dpr + 0.25 <= dprCeil + 0.001) { lastUp = dpr + 0.25; setDpr(dpr + 0.25); }
}
function applyQuality(q) {
  qualityMode = q;
  if (q === 'native') setDpr(DPR_NATIVE);
  else if (q === 'eco') setDpr(Math.min(DPR_NATIVE, 1.5));
  else if (q === 'x2') setDpr(Math.min(DPR_NATIVE, 2));
  else { dprCeil = DPR_NATIVE; refFrame = 1; lastUp = -1; setDpr(Math.min(DPR_NATIVE, 1.5)); }
  $('bQuality').textContent = T('q.' + q, DPR_NATIVE);
}

function physics(dt) {
  // steering & sheet inputs
  // 按住越久，舵打得越多；放開後慢慢回正
  const hold = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (hold !== 0) {
    if (Math.sign(rudCmd) !== hold && rudCmd !== 0) rudCmd += hold * 3.0 * dt;
    else rudCmd += hold * 1.4 * dt;
  } else if (gpInput.steerActive) {
    rudCmd += (gpInput.steer - rudCmd) * Math.min(1, dt * 9);
  } else rudCmd -= clamp(rudCmd, -1.8 * dt, 1.8 * dt);
  rudCmd = clamp(rudCmd, -1, 1);
  let rud = rudCmd;
  if (mode === 'title') {
    const wantPsi = (env.windBase + 95) * D2R + Math.sin(simT * 0.12) * 0.14;
    const fx = Math.sin(st.psi), fz = -Math.cos(st.psi);
    const ahead = terrainHeight(st.x + fx * 140, st.z + fz * 140);
    const err = wrapPi(wantPsi - st.psi);
    rud = ahead > -8 ? 0.65 : clamp(err * 1.4 - st.r * 1.5, -0.45, 0.45);
  }
  const shIn = input.sheetIn || (!isFoil() && input.arrowUp);
  const shOut = input.sheetOut || (!isFoil() && input.arrowDown);
  if (autoTrim || mode === 'title') {
    sheetTarget = K().ideal(st);
  } else {
    if (shIn) sheetTarget -= 0.8 * dt;
    if (shOut) sheetTarget += 0.8 * dt;
    if (Math.abs(gpInput.sheetDelta) > 0.01) sheetTarget += gpInput.sheetDelta * 1.15 * dt;
  }
  sheetTarget = clamp(sheetTarget, K().min, K().max);
  const keyRide = (input.rideUp || (isFoil() && input.arrowUp) || rideHold > 0 ? 1 : 0) - (input.rideDown || (isFoil() && input.arrowDown) || rideHold < 0 ? 1 : 0);
  const inp = { rudder: rud, sheetTarget, ride: keyRide !== 0 ? keyRide : gpInput.ride };
  const ox = st.x, oz = st.z;
  if (st.capsized) { inp.sheetTarget = K().max; inp.rudder = 0; }
  K().step(st, env, inp, simT, dt);
  if (mode === 'play' || mode === 'end') for (const r of rivals) rivalStep(r, dt);
  if (!st.capsized && st.overheel > 0.8 && mode === 'play') {
    st.capsized = true;
    st.capSide = Math.sign(st.heel) || 1;
    clearTimeout(capsizeTimer);
    capsizeTimer = setTimeout(() => { capsizeTimer = 0; if (mode === 'play') finish(false, 'capsize'); }, 1600);
  }
  if (mode === 'play') {
    distSailed += Math.hypot(st.x - ox, st.z - oz);
    // 小地圖軌跡：每移動約 3 m（或每 2 秒）記一個點，連同當時船速
    trackT += dt;
    const lp = sailPath[sailPath.length - 1];
    if (!lp || Math.hypot(st.x - lp.x, st.z - lp.z) > 3 || trackT > 2) {
      sailPath.push({ x: st.x, z: st.z, v: Math.max(0, st.u) }); trackT = 0;
      if (sailPath.length > 4000) sailPath.splice(0, 500);
    }
  }
}

// ---------------- Missions ----------------
const compass = (deg) => ({ x: Math.sin(deg * D2R), z: -Math.cos(deg * D2R) });
const addv = (p, deg, d) => { const u = compass(deg); return { x: p.x + u.x * d, z: p.z + u.z * d }; };
const deep = (p) => terrainHeight(p.x, p.z) < -6;
const GI = WORLD.islands.find((i) => i.en === 'Green Island'), LY = WORLD.islands.find((i) => i.en === 'Orchid Island');
// 開放水域的賽道長度依船型調整，讓每種船跑一趟大約都是五分鐘上下
const COURSE = { race: { outrigger: 320, foiler: 1800, foiler2: 2300 }, sprint: { outrigger: 800, foiler: 4200, foiler2: 5400 } };
const MISSIONS = {
  lesson: {
    timer: 'up',
    setup: () => ({ start: { x: 650, z: -150, psi: windAt(env, simT).dir + 90 }, wps: [] })
  },
  race: {
    timer: 'up',
    setup: () => {
      const S = { x: 720, z: -300 }, W = addv(S, env.windBase, COURSE.race[boatKind]);
      const st0 = addv(S, env.windBase + 180, 45);
      return { start: { x: st0.x, z: st0.z, psi: windAt(env, simT).dir + 65 }, wps: [
        { ...W, r: 20, name: '上風標', en: 'Windward mark', color: 0xf2b33d },
        { ...S, r: 24, name: '終點', en: 'Finish', finish: true }] };
    }
  },
  green: {
    timer: 'up',
    setup: () => {
      const R = 85;
      return { start: { x: GI.x - 117, z: GI.z - 114, psi: Math.max(100, windAt(env, simT).dir + 70) }, wps: [
        { x: GI.x + R, z: GI.z - R, r: 30, name: '東北浮標', en: 'NE buoy' },
        { x: GI.x + R, z: GI.z + R, r: 30, name: '東南浮標', en: 'SE buoy' },
        { x: GI.x - R, z: GI.z + R, r: 30, name: '西南浮標', en: 'SW buoy' },
        { x: GI.x - R, z: GI.z - R, r: 30, name: '西北終點', en: 'NW finish', finish: true }] };
    }
  },
  jade: {
    timer: 'down',
    setup: () => ({ start: { x: 200, z: 0, psi: Math.max(118, windAt(env, simT).dir + 70) }, wps: [
      { x: GI.x - 112, z: GI.z + 30, r: 42, name: '綠島西側', en: 'West of Green Island' },
      { x: GI.x + 8, z: GI.z + 120, r: 42, name: '綠島南側', en: 'South of Green Island' },
      { x: LY.x, z: LY.z - 155, r: 55, name: '蘭嶼', en: 'Orchid Island', finish: true }] })
  },
  strait: {
    timer: 'up',
    setup: () => {
      const S = WORLD.ll(23.38, 120.03), P = WORLD.islands.find((i) => i.en === 'Penghu');
      return { start: { x: S.x, z: S.z, psi: windAt(env, simT).dir + 250 }, wps: [
        { x: P.x + P.r + 65, z: P.z + 20, r: 50, name: '澎湖馬公', en: 'Magong, Penghu', finish: true }] };
    }
  },
  sprint: {
    timer: 'up',
    setup: () => {
      const S = { x: 500, z: 500 }, dir = env.windBase + 95, E = addv(S, dir, COURSE.sprint[boatKind]);
      return { start: { x: S.x, z: S.z, psi: windAt(env, simT).dir + 95 }, wps: [{ ...E, r: 28, name: '終點', en: 'Finish', finish: true }] };
    }
  },
  free: {
    timer: 'none',
    setup: () => ({ start: { x: 200, z: 0, psi: Math.max(118, windAt(env, simT).dir + 70) }, wps: [] })
  }
};
const MT = (k, f) => T(`m.${k}.${f}`);

// 帆船教室的步驟：每一步有說明、完成條件，必要時會放一顆浮標
const LESSON_STEPS = [
  { key: 1,
    init: () => { toggleAuto(false); sheetTarget = K().max; },
    check: () => st.u > 1.6, prog: () => clamp(st.u / 1.6, 0, 1) },
  { key: 2,
    init: (L) => { L.hold = 0; },
    tick: (L, dt) => { const aa = Math.abs(st.alpha) * R2D; if (aa >= K().luff + 1 && aa <= K().stall && st.u > 2) L.hold += dt; else L.hold = Math.max(0, L.hold - dt * 0.5); },
    check: (L) => L.hold >= 4, prog: (L) => L.hold / 4 },
  { key: 3,
    init: (L) => {
      const side = st.twa > 0 ? 1 : -1;
      let p = addv(st, st.wind.dir - 150 * side, 170);
      if (!deep(p)) p = addv(st, st.wind.dir + 150 * side, 170);
      L.wp = { ...p, r: 18, name: '順風浮標', en: 'Downwind buoy' };
    } },
  { key: 4,
    init: (L) => { L.wp = { ...addv(L.wp, env.windBase, 230), r: 20, name: '上風浮標', en: 'Upwind buoy' }; L.tacks = 0; L.side = Math.sign(st.twa); },
    tick: (L) => { const s = Math.sign(st.twa); if (Math.abs(st.twa) < 80 * D2R && s !== L.side && s !== 0) { L.tacks++; L.side = s; toast(T('t.tack'), T('t.tacks', L.tacks)); } else if (Math.abs(st.twa) >= 80 * D2R) L.side = s; },
    note: (L) => T('t.tacks', L.tacks) },
  { key: 5,
    init: (L) => {
      let p = addv(L.wp, env.windBase + 90, 210);
      if (!deep(p)) p = addv(L.wp, env.windBase - 90, 210);
      L.wp = { ...p, r: 22, name: '終點浮標', en: 'Finish buoy', finish: true };
    } }
];
const stepT = (i) => T(`l.${LESSON_STEPS[i].key}.t`);
function renderCoach() {
  if (!lesson) return;
  const i = lesson.step;
  $('coachStep').textContent = T('step', i + 1, LESSON_STEPS.length);
  $('coachTitle').textContent = stepT(i);
  $('coachText').textContent = T(`l.${LESSON_STEPS[i].key}.x`);
}
function lessonEnter(i) {
  lesson.step = i;
  const S = LESSON_STEPS[i];
  if (S.init) S.init(lesson);
  wps = i >= 2 && lesson.wp ? [lesson.wp] : [];
  wpIndex = 0; buildMarkers(wps); updateMarkers();
  renderCoach();
}
function lessonTick(dt) {
  const S = LESSON_STEPS[lesson.step];
  if (S.tick) S.tick(lesson, dt);
  let done = S.check ? S.check(lesson) : false;
  if (wps.length && Math.hypot(wps[0].x - st.x, wps[0].z - st.z) < wps[0].r) done = true;
  const pr = S.prog ? clamp(S.prog(lesson), 0, 1) : null;
  $('coachBar').style.transform = `scaleX(${pr === null ? 0 : pr.toFixed(3)})`;
  $('coachBarWrap').hidden = pr === null;
  $('coachNote').textContent = S.note ? S.note(lesson) : '';
  if (done) {
    if (lesson.step + 1 >= LESSON_STEPS.length) { finish(true); return; }
    toast(T('t.done', stepT(lesson.step)), T('t.nextStep', stepT(lesson.step + 1)));
    lessonEnter(lesson.step + 1);
  }
}

function bestKey() { return 'sail-best:' + missionKey + ':' + seaKey + ':' + boatKind; }
function readBest() { try { const v = localStorage.getItem(bestKey()); return v ? parseFloat(v) : null; } catch (e) { return null; } }
function writeBest(t) { try { localStorage.setItem(bestKey(), String(t)); } catch (e) { /* storage unavailable */ } }

function checkProgress(dt) {
  if (mode !== 'play') return;
  if (lesson) { lessonTick(dt); return; }
  if (!wps.length) return;
  const w = wps[wpIndex];
  if (Math.hypot(w.x - st.x, w.z - st.z) < w.r) {
    if (w.finish) { finish(true); return; }
    toast(T('t.passed', wpName(w)), T('t.nextStop', wpName(wps[wpIndex + 1])));
    wpIndex++; updateMarkers();
  }
  if (mission.timer === 'down' && elapsed >= timeLimit) finish(false);
}

function finish(ok, reason) {
  mode = 'end'; finishedOk = ok;
  const km = (distSailed / WORLD.KM).toFixed(1);
  const W = MT(missionKey, 'win') || ['', '', ''];
  $('endTitle').textContent = ok ? W[0] : reason === 'capsize' ? T('end.capsize') : T('end.timeout');
  $('endEn').textContent = ok ? W[1] : reason === 'capsize' ? T('end.capsizeEn') : T('end.timeoutEn');
  let text = W[2];
  if (reason === 'capsize') {
    text = T('end.capsizeText');
  } else if (!ok) {
    const w = wps[wpIndex];
    text = T('end.timeoutText', wpName(w), (Math.hypot(w.x - st.x, w.z - st.z) / WORLD.KM).toFixed(1));
  }
  let rec = '';
  if (ok && mission.timer === 'up' && !lesson) {
    const best = readBest();
    if (best === null || elapsed < best) { writeBest(elapsed); const R1 = best === null ? T('st.first') : T('st.newRec', (best - elapsed).toFixed(1)); rec = `<div>${R1[0]}<b>${R1[1]}</b></div>`; }
    else rec = `<div>${T('st.best')}<b>${fmtTime(best)}</b></div>`;
  }
  $('endText').textContent = text;
  $('endStats').innerHTML = `<div>${T('st.time')}<b>${fmtTime(elapsed)}</b></div><div>${T('st.top')}<b>${(maxSpeed * 1.944).toFixed(1)} kn</b></div>` +
    (rec || `<div>${T('st.dist')}<b>${km} km</b></div>`);
  // 名次表
  if (rivals.length) {
    const L = standings();
    $('endRank').innerHTML = `<h2>${T('res.title')}</h2><ol>` + L.map((e) => {
      const who = e.me ? `<b>${T('res.you')}</b>` : `<i style="background:#${e.color.toString(16).padStart(6, '0')}"></i>${T('res.rival', e.i + 1)}`;
      const t = wps[Math.min(e.wp, wps.length - 1)];
      const res = e.dnf ? T('res.dnf') : e.done ? fmtTime(e.time) : T('res.racing', (Math.hypot(t.x - e.s.x, t.z - e.s.z) / WORLD.KM).toFixed(1));
      return `<li>${who}<span>${res}</span></li>`; }).join('') + '</ol>';
    $('endRank').hidden = false;
  } else $('endRank').hidden = true;
  $('endOv').hidden = false;
  $('bFree').hidden = reason === 'capsize';
  $('controls').classList.remove('on');
  $('coach').hidden = true;
  showBanner('', '', false);
}

function startGame() {
  const sel = document.querySelector('input[name="sea"]:checked');
  const ms = document.querySelector('input[name="mission"]:checked');
  missionKey = ms ? ms.value : 'jade';
  mission = MISSIONS[missionKey];
  const bs = document.querySelector('input[name="boat"]:checked');
  let kind = bs ? bs.value : 'outrigger';
  setBoatKind(kind);
  setupSea(sel ? sel.value : 'moderate');
  const S = mission.setup();
  wps = S.wps;
  resetBoat(S.start);
  finishedOk = false;
  const oq = document.querySelector('input[name="opp"]:checked');
  spawnRivals(oq ? +oq.value : 0, S.start);
  timeLimit = mission.timer === 'down' ? SEA_STATES[seaKey].time : 0;
  lesson = missionKey === 'lesson' ? { step: 0 } : null;
  buildMarkers(wps); updateMarkers();
  mode = 'play'; hudT = 0;
  setPreviewPeek(false);
  orbitYaw = 0; orbitPitch = 0;
  camera.clearViewOffset();
  camDist = K().cam;
  $('startOv').hidden = true; $('endOv').hidden = true; $('pauseOv').hidden = true;
  $('hud').classList.add('on'); $('controls').classList.add('on');
  $('timeLabel').innerHTML = T(mission.timer === 'down' ? 'hud.remain' : 'hud.elapsed');
  $('coach').hidden = !lesson;
  if (lesson) lessonEnter(0);
  initAudio();
  toast(T('t.start'), wps.length ? T('t.first', wpName(wps[0])) : MT(missionKey, 'name'));
}
function updatePreviewBar() {
  const pick = (n, d) => { const e = document.querySelector(`input[name="${n}"]:checked`); return e ? e.value : d; };
  const mk = pick('mission', 'lesson'), bk = pick('boat', 'outrigger'), sk = pick('sea', 'moderate'), oppN = +pick('opp', '3');
  if ($('previewTitle')) $('previewTitle').textContent = `${T('boat.' + bk)} · ${T('sea.' + sk)} · ${oppN > 0 ? T('prev.oppN', oppN) : T('prev.opp0')}`;
  if ($('oppNote')) {
    const solo = (mk === 'lesson' || mk === 'free') && oppN > 0;
    $('oppNote').textContent = solo ? T('opp.soloNote') : '';
    $('oppNote').hidden = !solo;
  }
}
function setPreviewPeek(on) {
  previewPeek = !!on;
  const ov = $('startOv');
  if (ov) ov.classList.toggle('peeking', previewPeek);
  const btn = $('bPreviewToggle');
  if (btn) {
    btn.textContent = T(previewPeek ? 'prev.menu' : 'prev.full');
    btn.setAttribute('aria-pressed', String(previewPeek));
  }
  if ($('bPreviewStart')) $('bPreviewStart').hidden = !previewPeek;
  applyPreviewOffset();
}
function syncPreview(opts = {}) {
  const pick = (n, d) => { const e = document.querySelector(`input[name="${n}"]:checked`); return e ? e.value : d; };
  const mk = pick('mission', 'lesson'), bk = pick('boat', 'outrigger'), sk = pick('sea', 'moderate'), oppN = +pick('opp', '3');
  const boatChanged = bk !== boatKind, missionChanged = mk !== previewMissionKey, oppChanged = oppN !== rivals.length;
  if (sk !== seaKey || opts.force) setupSea(sk);
  const S = MISSIONS[mk].setup();
  const needBoatReset = boatChanged || opts.resetBoatState || missionChanged || !st || st.capsized;
  if (needBoatReset) {
    const startPos = (opts.resetPos || missionChanged || !st || st.capsized) ? S.start : { x: st.x, z: st.z, psi: st.psi * R2D };
    const prevDist = camDist;
    setBoatKind(bk);
    resetBoat(startPos);
    wps = []; buildMarkers(wps);
    camDist = opts.resetPos ? idealPreviewDist(bk, oppN) : prevDist;
    const cru = bk === 'outrigger' ? Math.min(3.4, env.windSpeed * 0.45) : Math.min(bk === 'foiler2' ? 14.5 : 11.5, Math.max(4.5, env.windSpeed * 1.15));
    st.vx = Math.sin(st.psi) * cru; st.vz = -Math.cos(st.psi) * cru; st.u = cru;
    st.wind = windAt(env, simT, st.x, st.z);
    const fx = Math.sin(st.psi), fz = -Math.cos(st.psi), rx = Math.cos(st.psi), rz = Math.sin(st.psi);
    const Vaf = (st.wind.x - st.vx) * fx + (st.wind.z - st.vz) * fz;
    const Var = (st.wind.x - st.vx) * rx + (st.wind.z - st.vz) * rz;
    const df = Math.atan2(Var, -Vaf);
    st.sheet = K().ideal(st);
    st.delta = Math.sign(df || -1) * Math.min(Math.abs(df), st.sheet);
    if (isFoil()) {
      st.board = Math.sign(Var) || 1;
      st.boardDown = 1;
      for (const b of boards) b.raise = b.side === st.board ? 0 : 1;
    }
  } else {
    st.wind = windAt(env, simT, st.x, st.z);
  }
  if (boatChanged || oppChanged || opts.resetBoatState || missionChanged) spawnPreviewRivals(oppN);
  previewMissionKey = mk;
  previewDistTarget = idealPreviewDist(bk, oppN);
  if (boatChanged || oppChanged || opts.resetPos) userZoomedTitle = false;
  updatePreviewBar();
  applyPreviewOffset();
}
function openMenu() {
  clearTimeout(capsizeTimer); capsizeTimer = 0;
  mode = 'title'; clearRivals();
  $('pauseOv').hidden = true; $('endOv').hidden = true; $('startOv').hidden = false;
  $('hud').classList.remove('on'); $('controls').classList.remove('on'); $('coach').hidden = true;
  showBanner('', '', false); lastBanner = '';
  refreshMissionInfo();
  setPreviewPeek(false);
  syncPreview({ resetBoatState: true, resetPos: true, force: true });
}
$('bStart').addEventListener('click', startGame);
$('bAgain').addEventListener('click', startGame);
$('bRestart').addEventListener('click', startGame);
$('bMenu').addEventListener('click', openMenu);
$('bEndMenu').addEventListener('click', openMenu);
$('bPreviewToggle').addEventListener('click', () => setPreviewPeek(!previewPeek));
$('bPreviewStart').addEventListener('click', startGame);
$('bResume').addEventListener('click', togglePause);
$('bQuality').addEventListener('click', () => applyQuality({ auto: 'native', native: 'x2', x2: 'eco', eco: 'auto' }[qualityMode]));
$('bPerf').addEventListener('click', () => { perfOn = !perfOn; $('perf').hidden = !perfOn; document.body.classList.toggle('perf-on', perfOn); $('bPerf').textContent = T(perfOn ? 'b.perfOff' : 'b.perfOn'); });
$('bFree').addEventListener('click', () => {
  mode = 'play'; missionKey = 'free'; mission = MISSIONS.free; lesson = null; clearRivals();
  wps = []; buildMarkers(wps); elapsed = 0; timeLimit = 0; hudT = 0;
  $('timeLabel').innerHTML = T('hud.elapsed');
  $('endOv').hidden = true; $('controls').classList.add('on');
  toast(T('t.free'), T('t.freeSub'));
});

// 任務、船型、海況選單（依目前語言產生，切換語言時保留原本的選擇）
const SEA_ORDER = ['calm', 'moderate', 'rough', 'storm', 'harbor'], BOAT_ORDER = ['outrigger', 'foiler', 'foiler2'];
function buildLists() {
  const pick = (n, d) => { const e = document.querySelector(`input[name="${n}"]:checked`); return e ? e.value : d; };
  const mSel = pick('mission', 'lesson'), bSel = pick('boat', 'outrigger'), sSel = pick('sea', 'moderate');
  const radio = (name, v, sel, title, sub) => `<label><input type="radio" name="${name}" value="${v}"${v === sel ? ' checked' : ''}><b>${title}</b><span>${sub}</span></label>`;
  $('missions').innerHTML = Object.keys(MISSIONS).map((k) => radio('mission', k, mSel, MT(k, 'name'), MT(k, 'tag'))).join('');
  const oSel = pick('opp', '3');
  $('opps').innerHTML = ['0', '1', '3'].map((k) => radio('opp', k, oSel, T('opp.' + k), T('opp.' + k + '.d'))).join('');
  $('boats').innerHTML = BOAT_ORDER.map((k) => radio('boat', k, bSel, T('boat.' + k), T('boat.' + k + '.d'))).join('');
  $('seas').innerHTML = SEA_ORDER.map((k) => { const S = SEA_STATES[k];
    return radio('sea', k, sSel, T('sea.' + k), T('sea.detail', S.wind, S.hs) + (STR.zh['sea.' + k + '.x'] ? T('sea.' + k + '.x') : '')); }).join('');
}
const onMenuChange = () => { refreshMissionInfo(); if (mode === 'title') syncPreview(); };
$('missions').addEventListener('change', onMenuChange);
$('seas').addEventListener('change', onMenuChange);
$('boats').addEventListener('change', onMenuChange);
$('opps').addEventListener('change', onMenuChange);
// 套用語言：所有標了 data-i18n 的文字、動態產生的清單、目前顯示中的提示
function applyLang() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
  document.title = T('app.title');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = T(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = T(el.dataset.i18nTitle); });
  buildLists(); refreshMissionInfo(); renderCoach();
  $('bPreviewToggle').textContent = T(previewPeek ? 'prev.menu' : 'prev.full');
  if ($('sheetKeys')) $('sheetKeys').textContent = T(isFoil() ? 'c.keysFoil' : 'c.keys');
  updatePreviewBar();
  $('bCam').textContent = T(camMode === 'chase' ? 'cam.chase' : 'cam.deck');
  $('bQuality').textContent = T('q.' + qualityMode, DPR_NATIVE);
  $('bPerf').textContent = T(perfOn ? 'b.perfOff' : 'b.perfOn');
  $('timeLabel').innerHTML = T(mission && mission.timer !== 'down' ? 'hud.elapsed' : 'hud.remain');
  if (mission) $('pauseMission').textContent = MT(missionKey, 'name');
  $('bLang').textContent = T('b.lang'); $('bLang2').textContent = T('b.lang');
  $('orientHint').textContent = (innerWidth < innerHeight && isTouch) ? T('orient') : '';
  showBanner('', '', false); $('toast').classList.remove('show'); toastTimer = 0; lastBanner = '';
  for (const k in hudCache) delete hudCache[k];
  updateGpUi();
  document.documentElement.setAttribute('data-i18n-ready', '1');
  if (mode !== 'title') { updateLiveControls(0); updateHud(0); }
}
// 直式手機：狀態晶片緊接在左欄數據下方、通知緊接在右欄地圖下方。兩欄的高度會隨語言、效能資訊而變，
// 所以用 ResizeObserver 量實際高度來擺，而不是寫死位置
function layoutHud() {
  const s = document.querySelector('.status'), n = $('notices');
  if (!matchMedia('(max-width: 520px)').matches) { s.style.top = ''; n.style.top = ''; return; }
  s.style.top = (document.querySelector('.stats').getBoundingClientRect().bottom + 6) + 'px';
  n.style.top = (document.querySelector('.nav').getBoundingClientRect().bottom + 8) + 'px';
}
if (window.ResizeObserver) {
  const ro = new ResizeObserver(layoutHud); ro.observe(document.querySelector('.stats')); ro.observe(document.querySelector('.nav'));
  const startCard = document.querySelector('#startOv .card');
  if (startCard) new ResizeObserver(() => { if (mode === 'title') applyPreviewOffset(); }).observe(startCard);
}
addEventListener('resize', layoutHud);
function toggleLang() { lang = lang === 'en' ? 'zh' : 'en'; try { localStorage.setItem('sail-lang', lang); } catch (e) { /* 無法儲存就算了 */ } applyLang(); }
$('bLang').addEventListener('click', toggleLang); $('bLang2').addEventListener('click', toggleLang);
function refreshMissionInfo() {
  const ms = document.querySelector('input[name="mission"]:checked');
  const sea = document.querySelector('input[name="sea"]:checked');
  const M = MISSIONS[ms ? ms.value : 'lesson'];
  $('missionDesc').textContent = MT(ms ? ms.value : 'lesson', 'desc');
  let extra = '';
  if (M.timer === 'down') extra = T('meta.limit', Math.round(SEA_STATES[sea ? sea.value : 'moderate'].time / 60));
  else if (M.timer === 'up' && ms.value !== 'lesson') {
    const prevM = missionKey, prevS = seaKey, prevB = boatKind; missionKey = ms.value; seaKey = sea ? sea.value : 'moderate';
    const bq = document.querySelector('input[name="boat"]:checked'); boatKind = bq ? bq.value : 'outrigger';
    const b = readBest(); missionKey = prevM; seaKey = prevS; boatKind = prevB;
    extra = b ? T('meta.best', fmtTime(b)) : T('meta.none');
  }
  const bq2 = document.querySelector('input[name="boat"]:checked'), bk = bq2 ? bq2.value : 'outrigger', mk = ms ? ms.value : 'lesson';
  if (COURSE[mk]) extra = T('meta.course', (COURSE[mk][bk] * (mk === 'race' ? 2 : 1) / WORLD.KM).toFixed(0)) + (extra ? '・' + extra : '');
  $('missionMeta').textContent = extra;
}

// ---------------- Gamepad (iOS + analog L1/R1/L2/R2 + button mapping) ----------------
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const GP_ACTIONS = ['steerLeft', 'steerRight', 'sheetIn', 'sheetOut', 'rideDown', 'rideUp', 'autoTrim', 'cam', 'mapRange', 'pause'];
const GP_DEFAULTS = {
  steerLeft:  { type: 'axis', idx: 0, dir: -1 },
  steerRight: { type: 'axis', idx: 0, dir: 1 },
  sheetIn:    { type: 'btn', idx: 6 },
  sheetOut:   { type: 'btn', idx: 7 },
  rideDown:   { type: 'btn', idx: 4 },
  rideUp:     { type: 'btn', idx: 5 },
  autoTrim:   { type: 'btn', idx: 0 },
  cam:        { type: 'btn', idx: 2 },
  mapRange:   { type: 'btn', idx: 3 },
  pause:      { type: 'btn', idx: 9 }
};
let gpMap = {};
function loadGpMap() {
  gpMap = {};
  for (const a of GP_ACTIONS) gpMap[a] = { ...GP_DEFAULTS[a] };
  try {
    const saved = JSON.parse(localStorage.getItem('sail-gp-map') || 'null');
    if (saved && typeof saved === 'object') {
      for (const a of GP_ACTIONS) {
        const b = saved[a];
        if (b && (b.type === 'btn' || b.type === 'axis' || b.type === 'triggerAxis') && Number.isInteger(b.idx) && b.idx >= 0) {
          gpMap[a] = { type: b.type, idx: b.idx, dir: b.dir === -1 ? -1 : 1 };
        }
      }
    }
  } catch (e) { /* storage unavailable */ }
}
function saveGpMap() { try { localStorage.setItem('sail-gp-map', JSON.stringify(gpMap)); } catch (e) { /* ignore */ } }
loadGpMap();

let gpIndex = null, gpName = '', gpNeedWake = false, gpDisconnected = false;
let gpSessionUsed = false, gpEverSeen = false, gpAbsorbWake = false;
try { gpSessionUsed = sessionStorage.getItem('sail-gp-active') === '1'; } catch (e) {}
try { gpEverSeen = localStorage.getItem('sail-gp-seen') === '1'; } catch (e) {}
const gpStaleTs = {}, gpPrev = {};
let gpRebindAction = null, gpRebindBase = null, gpPromptMode = '';

function getPads() {
  try { return navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { return []; }
}
function clearGpInput() {
  gpInput.steer = 0; gpInput.steerActive = false; gpInput.sheetDelta = 0; gpInput.ride = 0;
}
function deadAxis(v, dz) {
  const a = Math.abs(v);
  return a > dz ? Math.sign(v) * clamp((a - dz) / (1 - dz), 0, 1) : 0;
}
function btnVal(gp, i) {
  const bt = gp && gp.buttons && gp.buttons[i];
  if (!bt) return 0;
  return typeof bt.value === 'number' ? bt.value : (bt.pressed ? 1 : 0);
}
function readBind(gp, b) {
  if (!gp || !b) return 0;
  if (b.type === 'btn') {
    const bt = gp.buttons && gp.buttons[b.idx];
    if (!bt) return 0;
    const v = typeof bt.value === 'number' ? bt.value : (bt.pressed ? 1 : 0);
    if (v > 0.08) return clamp((v - 0.08) / 0.92, 0, 1);
    return bt.pressed ? 1 : 0;
  }
  if (b.type === 'axis') {
    const v = (gp.axes[b.idx] || 0) * (b.dir || 1);
    return v > 0.14 ? clamp((v - 0.14) / 0.86, 0, 1) : 0;
  }
  if (b.type === 'triggerAxis') {
    const raw = gp.axes[b.idx];
    if (typeof raw !== 'number') return 0;
    const v = (raw + 1) * 0.5;
    return v > 0.08 ? clamp((v - 0.08) / 0.92, 0, 1) : 0;
  }
  return 0;
}
function isBoundBtn(idx) {
  for (const a of GP_ACTIONS) { const b = gpMap[a]; if (b && b.type === 'btn' && b.idx === idx) return true; }
  return false;
}
function hasGpActivity(gp) {
  if (!gp) return false;
  for (let i = 0; i < gp.buttons.length; i++) {
    const bt = gp.buttons[i];
    if (bt && (bt.pressed || (typeof bt.value === 'number' && bt.value > 0.25))) return true;
  }
  for (let i = 0; i < gp.axes.length; i++) if (Math.abs(gp.axes[i] || 0) > 0.25) return true;
  return false;
}
function hasBtnDown(gp) {
  if (!gp) return false;
  for (let i = 0; i < gp.buttons.length; i++) {
    const bt = gp.buttons[i];
    if (bt && (bt.pressed || (typeof bt.value === 'number' && bt.value > 0.35))) return true;
  }
  return false;
}
function btnLabel(i) {
  const dp = lang === 'en' ? ['D-pad ▲', 'D-pad ▼', 'D-pad ◀', 'D-pad ▶'] : ['十字鍵 ▲', '十字鍵 ▼', '十字鍵 ◀', '十字鍵 ▶'];
  const names = ['A / ✕', 'B / ○', 'X / □', 'Y / △', 'L1 / LB', 'R1 / RB', 'L2 / LT', 'R2 / RT', 'Share', 'Options / ☰', 'L3', 'R3', dp[0], dp[1], dp[2], dp[3], 'Home'];
  return names[i] || (lang === 'en' ? `Button ${i}` : `按鍵 ${i}`);
}
function axisShort(i) {
  const zh = ['左搖桿 X', '左搖桿 Y', '右搖桿 X', '右搖桿 Y'];
  const en = ['Left X', 'Left Y', 'Right X', 'Right Y'];
  return (lang === 'en' ? en[i] : zh[i]) || (lang === 'en' ? `Axis ${i}` : `類比軸 ${i}`);
}
function fmtBind(b) {
  if (!b) return '—';
  if (b.type === 'btn') return btnLabel(b.idx);
  if (b.type === 'triggerAxis') return lang === 'en' ? `Axis ${b.idx} (trigger)` : `類比軸 ${b.idx}（扳機）`;
  const zh = ['左搖桿 ←', '左搖桿 →', '左搖桿 ↑', '左搖桿 ↓', '右搖桿 ←', '右搖桿 →', '右搖桿 ↑', '右搖桿 ↓'];
  const en = ['Left stick ←', 'Left stick →', 'Left stick ↑', 'Left stick ↓', 'Right stick ←', 'Right stick →', 'Right stick ↑', 'Right stick ↓'];
  const k = b.idx * 2 + (b.dir > 0 ? 1 : 0);
  return (lang === 'en' ? en[k] : zh[k]) || (lang === 'en' ? `Axis ${b.idx} ${b.dir > 0 ? '+' : '-'}` : `類比軸 ${b.idx} ${b.dir > 0 ? '+' : '-'}`);
}
function shortGpName(id) {
  if (!id) return T('gp.connectedShort');
  return id.replace(/\s*\([^)]*\)/g, '').trim() || id;
}

function showGpPrompt(kind, customLine) {
  gpPromptMode = kind;
  $('gpPromptTitle').textContent = T(kind === 'disc' ? 'gp.promptDiscTitle' : 'gp.promptTitle');
  $('gpPromptBody').textContent = customLine || T('gp.promptSteps');
  $('gpWakeBtn').textContent = T('gp.wakeBtn');
  $('gpDismissBtn').textContent = T('gp.dismissBtn');
  $('gpPrompt').hidden = false;
}
function hideGpPrompt() {
  gpPromptMode = '';
  if ($('gpPrompt')) $('gpPrompt').hidden = true;
}

function updateGpUi() {
  const on = gpIndex !== null;
  const txt = on ? T('gp.connected', shortGpName(gpName)) : T(isIOS ? 'gp.waitIos' : 'gp.wait');
  for (const [bar, lbl] of [['gpStartBar', 'gpStartTxt'], ['gpPauseBar', 'gpPauseTxt']]) {
    const b = $(bar), l = $(lbl);
    if (b) b.classList.toggle('on', on);
    if (l) l.textContent = txt;
  }
  const sub = $('gpOvSub');
  if (sub) sub.textContent = txt;
  if (!$('gpOv').hidden) renderGpBinds();
  if (!$('gpPrompt').hidden && gpPromptMode) showGpPrompt(gpPromptMode);
}
function renderGpBinds() {
  const wrap = $('gpBinds');
  if (!wrap) return;
  wrap.innerHTML = GP_ACTIONS.map((a) => {
    const listening = gpRebindAction === a;
    return `<div class="gp-row"><span>${T('gp.a.' + a)}</span><button type="button" class="gp-bind-btn${listening ? ' listening' : ''}" data-act="${a}">${listening ? T('gp.listen') : fmtBind(gpMap[a])}</button></div>`;
  }).join('');
}
function renderGpLive(gp) {
  const el = $('gpLive');
  if (!el) return;
  if (!gp) { el.textContent = T('gp.liveNone'); return; }
  const items = [];
  for (let i = 0; i < gp.buttons.length; i++) {
    const bt = gp.buttons[i];
    const v = bt ? (typeof bt.value === 'number' ? bt.value : (bt.pressed ? 1 : 0)) : 0;
    if (v > 0.03 || (bt && bt.pressed)) items.push(`${btnLabel(i)} ${Math.round(v * 100)}%`);
  }
  for (let i = 0; i < gp.axes.length; i++) {
    const v = gp.axes[i];
    if (Math.abs(v) > 0.12) items.push(`${axisShort(i)} ${v >= 0 ? '+' : ''}${v.toFixed(2)}`);
  }
  el.textContent = items.length ? items.join(' · ') : T('gp.liveIdle');
}

function syncGpPrev(gp) {
  for (const a of GP_ACTIONS) gpPrev[a] = readBind(gp, gpMap[a]) > 0.5;
  gpPrev._a = btnVal(gp, 0) > 0.5;
  gpPrev._b = btnVal(gp, 1) > 0.5;
  gpPrev.r3 = btnVal(gp, 11) > 0.5;
  gpPrev._gpBack = btnVal(gp, 1) > 0.5;
}
function markPadConnected(gp, fromWake) {
  gpIndex = gp.index;
  gpName = gp.id || '';
  gpSessionUsed = true; gpEverSeen = true;
  delete gpStaleTs[gp.index];
  try { sessionStorage.setItem('sail-gp-active', '1'); localStorage.setItem('sail-gp-seen', '1'); } catch (e) {}
  if (fromWake) {
    gpNeedWake = false;
    gpDisconnected = false;
    gpAbsorbWake = hasBtnDown(gp);
    syncGpPrev(gp);
    hideGpPrompt();
    if (mode === 'play' || mode === 'paused') toast(T('gp.reconnected'), shortGpName(gpName));
  } else {
    gpNeedWake = false;
    gpDisconnected = false;
    if (hasBtnDown(gp)) { gpAbsorbWake = true; syncGpPrev(gp); }
    hideGpPrompt();
  }
  updateGpUi();
}
function scanGamepads(forceNote) {
  const pads = getPads();
  for (const gp of pads) {
    if (!gp) continue;
    if (gp.connected === false) continue;
    if (gpNeedWake) {
      const prevTs = gpStaleTs[gp.index];
      const fresh = prevTs === undefined ? (!isIOS || hasGpActivity(gp) || gp.timestamp > 0) : ((gp.timestamp && gp.timestamp !== prevTs) || hasGpActivity(gp));
      if (!fresh) continue;
      markPadConnected(gp, true);
      return gp;
    }
    if (gpIndex === null) {
      markPadConnected(gp, false);
      return gp;
    }
    if (gp.index === gpIndex) return gp;
  }
  if (gpIndex !== null && (!pads[gpIndex] || pads[gpIndex].connected === false)) {
    gpIndex = null;
    clearGpInput();
    updateGpUi();
  }
  if (forceNote && gpIndex === null && !$('gpPrompt').hidden) {
    showGpPrompt(gpPromptMode || 'wake', T('gp.wakeRefocused') + '\n' + T('gp.promptSteps'));
  }
  return gpIndex !== null ? pads[gpIndex] : null;
}
function edge(key, down) {
  const prev = !!gpPrev[key];
  gpPrev[key] = down;
  return down && !prev;
}
function startRebind(action) {
  if (gpRebindAction === action) { gpRebindAction = null; renderGpBinds(); return; }
  gpRebindAction = action;
  const gp = scanGamepads();
  gpRebindBase = gp ? {
    buttons: gp.buttons.map((b) => (b ? (typeof b.value === 'number' ? b.value : (b.pressed ? 1 : 0)) : 0)),
    axes: gp.axes.slice()
  } : null;
  renderGpBinds();
}
function captureRebind(gp) {
  if (!gp || !gpRebindAction) return;
  if (!gpRebindBase) {
    gpRebindBase = {
      buttons: gp.buttons.map((b) => (b ? (typeof b.value === 'number' ? b.value : (b.pressed ? 1 : 0)) : 0)),
      axes: gp.axes.slice()
    };
    return;
  }
  let bound = null;
  for (let i = 0; i < gp.buttons.length; i++) {
    const v = btnVal(gp, i), bv = gpRebindBase.buttons[i] || 0;
    if (v - bv > 0.35 || (gp.buttons[i] && gp.buttons[i].pressed && bv < 0.2)) {
      bound = { type: 'btn', idx: i };
      break;
    }
  }
  if (!bound) {
    for (let i = 0; i < gp.axes.length; i++) {
      const v = gp.axes[i] || 0, bv = gpRebindBase.axes[i] || 0;
      if (Math.abs(v - bv) > 0.55) {
        bound = (bv < -0.5 && v > -0.2) ? { type: 'triggerAxis', idx: i } : { type: 'axis', idx: i, dir: v - bv > 0 ? 1 : -1 };
        break;
      }
    }
  }
  if (bound) {
    gpMap[gpRebindAction] = bound;
    saveGpMap();
    gpRebindAction = null;
    gpRebindBase = null;
    gpAbsorbWake = hasBtnDown(gp);
    syncGpPrev(gp);
    renderGpBinds();
  }
}
function swapShoulders() {
  const isSwap = (b) => b && b.type === 'btn' && (b.idx >= 4 && b.idx <= 7);
  if (isSwap(gpMap.sheetIn) && isSwap(gpMap.sheetOut) && isSwap(gpMap.rideDown) && isSwap(gpMap.rideUp)) {
    const swapIdx = (idx) => idx === 4 ? 6 : idx === 6 ? 4 : idx === 5 ? 7 : 5;
    for (const a of ['sheetIn', 'sheetOut', 'rideDown', 'rideUp']) gpMap[a] = { type: 'btn', idx: swapIdx(gpMap[a].idx) };
  } else {
    gpMap.sheetIn = { type: 'btn', idx: 4 }; gpMap.sheetOut = { type: 'btn', idx: 5 };
    gpMap.rideDown = { type: 'btn', idx: 6 }; gpMap.rideUp = { type: 'btn', idx: 7 };
  }
  saveGpMap();
  renderGpBinds();
}
function openGpOv() {
  gpRebindAction = null; gpRebindBase = null;
  $('gpOv').hidden = false;
  updateGpUi();
  renderGpLive(scanGamepads());
}
function closeGpOv() {
  gpRebindAction = null; gpRebindBase = null;
  $('gpOv').hidden = true;
}

function pollGamepad(dt) {
  const gp = scanGamepads();
  if (!$('gpOv').hidden) {
    renderGpLive(gp);
    if (gp && gpRebindAction) captureRebind(gp);
    else if (gp) {
      const eBack = edge('_gpBack', btnVal(gp, 1) > 0.5);
      if (eBack && !gpAbsorbWake) closeGpOv();
    }
    if (gp && gpAbsorbWake && !hasBtnDown(gp)) gpAbsorbWake = false;
    clearGpInput();
    return;
  }
  if (!gp) { clearGpInput(); return; }

  const stL = readBind(gp, gpMap.steerLeft), stR = readBind(gp, gpMap.steerRight);
  let steerRaw = stR - stL;
  if (Math.abs(steerRaw) < 0.01 && !isBoundBtn(14) && !isBoundBtn(15)) {
    steerRaw = (btnVal(gp, 15) > 0.2 ? 1 : 0) - (btnVal(gp, 14) > 0.2 ? 1 : 0);
  }
  gpInput.steerActive = Math.abs(steerRaw) > 0.01;
  gpInput.steer = gpInput.steerActive ? Math.sign(steerRaw) * (0.45 * Math.abs(steerRaw) + 0.55 * steerRaw * steerRaw) : 0;

  const shIn = readBind(gp, gpMap.sheetIn), shOut = readBind(gp, gpMap.sheetOut);
  let shDelta = shOut - shIn;
  if (!isFoil() && Math.abs(shDelta) < 0.01 && !isBoundBtn(12) && !isBoundBtn(13)) {
    shDelta = (btnVal(gp, 13) > 0.2 ? 1 : 0) - (btnVal(gp, 12) > 0.2 ? 1 : 0);
  }
  gpInput.sheetDelta = clamp(shDelta, -1, 1);
  let rideRaw = readBind(gp, gpMap.rideUp) - readBind(gp, gpMap.rideDown);
  if (isFoil() && Math.abs(rideRaw) < 0.01 && !isBoundBtn(12) && !isBoundBtn(13)) {
    rideRaw = (btnVal(gp, 12) > 0.2 ? 1 : 0) - (btnVal(gp, 13) > 0.2 ? 1 : 0);
  }
  gpInput.ride = clamp(rideRaw, -1, 1);

  if (mode === 'play' || mode === 'title') {
    const rx = deadAxis(gp.axes[2] || 0, 0.16), ry = deadAxis(gp.axes[3] || 0, 0.16);
    if (rx || ry) {
      if (mode === 'title') {
        titleSpin -= rx * 2.2 * dt;
        orbitPitch = clamp(orbitPitch + ry * 1.4 * dt, -0.18, 0.78);
      } else {
        orbitYaw -= rx * 2.2 * dt;
        orbitPitch = clamp(orbitPitch + ry * 1.4 * dt, -0.35, 0.9);
      }
      lastDrag = performance.now() / 1000;
    }
  }

  const eAuto = edge('autoTrim', readBind(gp, gpMap.autoTrim) > 0.5);
  const eCam = edge('cam', readBind(gp, gpMap.cam) > 0.5);
  const eMap = edge('mapRange', readBind(gp, gpMap.mapRange) > 0.5);
  const ePause = edge('pause', readBind(gp, gpMap.pause) > 0.5);
  const eR3 = edge('r3', btnVal(gp, 11) > 0.5);
  const eA = edge('_a', btnVal(gp, 0) > 0.5);
  const eB = edge('_b', btnVal(gp, 1) > 0.5);
  if (!gpAbsorbWake) {
    if (mode === 'play') {
      if (eAuto) toggleAuto();
      if (eCam) toggleCam();
      if (eMap) mapRange = mapRange < 1000 ? 1600 : mapRange < 3000 ? 5200 : 520;
      if (ePause) togglePause();
      if (eR3) { orbitYaw = 0; orbitPitch = 0; }
    } else if (mode === 'title') {
      if (eA || ePause) startGame();
    } else if (mode === 'paused') {
      if (eA || eB || ePause) togglePause();
    } else if (mode === 'end') {
      if (eA || ePause) startGame();
      else if (eB) openMenu();
    }
  }
  if (gpAbsorbWake && !hasBtnDown(gp)) gpAbsorbWake = false;
}

function onGpBackground() {
  const pads = getPads();
  let sawAny = false;
  for (const gp of pads) if (gp) { gpStaleTs[gp.index] = gp.timestamp; sawAny = true; }
  if (gpIndex !== null || gpSessionUsed || sawAny) {
    gpNeedWake = true;
    gpIndex = null;
    clearGpInput();
    for (const k in gpPrev) gpPrev[k] = false;
    updateGpUi();
  }
}
function onGpForeground() {
  if (document.hidden) return;
  scanGamepads();
  if (gpNeedWake && (isIOS || gpIndex === null)) showGpPrompt('wake');
}
window.addEventListener('gamepadconnected', (e) => {
  if (e.gamepad) markPadConnected(e.gamepad, gpNeedWake || gpDisconnected);
});
window.addEventListener('gamepaddisconnected', (e) => {
  if (e.gamepad && gpIndex === e.gamepad.index) {
    gpIndex = null; gpDisconnected = true; clearGpInput();
    for (const k in gpPrev) gpPrev[k] = false;
    updateGpUi();
    if (mode === 'play' || mode === 'paused') showGpPrompt('disc');
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) onGpBackground(); else onGpForeground(); });
window.addEventListener('pagehide', onGpBackground);
window.addEventListener('pageshow', onGpForeground);
window.addEventListener('focus', onGpForeground);
window.addEventListener('blur', clearGpInput);
for (const ev of ['pointerdown', 'touchstart', 'keydown']) {
  window.addEventListener(ev, () => { if (gpIndex === null || gpNeedWake) scanGamepads(); }, { passive: true });
}
$('bGpOpen1').addEventListener('click', openGpOv);
$('bGpOpen2').addEventListener('click', openGpOv);
$('bGpClose').addEventListener('click', closeGpOv);
$('bGpSwap').addEventListener('click', swapShoulders);
$('bGpReset').addEventListener('click', () => { gpMap = {}; for (const a of GP_ACTIONS) gpMap[a] = { ...GP_DEFAULTS[a] }; saveGpMap(); gpRebindAction = null; renderGpBinds(); });
$('bGpDetect').addEventListener('click', () => { window.focus(); scanGamepads(true); renderGpLive(scanGamepads()); });
$('gpBinds').addEventListener('click', (e) => { const btn = e.target.closest('button[data-act]'); if (btn) startRebind(btn.dataset.act); });
$('gpWakeBtn').addEventListener('click', () => { window.focus(); scanGamepads(true); });
$('gpDismissBtn').addEventListener('click', hideGpPrompt);
scanGamepads();
applyLang();
syncPreview({ resetBoatState: true, resetPos: true, force: true });

function frame() {
  requestAnimationFrame(frame);
  const rawDt = clock.getDelta();
  let dt = Math.min(rawDt, 0.1);
  pollGamepad(dt || 0.016);
  const running = mode !== 'paused';
  if (running) {
    acc += dt;
    const h = 1 / 120; let n = 0;
    while (acc >= h && n < 12) { physics(h); simT += h; acc -= h; n++; }
    if (n === 12) acc = 0;
    if (mode === 'play') elapsed += Math.min(rawDt, 0.5);
    checkProgress(dt);
  } else dt = 0;
  maxSpeed = Math.max(maxSpeed, st.u);

  if (mode === 'title' && running) updatePreviewRivals(dt);
  rivalVisuals(dt);
  // boat transform
  boat.position.set(st.x, st.y + 0.02, st.z);
  boat.rotation.set(st.pitch, -st.psi, st.roll + st.heel);
  boat.updateMatrixWorld();
  if (U.uBoatInv.value.copy(boat.matrixWorld).invert) U.uBoatInv.value.invert();
  else U.uBoatInv.value.getInverse(boat.matrixWorld);
  U.uBoatUpY.value = boat.matrixWorld.elements[5];
  U.uHullMask.value = st.capsized ? 0 : smooth((1.0 - Math.abs(st.heel)) / 0.35);
  U.uShadowFade.value = isFoil() ? clamp(1 - Math.max(0, st.ride || 0) * 0.25, 0.45, 1) : 1;
  if (boatKind === 'outrigger') {
    sailGroup.rotation.y = st.delta;
    pennant.rotation.y = st.deltaFree;
    oar.rotation.y = st.rudder * 0.5;
    sailor.rotation.y = -st.rudder * 0.12;
    if (running) updateSail(dt);
  } else if (running) updateFoilerVisual(dt);

  // markers bob
  for (let i = 0; i < markers.length; i++) {
    const m = markers[i];
    const hgt = waveHeight(env.waves, m.wp.x, m.wp.z, simT);
    m.fg.position.y = hgt; m.flag.rotation.y = st.wind.dir * -D2R + Math.PI;
    m.ring.position.y = Math.max(hgt, 0) + 0.6;
    if (m.lampMat) m.lampMat.emissiveIntensity = 0.55 + 1.45 * Math.max(0, Math.sin(simT * 3.2 + i * 1.7));
  }

  // spray particles + wake trail
  if (running) {
    const spd = Math.max(0, st.u);
    const fx = Math.sin(st.psi), fz = -Math.cos(st.psi), rx = Math.cos(st.psi), rz = Math.sin(st.psi);
    const hs = env.hs;
    // 船首破浪：船首插進浪裡、或高速時，濺起水花
    boat.updateMatrixWorld();
    if (st.capsized) {
      if (!capSplashed && Math.abs(st.heel) > 1.38) {
        capSplashed = true;
        const side = st.capSide || Math.sign(st.heel) || 1;
        const nSplash = isFoil() ? (lowPower ? 70 : 140) : (lowPower ? 30 : 60);
        const reach = isFoil() ? 10 : 4;
        for (let k = 0; k < nSplash; k++) {
          const span = (Math.random() * 0.8 + 0.15) * reach;
          const sx = st.x - rx * side * span + fx * (Math.random() - 0.5) * 3;
          const sz = st.z - rz * side * span + fz * (Math.random() - 0.5) * 3;
          const wy = waveHeight(env.waves, sx, sz, simT);
          emit(sx, wy + 0.12, sz, -rx * side * (0.8 + Math.random() * 2.5) + (Math.random() - 0.5) * 2,
            1.4 + Math.random() * (isFoil() ? 4.0 : 2.2), -rz * side * (0.8 + Math.random() * 2.5) + (Math.random() - 0.5) * 2,
            0.9 + Math.random() * 0.7, 0.45 + Math.random() * 0.7);
        }
      }
      if (isFoil()) U.uFloatImm.value.set(clamp(st.imm[0] / 0.22, 0, 1.5), clamp(st.imm[1] / 0.22, 0, 1.5), 0);
      else U.uFloatImm.value.set(0.5, 0.5, 0.2);
    } else if (isFoil()) foilerSpray(dt, spd, fx, fz, rx, rz);
    else {
    tmpV.set(0, 0.15, -3.45); boat.localToWorld(tmpV);
    const bowWater = waveHeight(env.waves, tmpV.x, tmpV.z, simT);
    const sub = bowWater - tmpV.y;
    // 兩側浮木與船首的入水深度 → 著色器裡的水線白沫跟著變化
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      tmpV2.set(sIdx ? FX : -FX, -0.05, 0.05); boat.localToWorld(tmpV2);
      const imm = clamp((waveHeight(env.waves, tmpV2.x, tmpV2.z, simT) - tmpV2.y + 0.12) / 0.28, 0, 1.5);
      if (sIdx) U.uFloatImm.value.y = imm; else U.uFloatImm.value.x = imm;
    }
    U.uFloatImm.value.z = clamp((sub + 0.3) / 0.4, 0, 1.5);
    const slam = clamp((sub + 0.25) * 2.5, 0, 2) * clamp((spd - 1.2) / 3, 0, 1.5) * (st.pitchV < 0 ? 1.6 : 0.5);
    let n = Math.floor(slam * (lowPower ? 18 : 30) * dt * 10 + Math.random());
    while (n-- > 0) {
      const side = Math.random() < 0.5 ? -1 : 1, out = 0.6 + Math.random() * 1.6;
      emit(tmpV.x + rx * side * 0.25, bowWater + 0.1, tmpV.z + rz * side * 0.25,
        st.vx * 0.55 + rx * side * out + st.wind.x * 0.08, 1.0 + Math.random() * 2.2 * (0.5 + slam * 0.5), st.vz * 0.55 + rz * side * out + st.wind.z * 0.08,
        0.7 + Math.random() * 0.7, 0.25 + Math.random() * 0.45);
    }
    // 邊架浮木激起的小水花
    if (spd > 2.5 && Math.random() < (spd - 2.5) * 0.25) {
      const side = Math.random() < 0.5 ? -1 : 1;
      tmpV2.set(side * FX, 0, -2.3); boat.localToWorld(tmpV2);
      emit(tmpV2.x, waveHeight(env.waves, tmpV2.x, tmpV2.z, simT) + 0.05, tmpV2.z, st.vx * 0.5 + rx * side, 0.6 + Math.random(), st.vz * 0.5 + rz * side, 0.6, 0.2 + Math.random() * 0.25);
    }
    }
    // 拍岸浪花：在鏡頭附近的淺灘取樣，浪峰打到岸邊時往上噴起水花（每幀只查幾個點，計算量很小）
    for (let k = 0; k < (lowPower ? 4 : 8); k++) {
      const a = Math.random() * TAU, r = 15 + Math.random() * 170;
      const sx = camera.position.x + Math.cos(a) * r, sz = camera.position.z + Math.sin(a) * r;
      const th = terrainHeight(sx, sz);
      if (th < -2.5 || th > 0.6) continue;                       // 只在水線附近
      const wy = waveHeight(env.waves, sx, sz, simT);
      if (wy < 0.15 * hs + 0.05 || Math.random() > 0.5 + hs * 0.2) continue;   // 浪峰經過時才濺起
      const cnt = 2 + Math.floor(Math.random() * (2 + hs * 2));
      for (let c = 0; c < cnt; c++) emit(sx + (Math.random() - 0.5) * 3, Math.max(wy, th) + 0.1, sz + (Math.random() - 0.5) * 3,
        st.wind.x * 0.15 + (Math.random() - 0.5) * 1.5, 1.2 + Math.random() * (1.5 + hs * 1.2), st.wind.z * 0.15 + (Math.random() - 0.5) * 1.5, 0.9 + Math.random() * 0.8, 0.4 + Math.random() * 0.6);
    }
    // 碎浪浪花：在鏡頭附近取樣，雅可比低於門檻處被風吹起浪沫
    const tries = lowPower ? 5 : 10;
    for (let k = 0; k < tries; k++) {
      const a = Math.random() * TAU, r = 6 + Math.random() * 60;
      const sx = camera.position.x + Math.cos(a) * r, sz = camera.position.z + Math.sin(a) * r;
      const J = waveJacobian(env.waves, sx, sz, simT);
      if (J < U.uFoamJ.value - 0.02 && Math.random() < 0.6) {
        const wy = waveHeight(env.waves, sx, sz, simT);
        const cnt = 2 + Math.floor(Math.random() * 3 * hs);
        for (let c = 0; c < cnt; c++) emit(sx + (Math.random() - 0.5) * 1.5, wy + 0.05, sz + (Math.random() - 0.5) * 1.5,
          st.wind.x * (0.3 + 0.03 * st.wind.spd), 0.5 + Math.random() * 1.2 * Math.min(hs, 2.5), st.wind.z * (0.3 + 0.03 * st.wind.spd), 0.8 + Math.random() * 0.8, 0.3 + Math.random() * 0.5);
      }
    }
    for (let i = 0; i < NP; i++) {
      const p = parts[i];
      if (p.life <= 0) { pPos[i * 3 + 1] = -999; pAlpha[i] = 0; continue; }
      p.life -= dt;
      p.vy -= 9.8 * dt;
      p.vx += (st.wind.x - p.vx) * 0.5 * dt; p.vz += (st.wind.z - p.vz) * 0.5 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.vy < 0 && (i & 1) === 0 && p.y < waveHeight(env.waves, p.x, p.z, simT)) p.life = 0;
      const t = clamp(p.life / p.max, 0, 1);
      pPos[i * 3] = p.x; pPos[i * 3 + 1] = p.y; pPos[i * 3 + 2] = p.z;
      pAlpha[i] = Math.min(1, t * 2.2) * 0.75;
      pSize[i] = p.size * (1.6 - t * 0.6);
    }
    pGeo.attributes.position.needsUpdate = true; pGeo.attributes.aAlpha.needsUpdate = true; pGeo.attributes.aSize.needsUpdate = true;

    // 航跡歷史點
    for (const t of trail) t.age += dt;
    let sx = st.x - fx * K().stern, sz = st.z - fz * K().stern;
    if (isFoil()) { const ox = st.board * (FOILER.hullX - (st.foiling > 0.5 ? 0 : 0)); sx = st.x - fx * (st.foiling > 0.5 ? 0.5 : 7) + rx * ox; sz = st.z - fz * (st.foiling > 0.5 ? 0.5 : 7) + rz * ox; }
    trail[0].x = sx; trail[0].z = sz; trail[0].age = 0; trail[0].spd = spd;
    trailTimer += dt;
    if (Math.hypot(sx - trail[1].x, sz - trail[1].z) > 2.4 || trailTimer > 1.5) {
      const last = trail.pop(); last.x = sx; last.z = sz; last.age = 0; last.spd = spd;
      trail.splice(1, 0, last); trailTimer = 0;
    }
    trail.forEach((t, i) => U.uTrail.value[i].set(t.x, t.z, t.age, t.spd));
  }
  // 陰影：太陽方向投影到水面
  U.uBoat.value.set(st.x, st.z, st.psi, Math.max(0, st.u));
  const shH = isFoil() ? 1.0 + Math.max(0, st.ride || 0) : 0.9;
  U.uShadowOff.value.set(-sunDir.x / sunDir.y * shH, -sunDir.z / sunDir.y * shH);
  {
    if (boatKind === 'outrigger') { tmpV.set(0, BOOM_Y, BOOM_L * 0.45); sailGroup.localToWorld(tmpV); tmpV2.set(0, MAST_H * 0.72, 0.6); sailGroup.localToWorld(tmpV2); }
    else { wingGroup.updateMatrixWorld(); tmpV.set(0, 1, 0.9); wingGroup.localToWorld(tmpV); tmpV2.set(0, WING_H * 0.8, 0.4); wingGroup.localToWorld(tmpV2); }
    const k1 = tmpV.y / sunDir.y, k2 = tmpV2.y / sunDir.y;
    U.uSailSh.value.set(tmpV.x - sunDir.x * k1, tmpV.z - sunDir.z * k1, tmpV2.x - sunDir.x * k2, tmpV2.z - sunDir.z * k2);
  }
  U.uCloudOff.value.set(-U.uGust.value.x * simT * 0.016, -U.uGust.value.y * simT * 0.016);
  // 船上方有雲遮住太陽時，船上的直射光也跟著變暗（和海面雲影一致）
  sunCover += (cloudShadeCPU(st.x, st.z) - sunCover) * Math.min(1, dt * 2);
  sunLight.intensity = PALETTES[seaKey].light * (0.72 - 0.26 * sunCover);
  sailMat.emissiveIntensity = 0.14 * PALETTES[seaKey].light * (1 - 0.3 * sunCover);
  const camCover = cloudShadeCPU(camera.position.x, camera.position.z);
  glare.position.copy(camera.position).addScaledVector(sunDir, 8000);
  glare.material.opacity = (GLARE[seaKey] || 0) * (1 - 0.85 * camCover) * (1 - flash);
  sunLight.position.set(st.x + sunDir.x * 60, st.y + sunDir.y * 60, st.z + sunDir.z * 60);
  sunLight.target.position.set(st.x, st.y, st.z);

  // camera
  const now = performance.now() / 1000;
  if (mode === 'title') {
    if (pointers.size === 0 && now - lastDrag > 3.0) titleSpin += dt * 0.05;
    if (!userZoomedTitle && dt > 0) camDist += (previewDistTarget - camDist) * Math.min(1, dt * 4.5);
  } else if (now - lastDrag > 2.5 && pointers.size === 0) {
    orbitYaw *= Math.pow(0.4, dt); orbitPitch *= Math.pow(0.4, dt);
  }
  if (camMode === 'chase' || mode === 'title' || st.capsized) {
    camYaw += wrapPi(-st.psi - camYaw) * Math.min(1, dt * 1.6);
    if (dt > 0) camY += (st.y - camY) * Math.min(1, dt * 5.0);
    const yaw = camYaw + orbitYaw + (mode === 'title' ? 2.4 + titleSpin : 0);
    const pitch = 0.22 + orbitPitch + (mode === 'title' ? 0.02 : 0);
    const d = camDist;
    const lookY = (st.capsized && isFoil()) ? Math.min(camY + K().camH, waveHeight(env.waves, st.x, st.z, simT) + 3.4) : camY + K().camH;
    tmpV.set(st.x, lookY, st.z);
    const aftX = Math.sin(yaw), aftZ = Math.cos(yaw);
    camera.position.set(tmpV.x + aftX * Math.cos(pitch) * d, tmpV.y + Math.sin(pitch) * d, tmpV.z + aftZ * Math.cos(pitch) * d);
    const wh = waveHeight(env.waves, camera.position.x, camera.position.z, simT);
    camera.position.y = Math.max(camera.position.y, wh + 1.2);
    camera.up.set(0, 1, 0);
    camera.lookAt(tmpV);
    sailor.visible = true; crew.forEach((c) => { c.visible = true; });
  } else {
    boat.updateMatrixWorld();
    const dk = K().deck, dx0 = isFoil() ? -st.board * (FOILER.hullX - 0.9) : dk[0];
    tmpV.set(dx0, dk[1], dk[2]); boat.localToWorld(tmpV);
    const ly = orbitYaw, lp = -orbitPitch * 0.8 - 0.04;
    tmpV2.set(dx0 - Math.sin(ly) * 20, dk[1] + Math.sin(lp) * 20, dk[2] - Math.cos(ly) * 20); boat.localToWorld(tmpV2);
    camera.position.copy(tmpV);
    // keep horizon steadier than the hull: blend the up vector
    camera.up.set(0, 1, 0).applyQuaternion(boat.quaternion).lerp(WORLD_UP, 0.7).normalize();
    camera.lookAt(tmpV2);
    sailor.visible = false; crew.forEach((c, i) => { c.visible = Math.sign(c.position.x) === st.board; });
  }
  U.uCamPos.value.copy(camera.position);
  U.uTime.value = simT;
  U.uWindAng.value = (st.wind.dir + 180) * D2R;
  ocean.position.set(camera.position.x, 0, camera.position.z);
  sky.position.copy(camera.position);

  // wind streaks
  if (running) {
    const W = st.wind;
    const len = 0.4 + W.spd * 0.16;
    const ux = W.x / W.spd, uz = W.z / W.spd;
    for (let i = 0; i < NW; i++) {
      const s = streaks[i];
      s.x += W.x * dt * 1.3; s.z += W.z * dt * 1.3;
      let lx = s.x - camera.position.x, lz = s.z - camera.position.z;
      if (lx > 45) s.x -= 90; if (lx < -45) s.x += 90; if (lz > 45) s.z -= 90; if (lz < -45) s.z += 90;
      const y = s.y + Math.sin(simT * 0.8 + s.ph) * 0.4;
      const o = i * 6;
      wPos[o] = s.x; wPos[o + 1] = y; wPos[o + 2] = s.z;
      wPos[o + 3] = s.x + ux * len; wPos[o + 4] = y; wPos[o + 5] = s.z + uz * len;
    }
    wGeo.attributes.position.needsUpdate = true;
    wMat.opacity = clamp((W.spd - 3) / 30, 0.04, 0.16);
  }

  // rain & lightning (GPU shader handles all drop positions)
  if (rain.visible && running) {
    rainUni.uRainVel.value.set(st.wind.x * 0.75, -1, st.wind.z * 0.75);
    nextStrike -= dt;
    if (nextStrike <= 0) { strike(); nextStrike = 7 + Math.random() * 16; }
  }
  if (strikeT >= 0) {
    strikeT += dt;
    // 典型閃電會閃兩三下
    flash = strikeT < 0.08 ? 1 : strikeT < 0.16 ? 0.25 : strikeT < 0.24 ? 0.85 : strikeT < 0.5 ? 0.85 * (1 - (strikeT - 0.24) / 0.26) : 0;
    bolt.visible = strikeT < 0.3 && flash > 0.3;
    if (strikeT > 0.6) { strikeT = -1; flash = 0; bolt.visible = false; }
  }
  if (rain.visible || flash > 0) {
    const k = 1 + flash * 2.6;
    U.uZenith.value.copy(basePal.zen).multiplyScalar(k); U.uHorizon.value.copy(basePal.hor).multiplyScalar(1 + flash * 1.6);
    hemi.intensity = basePal.hemi * (1 + flash * 0.85);
    pUni.uCol.value.copy(basePal.spray).multiplyScalar(1 + flash * 1.2);
  }

  // audio
  if (audio) {
    const t = audio.ctx.currentTime;
    const on = mode === 'play' ? 1 : 0.3;
    audio.wind.g.gain.setTargetAtTime(on * clamp(st.aws / 14, 0, 1.4) * 0.18, t, 0.3);
    audio.wind.fl.frequency.setTargetAtTime(300 + st.aws * 55, t, 0.3);
    audio.water.g.gain.setTargetAtTime(on * (0.05 + clamp(st.u / 6, 0, 1) * 0.2 + env.hs * 0.03), t, 0.3);
    audio.rain.g.gain.setTargetAtTime(on * U.uRain.value * 0.5, t, 0.5);
    // 水翼高速時會發出「唱歌」般的高頻嗡嗡聲
    const hum = isFoil() && st.foiling > 0.5 ? clamp((st.u - 8) / 12, 0, 1) : 0;
    audio.hum.og.gain.setTargetAtTime(on * hum * 0.03, t, 0.2);
    audio.hum.osc.frequency.setTargetAtTime(120 + st.u * 14, t, 0.2); audio.hum.of.frequency.setTargetAtTime(400 + st.u * 40, t, 0.2);
  }

  if (running) updateFoamMap(dt);
  renderer.render(scene, camera);
  adaptResolution(rawDt);

  // HUD
  const fdt = dt || 0.016;
  hudT -= fdt;
  if (toastTimer > 0) { toastTimer -= fdt; if (toastTimer <= 0) $('toast').classList.remove('show'); }
  if (mode !== 'title') {
    updateLiveControls(dt);
    if (hudT <= 0) { const hdt = 0.1 - hudT; hudT = 0.1; updateHud(hdt); drawMap(); }
  }
}

function updateLiveControls(dt) {
  const k = K();
  syncSheetUi();
  const rawIdeal = k.ideal(st);
  if (hudState.dispIdeal === null) hudState.dispIdeal = rawIdeal;
  else if (dt > 0) hudState.dispIdeal += (rawIdeal - hudState.dispIdeal) * Math.min(1, dt * 8);
  const it = clamp((hudState.dispIdeal - k.min) / (k.max - k.min), 0, 1);
  idealEl.style.transform = `translateX(${(it * 100).toFixed(2)}cqi)`;
  rudderDial.style.transform = `translateX(${(50 + st.rudder * 45).toFixed(2)}cqi)`;
  const targetDeg = (st.wind.dir + 180) - st.psi * R2D;
  if (hudState.windDeg === null) hudState.windDeg = targetDeg;
  else if (dt > 0) {
    const diff = ((((targetDeg - hudState.windDeg) % 360) + 540) % 360) - 180;
    hudState.windDeg += diff * Math.min(1, dt * 10);
  }
  windArrowSvg.style.transform = `rotate(${hudState.windDeg.toFixed(1)}deg)`;
  $('bLeft').classList.toggle('down', input.left);
  $('bRight').classList.toggle('down', input.right);
  if (isFoil()) {
    setTxt('rideVal', st.rideTarget.toFixed(1) + ' m');
    $('bRideUp').classList.toggle('down', rideHold > 0 || input.rideUp || input.arrowUp || gpInput.ride > 0.15);
    $('bRideDn').classList.toggle('down', rideHold < 0 || input.rideDown || input.arrowDown || gpInput.ride < -0.15);
  }
}

function updateHud(hdt = 0.1) {
  const S = SEA_STATES[seaKey];
  if (hudCache.weather !== S.icon) { hudCache.weather = S.icon; $('hWeather').innerHTML = WEATHER_ICON[S.icon]; }
  setTxt('hWave', S.hs.toFixed(1) + ' m');
  const W = st.wind;
  const [zh, en] = dirName(W.dir);
  setTxt('hWindDir', T('wind.from', zh, en));
  setTxt('hWindMs', `${W.spd.toFixed(1)} m/s`);
  setTxt('hWindKn', `${(W.spd * 1.944).toFixed(1)} kn`);
  const spd = Math.max(0, st.u);
  setTxt('hSpeedKn', `${(spd * 1.944).toFixed(1)} kn`);
  setTxt('hSpeedMs', `${spd.toFixed(1)} m/s`);
  const rem = timeLimit - elapsed;
  const tm = mission ? mission.timer : 'none';
  setTxt('hTime', tm === 'down' ? fmtTime(rem) : fmtTime(elapsed));
  const timeLow = tm === 'down' && mode === 'play' && rem < 60;
  if (hudCache.timeLow !== timeLow) { hudCache.timeLow = timeLow; $('hTimeRow').classList.toggle('low', timeLow); }

  const twaAbs = Math.abs(st.twa);
  const twa = twaAbs * R2D;
  if (twaAbs > 2 * D2R && twaAbs < 178 * D2R) hudState.twaSide = st.twa > 0 ? 1 : -1;
  setTxt('hTwa', twa.toFixed(0) + '°' + T(hudState.twaSide > 0 ? 'stbd' : 'port'));
  if (wps.length) {
    const w = wps[wpIndex];
    const d = Math.hypot(w.x - st.x, w.z - st.z);
    const km = d / WORLD.KM;
    setTxt('hNext', T('next', wpName(w), km < 1 ? `${(km * 1000).toFixed(0)}\u00A0m` : `${km.toFixed(1)}\u00A0km`));
  } else setTxt('hNext', T(mission && lesson ? 'followCoach' : 'freeSail'));

  // trim status (with hysteresis + dwell)
  const aa = Math.abs(st.alpha) * R2D;
  const atMin = st.sheet <= K().min + 0.02;
  let cand = 'good';
  if (hudState.trim === 'irons' ? (twa < 40 && st.u < 2.4) : (twa < 36 && st.u < 2)) cand = 'irons';
  else if (isFoil() && autoTrim && (hudState.trim === 'depower' ? ((st.heelLimit || 0) > 0.68 && aa < K().luff + 3) : (st.heelLimit || 0) > 0.8)) cand = 'depower';
  else if (hudState.trim === 'luff' ? aa < K().luff + 1.5 : aa < K().luff) cand = 'luff';
  else if ((hudState.trim === 'stall' || hudState.trim === 'pinch') ? aa > K().stall - 2 : aa > K().stall) cand = atMin ? 'pinch' : 'stall';

  const firstTrim = hudCache.cTrimTxt === undefined;
  hudState.trimHold += hdt;
  if (firstTrim || (cand !== hudState.trim && (cand === 'irons' || cand === 'depower' || hudState.trimHold >= 0.35))) {
    hudState.trim = cand;
    hudState.trimHold = 0;
  }
  const cls = (hudState.trim === 'good' || hudState.trim === 'depower') ? 'good' : 'bad';
  setTxt('cTrimTxt', T('trim.' + hudState.trim));
  setCls('cTrim', 'chip ' + cls);
  $('cTrimBar').style.transform = `scaleX(${clamp(st.cl / 1.45, 0, 1).toFixed(3)})`;

  hudState.heelBad = hudState.heelBad ? Math.abs(st.heel) > K().heelWarn * 0.8 : Math.abs(st.heel) > K().heelWarn * 0.9;
  setTxt('cHeelTxt', Math.abs(st.heel * R2D).toFixed(0) + '°');
  setCls('cHeel', 'chip' + (hudState.heelBad ? ' bad' : ''));

  $('cRank').hidden = !rivals.length;
  if (rivals.length) { const L = standings(); setTxt('cRankTxt', T('rank.n', L.findIndex((e) => e.me) + 1, L.length)); }

  if (isFoil()) {
    const firstRide = hudCache.cRideTxt === undefined;
    const rawRide = Math.max(0, st.ride || 0), rawLift = clamp(st.liftFrac || 0, 0, 1);
    if (firstRide) { hudState.dispRide = rawRide; hudState.dispLift = rawLift; }
    else if (hdt > 0) {
      hudState.dispRide += (rawRide - hudState.dispRide) * Math.min(1, hdt * 6);
      hudState.dispLift += (rawLift - hudState.dispLift) * Math.min(1, hdt * 6);
    }
    let rCand = 'hull';
    if (hudState.ride === 'fly' ? st.foiling > 0.42 : st.foiling > 0.55) rCand = 'fly';
    else if (hudState.ride === 'takeoff' ? hudState.dispLift > 0.18 : hudState.dispLift > 0.30) rCand = 'takeoff';
    hudState.rideHold += hdt;
    if (firstRide || (rCand !== hudState.ride && (rCand === 'fly' || hudState.rideHold >= 0.35))) {
      hudState.ride = rCand;
      hudState.rideHold = 0;
    }
    const cf = st.cfg || FOILER, vTo = Math.sqrt(cf.mass * G / (0.5 * 1025 * cf.foilArea * 0.18 * 5.2));
    setTxt('cRideTxt', hudState.ride === 'fly' ? T('ride.fly', hudState.dispRide.toFixed(1))
      : hudState.ride === 'takeoff' ? T('ride.takeoff', Math.min(99, Math.round(hudState.dispLift * 100)))
      : T('ride.hull', (vTo * 1.944).toFixed(0)));
    setCls('cRide', 'chip' + (hudState.ride === 'fly' ? ' good' : ''));
  }

  // no-go banner (with hysteresis + 0.6s minimum display hold)
  let bn = '';
  if (st.capsized) bn = 'capsize';
  else if (st.aground > 0) bn = 'aground';
  else if (Math.abs(st.heel) > (lastBanner === 'heel' ? K().heelWarn * 0.85 : K().heelWarn) && mode === 'play') bn = 'heel';
  else if (isFoil() && st.crash > 0.5 && mode === 'play') bn = 'crash';
  else if (mode === 'play' && (lastBanner === 'irons' ? (twa < 42 && spd < 1.8) : (twa < 36 && spd < 1.2))) bn = 'irons';
  hudState.bannerHold += hdt;
  if (bn !== lastBanner) {
    if (bn || !(lastBanner === 'heel' || lastBanner === 'irons') || hudState.bannerHold >= 0.6) {
      lastBanner = bn;
      hudState.bannerHold = 0;
      if (bn) { const B = T('bn.' + bn); showBanner(B[0], B[1], true); }
      else showBanner('', '', false);
    }
  }
}

requestAnimationFrame(frame);
})();
