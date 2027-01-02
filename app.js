{
/* ================= utilities ================= */
new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { const tb = c.closest('table'); const hr = tb.tHead ? tb.tHead.rows[0] : tb.rows[0]; c.dataset.l = hr.cells[c.cellIndex]?.textContent || ''; } }).observe(document.documentElement, {childList: true, subtree: true});
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let QBY = {}, SUB = {}, VOC = {}, MIS = [];
const AUTO = new Set(['mcq','tf','multi','fill','calc','match','sort']);
const isAuto = q => AUTO.has(q.type);
const KEY = 'bc-ibs-v2', KEY1 = 'bc-ibs-v1';

/* ================= UI strings ================= */
const T = {
 en:{'nav.progress':'My Progress','nav.board':'Class Board','nav.how':'How to Play',
  xp:'XP',coins:'Business Coins',missions:'Missions',ch6:'Chapter 6',closed:'Closed',soon:'Coming Soon',open:'Open',start:'Start Learning',cont:'Continue Learning',here:'You are here!',
  closedMsg:'Chapter {n} is closed for now — your class is studying Chapter 6.',soonMsg:'Chapter {n} is coming soon.',
  back:'Back to city map',backCh:'Back to chapter map',tasks:'missions completed',
  m1:'Business Academy',m2:'Business Vocabulary',m3:'Knowledge Challenge',m4:'Business Practice',m5:'Case Study Challenge',m6:'Boss Challenge',m7:'Business Mastery',
  m1d:'Read the Coursebook content and pass a quick check after each section.',m2d:'Flashcards, Vocabulary Market and the definition challenge.',m3d:'Spot the difference between easily confused ideas; Business Sorting.',m4d:'Coursebook and Workbook exercises with answers.',m5d:'CEO Decision game and case-study analysis.',m6d:'Mixed Chapter 6 test in Cambridge style.',m7d:'Personal revision built from your mistakes.',
  locked:'Locked',done:'Completed',inprog:'In progress',lockMsg:'Complete Mission {n} first (70% or more).',
  p1:'Coursebook Content',p2:'Key Knowledge',p3:'Interactive Practice',obj:'Learning objectives — in this chapter you will learn about:',
  markRead:'I have read this section',readDone:'Section read',quick:'Quick check',ansExp:'Answer & Explanation',practise:'Practise this in Part A',
  vocab:'A. Key Vocabulary',concepts:'B. Key Business Concepts',cases:'C. Business Case Studies',skills:'D. Cambridge Exam Skills',mistakes:'E. Common Mistakes',
  partA:'Part A – Coursebook Exercises',partB:'Part B – Workbook Exercises',partC:'Part C – Cambridge-style Practice (written for this app)',partCase:'Case Study Challenge',partD:'Part D – Chapter 6 Boss Challenge',weak:'Practise Your Weak Areas',
  correct:'Correct!',correct2:'Correct',incorrect:'Incorrect',tryAgain:'Try again — the hints can help.',check:'Check',hint:'Hint',showModel:'Show model answer',hideModel:'Hide model answer',ms:'Mark scheme / assessment criteria',model:'Model answer',selfchk:'Self-check your answer',saveSelf:'Save my self-assessment',selfDone:'Self-assessed',yourAns:'Your answer',
  noAutoMark:'Written answers are not auto-marked. Compare yours with the model answer and mark scheme, then tick what you achieved.',
  chkGeneric:['I used the business in the case (names, numbers).','I explained the effect on the business, not just listed points.','Where asked, I made a justified judgement.'],
  src_cb:'Coursebook',src_wb:'Workbook',src_app:'Written for this app',p:'p.',marks:'marks',
  skill:{K:'Knowledge',App:'Application',An:'Analysis',Ev:'Evaluation'},diff:['','Easy','Medium','Hard'],
  score:'Score (first attempts)',answered:'answered',need70:'You need 70% to complete this mission.',retry:'Review and retry this mission',reviewSubs:'Review these sections first:',
  passed:'Mission complete!',pick:'— choose —',flip:'Tap the card to flip',prev:'Previous',next:'Next',seen:'cards seen',
  market:'Vocabulary Market',marketHow:'Tap a term, then tap its definition. Each correct match puts a product in your basket.',newRound:'Next stall',basket:'Your basket',
  defch:'Definition challenge',confuse:'Commonly confused concepts',
  ceo:'CEO Decision',ceoHow:'You are the CEO. Read each situation and choose what to do. You will see the impact of your decision.',scenario:'Scenario',nextSc:'Next scenario',ceoDone:'All decisions made.',
  bossIntro:'Answer every question. Your score uses first attempts. 70% unlocks Business Mastery.',bossBest:'Boss score',
  weakIntro:'The app looks at your first-attempt answers by section, then builds a 10-question round from what you got wrong and what you have not mastered.',
  startRound:'Start a revision round',newRoundR:'Start a new round',roundOf:'Revision round',noData:'Answer some questions first — then this area will show your weak sections.',
  reread:'Re-read in the Coursebook',wbPractise:'Practise again in the Workbook',accuracy:'Accuracy',
  level:'Level',levels:['Business Rookie','Entrepreneur','Business Manager','Business Director','CEO','Business Tycoon'],
  achT:{vocab:'Vocabulary Master',analyst:'Business Analyst',decision:'Smart Decision Maker',case:'Case Study Expert',perfect:'Perfect Mission',master:'Chapter 6 Master'},
  achD:{vocab:'Complete Business Vocabulary with 90%+',analyst:'Self-assess 10 written answers',decision:'5 of 6 CEO decisions right first time',case:'Complete the Case Study Challenge',perfect:'Score 100% on a graded mission',master:'All 7 missions and Boss score 80%+'},
  tycoon:'Business Tycoon',tycoonHow:'Spend Business Coins you earn from correct answers and missions to grow your company — from a small shop to a headquarters.',buy:'Build',owned:'Built',need:'Need',
  bld:{shop:'Small Shop',retail:'Retail Store',office:'Office',warehouse:'Warehouse',factory:'Factory',hq:'Business Headquarters'},
  name:'What is your name?',nameHelp:'Your teacher will see this name on the Class Board.',save:'Save',letsgo:"Let's go!",
  profile:'Student Profile',reset:'Reset my progress',resetQ:'This deletes all your answers, XP and coins on this device and your synced copy. Are you sure?',yes:'Yes, reset',no:'Cancel',
  sync_on:'Synced to your Claude account and the Class Board.',sync_local:'Saved in this browser only. Sign in to Claude to sync and appear on the Class Board.',sync_err:'Saved in this browser. Class Board sync failed — ask your teacher for edit/interact access to this app.',
  dash:'My Learning Dashboard',k_comp:'Chapter 6 completion',k_att:'Questions attempted',k_cor:'Correct answers',k_inc:'Incorrect answers',k_first:'First-attempt accuracy',k_all:'Overall accuracy',k_mis:'Missions completed',k_hint:'Hints used',k_self:'Written answers self-assessed',
  strong:'Strongest topics',weakT:'Weakest topics',bySrc:'Performance by source',bySub:'Accuracy by section',none:'No data yet',
  cbPerf:'Coursebook',wbPerf:'Workbook',casePerf:'Case studies',appPerf:'App practice',
  boardT:'Leaderboard',bName:'Student',bComp:'Chapter 6',bMis:'Missions',bBoss:'Boss',bAcc:'Accuracy',bUpd:'Last updated',bWeak:'Weak topics',
  boardTeacher:'Live data from students who opened this app while signed in to Claude.',boardStudent:'Only your teacher can see the whole class. This is the row you are sending:',boardOff:'The Class Board needs you to be signed in to Claude. Right now progress is only saved in this browser, so your teacher cannot see it from another device.',
  csv:'Download CSV',copy:'Copy CSV',copied:'Copied',empty:'No students yet.',loading:'Loading…',
  howT:'How to Play',
  how:['Pick your language (EN / VI) at the top. Switching never loses your answers, XP or coins.','Choose a subject (Business, Mathematics, Science). On the city map, the open chapter has a “You are here!” sign — press Start Learning to see its missions.','All missions are open — choose what to practise. A mission counts as completed at 70% on first attempts.','Multiple-choice answers are checked instantly. Fill-in answers are checked when you press Enter or leave the box.','Written answers are not auto-marked: compare with the model answer and mark scheme, then self-assess.','Earn XP: +10 first-try correct, +5 after a retry, +30 per mission, +100 for the Boss. Each question pays XP only once.','Spend Business Coins in Business Tycoon to build your company.','Wrong answers never block you. Business Mastery turns your mistakes into a personal revision round.'],
  xpRules:'XP rules',storage:'Where is my progress saved?',
  toastXP:'+{n} XP',mdoneT:'Mission {n} complete! +{x} XP, +{c} coins',achT2:'Achievement unlocked: {a}',levelUp:'Level up! You are now a {l}.',
  cbRef:'Source',caseLbl:'Case / data',figure:'Figure',table:'Table'},
 vi:{'nav.progress':'Tiến độ của tôi','nav.board':'Bảng lớp học','nav.how':'Cách chơi',
  xp:'XP',coins:'Xu kinh doanh',missions:'Nhiệm vụ',ch6:'Chương 6',closed:'Đã đóng',soon:'Sắp mở',open:'Đang mở',start:'Bắt đầu học',cont:'Học tiếp',here:'Bạn đang ở đây!',
  closedMsg:'Chương {n} hiện đã đóng — lớp đang học Chương 6.',soonMsg:'Chương {n} sắp được mở.',
  back:'Về bản đồ thành phố',backCh:'Về bản đồ chương',tasks:'nhiệm vụ đã hoàn thành',
  m1:'Học viện Kinh doanh',m2:'Từ vựng Kinh doanh',m3:'Thử thách Kiến thức',m4:'Luyện tập Kinh doanh',m5:'Thử thách Tình huống',m6:'Thử thách Trùm cuối',m7:'Làm chủ Kinh doanh',
  m1d:'Đọc nội dung Coursebook và làm bài kiểm tra nhanh sau mỗi phần.',m2d:'Thẻ từ vựng, Chợ từ vựng và thử thách định nghĩa.',m3d:'Phân biệt các khái niệm dễ nhầm; trò Phân loại.',m4d:'Bài tập Coursebook và Workbook kèm đáp án.',m5d:'Trò chơi Quyết định CEO và phân tích tình huống.',m6d:'Bài kiểm tra tổng hợp Chương 6 theo phong cách Cambridge.',m7d:'Ôn tập cá nhân từ những câu bạn làm sai.',
  locked:'Đang khóa',done:'Hoàn thành',inprog:'Đang học',lockMsg:'Hãy hoàn thành Nhiệm vụ {n} trước (từ 70% trở lên).',
  p1:'Nội dung Coursebook',p2:'Kiến thức trọng tâm',p3:'Luyện tập tương tác',obj:'Mục tiêu bài học — trong chương này bạn sẽ học về:',
  markRead:'Tôi đã đọc phần này',readDone:'Đã đọc',quick:'Kiểm tra nhanh',ansExp:'Đáp án & Giải thích',practise:'Luyện tập ở Phần A',
  vocab:'A. Từ vựng trọng tâm',concepts:'B. Khái niệm kinh doanh trọng tâm',cases:'C. Tình huống kinh doanh',skills:'D. Kỹ năng thi Cambridge',mistakes:'E. Lỗi sai thường gặp',
  partA:'Phần A – Bài tập Coursebook',partB:'Phần B – Bài tập Workbook',partC:'Phần C – Luyện tập kiểu Cambridge (biên soạn bổ sung)',partCase:'Thử thách Tình huống',partD:'Phần D – Thử thách Trùm cuối Chương 6',weak:'Luyện tập phần còn yếu',
  correct:'Chính xác!',correct2:'Đúng',incorrect:'Chưa đúng',tryAgain:'Thử lại nhé — gợi ý có thể giúp bạn.',check:'Kiểm tra',hint:'Gợi ý',showModel:'Xem bài mẫu',hideModel:'Ẩn bài mẫu',ms:'Thang điểm / tiêu chí đánh giá',model:'Bài mẫu',selfchk:'Tự đánh giá câu trả lời',saveSelf:'Lưu tự đánh giá',selfDone:'Đã tự đánh giá',yourAns:'Câu trả lời của bạn',
  noAutoMark:'Câu tự luận không được chấm tự động. Hãy so sánh với bài mẫu và thang điểm, rồi đánh dấu những gì bạn đạt được.',
  chkGeneric:['Tôi đã dùng thông tin doanh nghiệp trong tình huống (tên, số liệu).','Tôi giải thích tác động đến doanh nghiệp chứ không chỉ liệt kê.','Khi đề yêu cầu, tôi đưa ra kết luận có căn cứ.'],
  src_cb:'Coursebook',src_wb:'Workbook',src_app:'Biên soạn bổ sung',p:'tr.',marks:'điểm',
  skill:{K:'Kiến thức',App:'Vận dụng',An:'Phân tích',Ev:'Đánh giá'},diff:['','Dễ','Trung bình','Khó'],
  score:'Điểm (lần đầu)',answered:'đã làm',need70:'Cần đạt 70% để hoàn thành nhiệm vụ.',retry:'Ôn lại và làm lại nhiệm vụ',reviewSubs:'Hãy xem lại các phần sau trước:',
  passed:'Hoàn thành nhiệm vụ!',pick:'— chọn —',flip:'Chạm vào thẻ để lật',prev:'Trước',next:'Tiếp',seen:'thẻ đã xem',
  market:'Chợ từ vựng',marketHow:'Chạm vào một thuật ngữ, rồi chạm vào định nghĩa của nó. Mỗi cặp đúng thêm một món hàng vào giỏ.',newRound:'Quầy tiếp theo',basket:'Giỏ hàng của bạn',
  defch:'Thử thách định nghĩa',confuse:'Các khái niệm dễ nhầm lẫn',
  ceo:'Quyết định CEO',ceoHow:'Bạn là CEO. Đọc từng tình huống và chọn cách xử lý. Bạn sẽ thấy tác động của quyết định.',scenario:'Tình huống',nextSc:'Tình huống tiếp theo',ceoDone:'Đã ra đủ quyết định.',
  bossIntro:'Trả lời tất cả câu hỏi. Điểm tính theo lần trả lời đầu tiên. Đạt 70% để mở Làm chủ Kinh doanh.',bossBest:'Điểm Trùm cuối',
  weakIntro:'Ứng dụng xem kết quả lần đầu của bạn theo từng phần, rồi tạo vòng 10 câu từ những câu bạn sai và chưa thành thạo.',
  startRound:'Bắt đầu vòng ôn tập',newRoundR:'Bắt đầu vòng mới',roundOf:'Vòng ôn tập',noData:'Hãy làm một số câu hỏi trước — sau đó khu vực này sẽ chỉ ra phần bạn còn yếu.',
  reread:'Đọc lại trong Coursebook',wbPractise:'Luyện lại trong Workbook',accuracy:'Độ chính xác',
  level:'Cấp độ',levels:['Business Rookie','Entrepreneur','Business Manager','Business Director','CEO','Business Tycoon'],
  achT:{vocab:'Vocabulary Master',analyst:'Business Analyst',decision:'Smart Decision Maker',case:'Case Study Expert',perfect:'Perfect Mission',master:'Chapter 6 Master'},
  achD:{vocab:'Hoàn thành Từ vựng Kinh doanh với 90%+',analyst:'Tự đánh giá 10 câu tự luận',decision:'Đúng 5/6 quyết định CEO ngay lần đầu',case:'Hoàn thành Thử thách Tình huống',perfect:'Đạt 100% một nhiệm vụ có chấm điểm',master:'Hoàn thành 7 nhiệm vụ và điểm Trùm cuối 80%+'},
  tycoon:'Business Tycoon',tycoonHow:'Dùng Xu kinh doanh kiếm được từ câu trả lời đúng và nhiệm vụ để mở rộng công ty — từ cửa hàng nhỏ đến trụ sở chính.',buy:'Xây',owned:'Đã xây',need:'Cần',
  bld:{shop:'Cửa hàng nhỏ (Small Shop)',retail:'Cửa hàng bán lẻ (Retail Store)',office:'Văn phòng (Office)',warehouse:'Nhà kho (Warehouse)',factory:'Nhà máy (Factory)',hq:'Trụ sở chính (Business Headquarters)'},
  name:'Tên của bạn là gì?',nameHelp:'Giáo viên sẽ thấy tên này trên Bảng lớp học.',save:'Lưu',letsgo:'Bắt đầu!',
  profile:'Hồ sơ học sinh',reset:'Xóa tiến độ của tôi',resetQ:'Thao tác này xóa toàn bộ câu trả lời, XP và xu trên thiết bị này và bản đồng bộ. Bạn chắc chứ?',yes:'Có, xóa',no:'Hủy',
  sync_on:'Đã đồng bộ với tài khoản Claude và Bảng lớp học.',sync_local:'Chỉ lưu trên trình duyệt này. Đăng nhập Claude để đồng bộ và xuất hiện trên Bảng lớp học.',sync_err:'Đã lưu trên trình duyệt. Đồng bộ Bảng lớp học thất bại — hãy nhờ giáo viên cấp quyền tương tác cho ứng dụng.',
  dash:'Bảng theo dõi học tập',k_comp:'Hoàn thành Chương 6',k_att:'Số câu đã làm',k_cor:'Số lần trả lời đúng',k_inc:'Số lần trả lời sai',k_first:'Độ chính xác lần đầu',k_all:'Độ chính xác tổng',k_mis:'Nhiệm vụ hoàn thành',k_hint:'Số gợi ý đã dùng',k_self:'Câu tự luận đã tự đánh giá',
  strong:'Phần mạnh nhất',weakT:'Phần yếu nhất',bySrc:'Kết quả theo nguồn',bySub:'Độ chính xác theo phần',none:'Chưa có dữ liệu',
  cbPerf:'Coursebook',wbPerf:'Workbook',casePerf:'Tình huống',appPerf:'Bài biên soạn thêm',
  boardT:'Xếp hạng',bName:'Học sinh',bComp:'Chương 6',bMis:'Nhiệm vụ',bBoss:'Trùm cuối',bAcc:'Chính xác',bUpd:'Cập nhật',bWeak:'Phần còn yếu',
  boardTeacher:'Dữ liệu trực tiếp từ học sinh đã mở ứng dụng khi đăng nhập Claude.',boardStudent:'Chỉ giáo viên xem được cả lớp. Đây là dòng dữ liệu bạn đang gửi:',boardOff:'Bảng lớp học cần bạn đăng nhập Claude. Hiện tiến độ chỉ lưu trên trình duyệt này nên giáo viên không xem được từ thiết bị khác.',
  csv:'Tải CSV',copy:'Sao chép CSV',copied:'Đã sao chép',empty:'Chưa có học sinh.',loading:'Đang tải…',
  howT:'Cách chơi',
  how:['Chọn ngôn ngữ (EN / VI) ở trên cùng. Đổi ngôn ngữ không làm mất câu trả lời, XP hay xu.','Chọn môn (Kinh doanh, Toán, Khoa học). Trên bản đồ, chương đang mở có biển “Bạn đang ở đây!” — nhấn Bắt đầu học để xem các nhiệm vụ.','Tất cả nhiệm vụ đều mở — chọn phần bạn muốn luyện. Nhiệm vụ được tính hoàn thành khi đạt 70% ở lần trả lời đầu.','Câu trắc nghiệm được chấm ngay. Câu điền từ được chấm khi bạn nhấn Enter hoặc rời ô nhập.','Câu tự luận không chấm tự động: so sánh với bài mẫu, thang điểm rồi tự đánh giá.','Nhận XP: +10 đúng lần đầu, +5 đúng sau khi thử lại, +30 mỗi nhiệm vụ, +100 cho Trùm cuối. Mỗi câu chỉ được tính XP một lần.','Dùng Xu kinh doanh trong Business Tycoon để xây dựng công ty.','Trả lời sai không bao giờ chặn bạn. Làm chủ Kinh doanh biến lỗi sai thành vòng ôn tập riêng.'],
  xpRules:'Quy tắc XP',storage:'Tiến độ được lưu ở đâu?',
  toastXP:'+{n} XP',mdoneT:'Hoàn thành Nhiệm vụ {n}! +{x} XP, +{c} xu',achT2:'Mở khóa thành tích: {a}',levelUp:'Lên cấp! Bạn là {l}.',
  cbRef:'Nguồn',caseLbl:'Tình huống / số liệu',figure:'Hình',table:'Bảng'}
};

/* ================= state ================= */
const fresh = () => ({v:1, name:'', lang:'en', xp:0, coins:0, ans:{}, h:{}, read:{}, fl:{}, vm:{}, md:{}, boss:null, mr:null, own:[], ach:{}, upd:0, hints:0});
const freshR = () => ({v:2, name:'', lang:'en', cur:'business', subj:{}, stats:{}, upd:0, days:[], chest:{}});
let R = freshR();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) R = Object.assign(freshR(), JSON.parse(raw));
  else { const o = localStorage.getItem(KEY1); if (o) { const s1 = JSON.parse(o); R.name = s1.name || ''; R.lang = s1.lang || 'en'; R.subj.business = s1; } }
} catch (e) {}
if (!PACKS[R.cur]) R.cur = 'business';
let S = fresh();
const DEADLINE = '2027-01-04';
const PACK_KEYS = Object.keys(PACKS).sort((a, b) => (PACKS[a].order || 9) - (PACKS[b].order || 9));
const TAB_KEYS = PACK_KEYS.filter((k, i) => !PACKS[k].group || PACK_KEYS.findIndex(j => PACKS[j].group === PACKS[k].group) === i);
const tabOn = k => k === BC.P.key || (PACKS[k].group && PACKS[k].group === BC.P.group);
function activate(key) {
  const P = PACKS[key] || PACKS.business; R.cur = P.key;
  if (P.group) { R.grp = R.grp || {}; R.grp[P.group] = P.key; }
  for (const k of ['chapters','sections','vocab','subs','methods','concepts','confusions','examSkills','mistakes','acts','Q','ceo','summary','cases','xadv','figs','c6']) BC[k] = P[k];
  if (P.practice) { const map = {}; P.practice.forEach(g => g.ids.forEach(id => map[id] = {part: g.part, m: g.m}));
    BC.Q = P.Q.filter(q => ['Q', 'V', 'R'].includes(q.part) || map[q.id]).map(q => map[q.id] ? Object.assign({}, q, map[q.id]) : q); }
  QBY = Object.fromEntries(BC.Q.map(q => [q.id, q])); QALL = Object.fromEntries(P.Q.map(q => [q.id, q])); SUB = Object.fromEntries(BC.subs.map(x => [x.id, x])); VOC = Object.fromEntries(BC.vocab.map(v => [v.id, v]));
  MIS = P.missions; BC.P = P;
  S = R.subj[P.store] = Object.assign(fresh(), R.subj[P.store] || {});
  TMP.mround = null; TMP.flash = 0; TMP.flip = false;
}
let QALL = {};
const TMP = {sel:{}, model:{}, flash:0, flip:false, mk:null, mround:null, sortSel:{}, ceoIdx:0};
const L = () => R.lang;
const mt = n => tx(MIS[n - 1]);
const chL = () => tx(BC.c6.label);
const mk = k => MIS.find(m => m.kind === k);
const achName = k => k === 'master' ? chL() + ' Master' : T[L()].achT[k];
const achDesc = k => k === 'master' ? (L() === 'vi' ? `Hoàn thành ${MIS.length} nhiệm vụ${mk('boss') ? ' và điểm Trùm cuối 80%+' : ''}` : `Complete all ${MIS.length} missions${mk('boss') ? ' and score 80%+ on the Boss' : ''}`) : T[L()].achD[k];
const lvNames = () => (BC.P && BC.P.levels) ? BC.P.levels[L()] : T[L()].levels;
const sn = id => (SUB[id] && SUB[id].no) || (BC.c6.num || '6') + '.' + String(id).slice(1);
const TT = {
  forest: {en: {back: 'Back to forest map', coins: 'Leaf Coins', tycoon: 'Forest Lab Builder', tycoonHow: 'Spend Leaf Coins you earn from correct answers and missions to grow your forest research station — from a seed tent to a great observatory tree.', bld: {shop: 'Seed Tent', retail: 'Herb Garden', office: 'Microscope Hut', warehouse: 'Water Lab', factory: 'Greenhouse', hq: 'Great Observatory Tree'}},
            vi: {back: 'Về bản đồ khu rừng', coins: 'Xu lá', tycoon: 'Xây trạm khoa học rừng', tycoonHow: 'Dùng Xu lá kiếm được từ câu trả lời đúng và nhiệm vụ để mở rộng trạm nghiên cứu trong rừng — từ lều hạt giống đến cây đài quan sát lớn.', bld: {shop: 'Lều hạt giống (Seed Tent)', retail: 'Vườn thảo mộc (Herb Garden)', office: 'Chòi kính hiển vi (Microscope Hut)', warehouse: 'Phòng thí nghiệm nước (Water Lab)', factory: 'Nhà kính (Greenhouse)', hq: 'Cây đài quan sát (Great Observatory Tree)'}}},
  sea: {en: {back: 'Back to island map', coins: 'Shell Coins', tycoon: 'Island Builder', tycoonHow: 'Spend Shell Coins you earn from correct answers and missions to build your English island — from a little sandbank to a lighthouse library.', bld: {shop: 'Sandbank', retail: 'Palm Beach', office: 'Beach Hut', warehouse: 'Wooden Pier', factory: 'Sailing Boat', hq: 'Lighthouse Library'}},
        vi: {back: 'Về bản đồ quần đảo', coins: 'Xu vỏ sò', tycoon: 'Xây đảo tiếng Anh', tycoonHow: 'Dùng Xu vỏ sò kiếm được từ câu trả lời đúng và nhiệm vụ để xây hòn đảo tiếng Anh của bạn — từ bãi cát nhỏ đến thư viện ngọn hải đăng.', bld: {shop: 'Bãi cát (Sandbank)', retail: 'Bãi dừa (Palm Beach)', office: 'Chòi biển (Beach Hut)', warehouse: 'Cầu tàu gỗ (Wooden Pier)', factory: 'Thuyền buồm (Sailing Boat)', hq: 'Thư viện hải đăng (Lighthouse Library)'}}},
  sky: {en: {back: 'Back to garden map', coins: 'Star Coins', tycoon: 'Sky Garden Builder', tycoonHow: 'Spend Star Coins you earn from correct answers and missions to grow your garden above the clouds — from a tiny sprout to a giant number tree.', bld: {shop: 'Sprout', retail: 'Flower Bed', office: 'Sunflower', warehouse: 'Fruit Bush', factory: 'Rainbow Arch', hq: 'Giant Number Tree'}},
        vi: {back: 'Về bản đồ khu vườn', coins: 'Xu sao', tycoon: 'Xây khu vườn trên mây', tycoonHow: 'Dùng Xu sao kiếm được từ câu trả lời đúng và nhiệm vụ để mở rộng khu vườn trên mây — từ mầm nhỏ đến cây số khổng lồ.', bld: {shop: 'Mầm non (Sprout)', retail: 'Luống hoa (Flower Bed)', office: 'Hoa hướng dương (Sunflower)', warehouse: 'Bụi cây ăn quả (Fruit Bush)', factory: 'Cầu vồng (Rainbow Arch)', hq: 'Cây số khổng lồ (Giant Number Tree)'}}}
};
const tth = k => { const o = TT[(BC.P && BC.P.theme) || 'city']; return o && o[L()] ? o[L()][k] : undefined; };
const t = (k, vars) => { let s = (tth(k) ?? T[L()][k] ?? T.en[k] ?? k); if (vars) for (const [a,b] of Object.entries(vars)) s = s.replace('{'+a+'}', b); return s; };
const tx = o => o == null ? '' : (typeof o === 'string' ? o : (o[L()] ?? o.en));
const qt = q => L() === 'vi' ? q.v : q.e;
const oth = () => L() === 'vi' ? 'en' : 'vi';
const bi = (en, vi) => { const a = L() === 'vi' ? vi : en, b = L() === 'vi' ? en : vi; return (!b || a === b) ? (a || b || '') : `${a}<span class="tr" lang="${oth()}">${b}</span>`; };
const biO = o => o == null ? '' : typeof o === 'string' ? o : bi(o.en, o.vi);
const biL = (en, vi) => en.map((x, i) => `<li>${bi(x, vi[i])}</li>`).join('');
const qbi = (q, f) => bi(q.e[f], q.v[f]);
const qbiA = (q, f, i) => bi(q.e[f] && q.e[f][i], q.v[f] && q.v[f][i]);
const biBlock = (en, vi) => { const a = L() === 'vi' ? vi : en, b = L() === 'vi' ? en : vi; return (a || '') + (b && b !== a ? `<div class="trb" lang="${oth()}">${b}</div>` : ''); };
const msBi = q => biL(q.e.ms || [], q.v.ms || []);

/* ================= cloud ================= */
const cloud = {db:null, user:null, uid:null, status:'local', teacher:false, timer:null, busy:false, again:false};
/* Google Apps Script mode (class version with Google Sheet tracking) */
const GAS_URL = (typeof window !== 'undefined' && /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(window.GAS_URL || '')) ? window.GAS_URL : '';
const GAS = (typeof google !== 'undefined' && google.script && google.script.run) ? google.script.run : (GAS_URL ? {remote: true} : null);
const gas = {roster: [], status: 'local', timer: null, busy: false, again: false, pend: {}};
const gcall = (fn, ...args) => GAS.remote
  ? fetch(GAS_URL, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({fn, args}), redirect: 'follow'}).then(r => r.json()).then(j => { if (!j || !j.ok) throw new Error((j && j.error) || 'server'); return j.data; })
  : new Promise((ok, no) => GAS.withSuccessHandler(ok).withFailureHandler(no)[fn](...args));
function pend(kind, ok) { if (!GAS) return; const p = (gas.pend[BC.P.key] ||= {n: 0, c: 0, reads: 0, self: 0, ev: []}); if (kind === 'q') { p.n++; if (ok) p.c++; } else if (kind === 'read') p.reads++; else if (kind === 'self') p.self++; else p.ev.push(kind); }
async function gasPush() {
  if (!GAS || !R.name) return;
  if (gas.busy) { gas.again = true; return; }
  gas.busy = true; const sent = gas.pend; gas.pend = {};
  try {
    const tt = {}; for (const k of PACK_KEYS) tt[k] = R.stats[k] || null;
    const xp = PACK_KEYS.reduce((a, k) => a + ((R.subj[PACKS[k].store] || {}).xp || 0), 0);
    await gcall('saveProgress', R.name, JSON.stringify(R), JSON.stringify({act: sent, stats: tt, xp}));
    gas.status = 'on';
  } catch (e) { gas.status = 'err'; for (const [k, p] of Object.entries(sent)) { const q = (gas.pend[k] ||= {n: 0, c: 0, reads: 0, self: 0, ev: []}); q.n += p.n; q.c += p.c; q.reads += p.reads; q.self += p.self; q.ev.push(...p.ev); } }
  gas.busy = false;
  if (gas.again) { gas.again = false; gasPush(); }
}
async function gasLoad(name) {
  try { const raw = await gcall('loadProgress', name); if (raw) { const d = JSON.parse(raw); if (d && d.subj) { const lang = R.lang; R = Object.assign(freshR(), d); R.lang = lang; R.name = name; return true; } } } catch (e) { gas.status = 'err'; }
  return false;
}
async function gasSwitch(name, then) {
  if (name !== R.name) { const lang = R.lang, cur = R.cur; R = freshR(); R.lang = lang; R.cur = cur; R.name = name; }
  await gasLoad(name); R.name = name; activate(R.cur);
  try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {}
  render(); if (then) { const [vw, an] = then.split('|'); go(vw, an); }
}
function save() {
  S.upd = R.upd = Date.now();
  try { R.stats[BC.P.key] = subjStats(); } catch (e) {}
  try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {}
  if (cloud.db && cloud.uid) { clearTimeout(cloud.timer); cloud.timer = setTimeout(push, 1800); }
  if (GAS && R.name) { clearTimeout(gas.timer); gas.timer = setTimeout(gasPush, 2500); }
}
async function push() {
  if (cloud.busy) { cloud.again = true; return; }
  cloud.busy = true;
  try {
    await cloud.db.collection('data/users/' + cloud.uid).doc('all').set({s: JSON.stringify(R), upd: R.upd});
    if (R.name) await cloud.db.doc('board/' + cloud.uid).set(boardRow());
    cloud.status = 'on';
  } catch (e) { cloud.status = 'err'; }
  cloud.busy = false;
  if (cloud.again) { cloud.again = false; push(); }
}
async function initCloud() {
  try {
    const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]);
    if (!db || !user) return;
    cloud.db = db; cloud.user = user;
    cloud.uid = await user.id();
    cloud.teacher = !!(await user.canEdit());
    if (!cloud.uid) return;
    const col = db.collection('data/users/' + cloud.uid);
    const snap = await col.doc('all').get();
    let changed = false;
    if (snap.exists) {
      const d = snap.data();
      if (d && d.s && (d.upd || 0) > (R.upd || 0)) { const lang = R.lang, cur = R.cur; R = Object.assign(freshR(), JSON.parse(d.s)); R.lang = lang; R.cur = cur; changed = true; }
    } else {
      const old = await col.doc('c6').get();
      if (old.exists) { const d = old.data(); if (d && d.s && (d.upd || 0) > ((R.subj.business || {}).upd || 0)) { const s1 = JSON.parse(d.s); R.subj.business = s1; if (!R.name) R.name = s1.name || ''; changed = true; } }
    }
    if (changed) { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {} activate(R.cur); render(); }
    cloud.status = 'on';
    if (R.name) push();
  } catch (e) { if (cloud.db) cloud.status = 'err'; }
}

/* ================= scoring ================= */
const hist = id => (S.h[id] ||= {a:0, c:0, i:0, f:null, x:0});
function addXP(n, el) { const before = levelOf(S.xp); S.xp += n; flyXP(n, el); const after = levelOf(S.xp); if (after > before) toast(t('levelUp', {l: lvNames()[after]})); }
function award(id, first, el) { const H = hist(id); if (H.x) return; H.x = 1; addXP(first ? 10 : 5, el); if (first) S.coins += 2; }
function recordSingle(q, key, ok, el) {
  const st = (S.ans[key] ||= {}); const H = hist(q.id);
  st.a = (st.a || 0) + 1; H.a++; ok ? H.c++ : H.i++;
  if (st.a === 1) pend('q', ok);
  if (H.f === null) H.f = ok ? 1 : 0;
  if (st.f === undefined) st.f = ok;
  if (key.startsWith('r:') && st.a === 1) H.rf = ok ? 1 : 0;
  if (ok) { st.c = true; award(q.id, st.f, el); }
}
function recordRow(q, key, i, ok, el) {
  const st = (S.ans[key] ||= {}); st.r ||= {}; const H = hist(q.id);
  if (!Object.keys(st.r).some(k => st.r[k].f !== undefined)) pend('q', ok);
  const r = (st.r[i] ||= {}); H.a++; ok ? H.c++ : H.i++;
  if (r.f === undefined) r.f = ok;
  if (ok) r.ok = true;
  const n = (q.rows || q.items).en.length;
  const firsts = Object.values(st.r).filter(x => x.f !== undefined).length;
  if (firsts === n) { const fr = Object.values(st.r).filter(x => x.f).length / n; if (H.f === null) H.f = fr; if (key.startsWith('r:') && st.rfDone !== 1) { H.rf = fr; st.rfDone = 1; } }
  if (Object.values(st.r).filter(x => x.ok).length === n && !st.c) {
    st.c = true; st.f = Object.values(st.r).every(x => x.f); award(q.id, st.f, el);
  }
}
function itemScore(q, key = q.id) {
  const st = S.ans[key]; if (!st) return 0;
  if (q.type === 'match' || q.type === 'sort') { const n = (q.rows || q.items).en.length; return st.r ? Object.values(st.r).filter(x => x.f).length / n : 0; }
  return st.f ? 1 : 0;
}
const itemDone = (q, key = q.id) => isAuto(q) ? !!S.ans[key]?.c : !!S.ans[key]?.done;
const levelOf = xp => [0,150,350,600,900,1250].filter(v => xp >= v).length - 1;
const LV = [0,150,350,600,900,1250];

const qOf = m => BC.Q.filter(q => q.m === m);
function mstate(n) {
  const M = MIS[n - 1], k = M.kind;
  const auto = qOf(n).filter(isAuto), structs = qOf(n).filter(q => !isAuto(q));
  let total = auto.length, answered = auto.filter(q => itemDone(q)).length, sc = auto.reduce((a, q) => a + itemScore(q), 0), extra = true, scoreN = auto.length;
  if (k === 'academy') { total += BC.subs.length; const r = BC.subs.filter(s => S.read[s.id]).length; answered += r; extra = r === BC.subs.length; }
  if (k === 'vocab') { const V = BC.vocab.length; const fl = BC.vocab.filter(v => S.fl[v.id]).length, vm = BC.vocab.filter(v => S.vm[v.id]?.ok).length;
    total += 2 * V; answered += fl + vm; sc += BC.vocab.filter(v => S.vm[v.id]?.f).length; scoreN += V; extra = fl === V && vm === V; }
  if (k === 'case') { const need = Math.min(3, structs.length), d = structs.filter(q => itemDone(q)).length; total += need; answered += Math.min(need, d); extra = d >= need; }
  if (k === 'boss') { const d = structs.filter(q => itemDone(q)).length; total += structs.length; answered += d; extra = d >= Math.min(1, structs.length); }
  if (k === 'mastery') { const r = S.mr; total = r ? r.ids.length : 10; answered = r ? r.ids.filter(id => QBY[id] && itemDone(QBY[id], 'r:' + id)).length : 0;
    sc = r ? r.ids.filter(id => QBY[id]).reduce((a, id) => a + itemScore(QBY[id], 'r:' + id), 0) : 0; scoreN = r ? r.ids.length : 10; }
  const score = scoreN ? sc / scoreN : 0;
  const allAns = k === 'mastery' ? !!(S.mr && answered === S.mr.ids.length) : auto.every(q => itemDone(q));
  return {total, answered, score, extra, allAns, unlocked: true, done: !!S.md[n], frac: S.md[n] ? 1 : Math.min(.99, total ? answered / total : 0)};
}
function checkMissions() {
  for (const m of MIS) {
    if (S.md[m.n]) continue;
    const s = mstate(m.n);
    if (s.unlocked && s.allAns && s.extra && s.score >= .7) {
      S.md[m.n] = {score: Math.round(s.score * 100), at: Date.now()};
      const x = m.kind === 'boss' ? 100 : 30, c = m.kind === 'boss' ? 50 : 20;
      addXP(x); S.coins += c; pend('mission ' + m.n + ' ' + S.md[m.n].score + '%');
      toast(t('mdoneT', {n: m.n, x, c}));
    }
  }
  if (mk('boss')) { const b = mstate(mk('boss').n); if (b.allAns) { const sc = Math.round(b.score * 100); if (!S.boss || sc > S.boss.score) S.boss = {score: sc, at: Date.now()}; } }
  checkAch();
}
function pct() { return Math.round(MIS.reduce((a, m) => a + mstate(m.n).frac, 0) / MIS.length * 100); }
const mdoneN = () => MIS.filter(m => S.md[m.n]).length;
function checkAch() {
  const vm = mk('vocab'), cm = mk('case'), bm = mk('boss');
  const A = {
    vocab: !!(vm && S.md[vm.n] && S.md[vm.n].score >= 90),
    analyst: BC.Q.filter(q => q.type === 'struct' && S.ans[q.id]?.done).length >= Math.min(10, BC.Q.filter(q => q.type === 'struct').length || 99),
    decision: !!BC.ceo && BC.Q.filter(q => q.game === 'ceo' && S.ans[q.id]?.f).length >= 5,
    case: !!(cm && S.md[cm.n]),
    perfect: Object.values(S.md).some(x => x && x.score === 100),
    master: mdoneN() === MIS.length && (!bm || (S.boss?.score || 0) >= 80)
  };
  for (const k of BC.P.ach) if (A[k] && !S.ach[k]) { S.ach[k] = Date.now(); toast(t('achT2', {a: achName(k)})); }
}
function subStats() {
  const out = {};
  for (const s of BC.subs) out[s.id] = {n:0, f:0, a:0, c:0};
  for (const [id, H] of Object.entries(S.h)) {
    let sub = QBY[id]?.sub; if (!sub && id.startsWith('vm-')) sub = VOC[id.slice(3)]?.sub;
    if (!sub || !out[sub]) continue;
    const ef = H.rf ?? H.f;
    if (ef !== null && ef !== undefined) { out[sub].n++; out[sub].f += ef; }
    out[sub].a += H.c + H.i; out[sub].c += H.c;
  }
  for (const s of Object.values(out)) s.acc = s.n ? s.f / s.n : null;
  return out;
}
function totals() {
  let a = 0, c = 0, i = 0, fn = 0, fs = 0, attempted = 0;
  for (const H of Object.values(S.h)) { c += H.c; i += H.i; if (H.a) attempted++; if (H.f !== null) { fn++; fs += H.f; } }
  const selfd = BC.Q.filter(q => q.type === 'struct' && S.ans[q.id]?.done).length;
  return {c, i, attempted: attempted + selfd, first: fn ? fs / fn : null, overall: c + i ? c / (c + i) : null, selfd};
}
function srcPerf(filter) { let n = 0, f = 0; for (const q of BC.Q) { const H = S.h[q.id]; if (H && H.f !== null && filter(q)) { n++; f += H.f; } } return n ? f / n : null; }
const isCase = q => q.game === 'ceo' || (q.act && BC.acts[q.act]?.title);
function weakList() { const ss = subStats(); return BC.subs.filter(s => ss[s.id].acc !== null && ss[s.id].acc < .7).sort((a, b) => ss[a.id].acc - ss[b.id].acc); }
function subjStats() {
  const tt = totals();
  const gq = BC.Q.filter(q => q.type !== 'struct'), sc = gq.length ? Math.round(gq.reduce((x, q) => x + ((S.h[q.id] && S.h[q.id].f) || 0), 0) / gq.length * 100) : 0;
  const U = window.UNITS && window.UNITS[BC.P.key]; let u = null, up = null;
  if (U) { const uq = U.branches.flatMap(b => b.q).concat(U.mock).map(id => QALL[id]).filter(q => q && q.type !== 'struct');
    /* the ESL unit test counts too: each reading/listening mark = one question */
    const uto = U.utOf || 0, utd = uto && S.utest && (S.utest.tries || S.utest.done), uts = utd ? (S.utest.best || S.utest.sc || 0) : 0, n = uq.length + uto;
    const mk = new Set(U.mock), fOf = q => (S.h[q.id] && S.h[q.id].f) || 0;
    const mPrac = uq.filter(q => mk.has(q.id)).reduce((x, q) => x + fOf(q), 0), mBest = (S.mock && S.mock.bestN) || 0;
    u = n ? Math.round((uq.filter(q => !mk.has(q.id)).reduce((x, q) => x + fOf(q), 0) + Math.max(mPrac, mBest) + uts) / n * 100) : 0;
    up = n ? Math.round((uq.filter(q => S.h[q.id] && S.h[q.id].f !== null && S.h[q.id].f !== undefined).length + (utd ? uto : 0)) / n * 100) : 0; }
  return {pct: pct(), missions: mdoneN(), of: MIS.length, boss: S.boss ? S.boss.score : null, acc: tt.first === null ? null : Math.round(tt.first * 100), sc, weak: weakList().slice(0, 3).map(s => s.id), upd: S.upd || Date.now(), u, up, ...(U ? (() => { try { return window.__uts ? window.__uts(BC.P.key) : {}; } catch (e) { console.warn("uts", e); return {}; } })() : {}), ut: S.utest && S.utest.tries ? Math.round((S.utest.best || 0) / (S.utest.of || 1) * 100) : null};
}
function boardRow() {
  R.stats[BC.P.key] = subjStats();
  const b = R.stats.business || {};
  return {name: R.name.slice(0, 60), pct: b.pct ?? 0, missions: b.missions ?? 0, boss: b.boss ?? null, acc: b.acc ?? null, weak: b.weak || [], subj: JSON.parse(JSON.stringify(R.stats)), upd: Date.now()};
}

/* ================= feedback ================= */
function toast(msg) { const b = $('#toastbox'); const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; b.innerHTML = ''; b.appendChild(d); clearTimeout(toast.tm); toast.tm = setTimeout(() => d.remove(), 3200); }
function flyXP(n, el) { const d = document.createElement('div'); d.className = 'xpfly'; d.textContent = '+' + n + ' XP'; const r = el?.getBoundingClientRect?.() || {left: innerWidth / 2, top: innerHeight / 2}; d.style.left = (r.left + 10) + 'px'; d.style.top = (r.top) + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 1200); }

/* ================= icons ================= */
const IC = {
 xp:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#E8B85C" stroke="#243B53" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#E8B85C" stroke="#243B53" stroke-width="1.5"/><text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="800" fill="#243B53" font-family="Nunito">B</text></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M6 21V4m0 1h11l-2 4 2 4H6" fill="#438C83" stroke="#243B53" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 tip:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#C77D63"/><path d="M12 6v8M12 17v1" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V5M16 20v-7M22 20H2" stroke="#243B53" stroke-width="2.2" stroke-linecap="round"/></svg>'
};
const G = { /* small glyphs, 24x24, drawn in navy on a cream badge */
 bulb:'<path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3zM9.5 20h5" fill="#E8B85C" stroke="#243B53" stroke-width="1.6"/>',
 sectors:'<path d="M3 20h18M5 20v-6l4-3v9M11 20V8h4v12M17 20v-9h3v9" fill="none" stroke="#243B53" stroke-width="1.8" stroke-linejoin="round"/>',
 growth:'<path d="M4 20V14M9 20V10M14 20V12M19 20V5M4 10l5-4 5 3 6-6" fill="none" stroke="#243B53" stroke-width="1.9" stroke-linecap="round"/>',
 handshake:'<path d="M2 12l4-4 4 2 3-2 3 2 4-2 2 4-6 5-3-2-3 2z" fill="#E8B85C" stroke="#243B53" stroke-width="1.5" stroke-linejoin="round"/>',
 target:'<circle cx="12" cy="12" r="8" fill="#fff" stroke="#243B53" stroke-width="1.8"/><circle cx="12" cy="12" r="4.5" fill="#C77D63"/><circle cx="12" cy="12" r="1.6" fill="#fff"/>',
 people:'<circle cx="8" cy="8" r="3" fill="#C77D63"/><circle cx="16" cy="8" r="3" fill="#438C83"/><path d="M2.5 19c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6M10.5 19c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6" fill="#E8B85C" stroke="#243B53" stroke-width="1.4"/>',
 org:'<rect x="9" y="3" width="6" height="5" rx="1" fill="#E8B85C" stroke="#243B53" stroke-width="1.4"/><rect x="2" y="15" width="6" height="5" rx="1" fill="#fff" stroke="#243B53" stroke-width="1.4"/><rect x="16" y="15" width="6" height="5" rx="1" fill="#fff" stroke="#243B53" stroke-width="1.4"/><path d="M12 8v4M5 15v-3h14v3" fill="none" stroke="#243B53" stroke-width="1.4"/>',
 badge:'<rect x="5" y="3" width="14" height="18" rx="2" fill="#fff" stroke="#243B53" stroke-width="1.6"/><circle cx="12" cy="10" r="3" fill="#438C83"/><path d="M8 17h8" stroke="#243B53" stroke-width="1.6"/>',
 chat:'<path d="M3 5h12v8H8l-4 3v-3H3zM11 15v2h6l3 2v-2h1V9h-3" fill="#fff" stroke="#243B53" stroke-width="1.5" stroke-linejoin="round"/>',
 cart:'<path d="M3 4h3l2 11h10l2-8H7" fill="none" stroke="#243B53" stroke-width="1.8" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.7" fill="#243B53"/><circle cx="17" cy="19" r="1.7" fill="#243B53"/>',
 search:'<circle cx="10" cy="10" r="6" fill="#fff" stroke="#243B53" stroke-width="2"/><path d="M15 15l5 5" stroke="#243B53" stroke-width="2.4" stroke-linecap="round"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z" fill="#E8B85C" stroke="#243B53" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.5" cy="8" r="1.6" fill="#243B53"/>',
 van:'<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z" fill="#fff" stroke="#243B53" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="17.5" r="1.8" fill="#243B53"/><circle cx="16.5" cy="17.5" r="1.8" fill="#243B53"/>',
 board:'<rect x="3" y="4" width="18" height="12" rx="1" fill="#fff" stroke="#243B53" stroke-width="1.6"/><path d="M6 13l3-4 3 2 4-4M8 20l4-4 4 4" fill="none" stroke="#243B53" stroke-width="1.5"/>',
 factory:'<path d="M3 20V10l5 3V10l5 3V6h3v14z" fill="#fff" stroke="#243B53" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 20V4h3v16" fill="#C77D63" stroke="#243B53" stroke-width="1.4"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2" fill="#fff" stroke="#243B53" stroke-width="1.6"/><rect x="8" y="6" width="8" height="3" fill="#438C83"/><path d="M8.5 13h1M12 13h1M15 13h1M8.5 17h1M12 17h1M15 17h1" stroke="#243B53" stroke-width="2" stroke-linecap="round"/>',
 medal:'<path d="M8 3l4 6 4-6" fill="none" stroke="#C77D63" stroke-width="2.2"/><circle cx="12" cy="15" r="6" fill="#E8B85C" stroke="#243B53" stroke-width="1.6"/><path d="M12 12v6" stroke="#243B53" stroke-width="1.6"/>',
 pin:'<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z" fill="#C77D63" stroke="#243B53" stroke-width="1.5"/><circle cx="12" cy="10" r="2.2" fill="#fff"/>',
 bank:'<path d="M3 9l9-5 9 5zM5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 19h18" fill="#E8B85C" stroke="#243B53" stroke-width="1.6" stroke-linejoin="round"/>',
 coins:'<ellipse cx="12" cy="7" rx="7" ry="3" fill="#E8B85C" stroke="#243B53" stroke-width="1.5"/><path d="M5 7v4c0 1.7 3 3 7 3s7-1.3 7-3V7M5 11v4c0 1.7 3 3 7 3s7-1.3 7-3v-4" fill="none" stroke="#243B53" stroke-width="1.5"/>',
 ledger:'<rect x="4" y="3" width="16" height="18" rx="2" fill="#fff" stroke="#243B53" stroke-width="1.6"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#243B53" stroke-width="1.6"/>',
 scale:'<path d="M12 4v16M6 20h12M4 8h16M4 8l-2 6h6zM20 8l-2 6h6z" fill="none" stroke="#243B53" stroke-width="1.6" stroke-linejoin="round"/>',
 chart:'<path d="M4 20V12M9 20V8M14 20v-5M19 20V4M2 20h20" stroke="#243B53" stroke-width="2.2" stroke-linecap="round"/>',
 hall:'<path d="M3 9l9-5 9 5M5 10h14v8H5zM9 18v-4h6v4M3 20h18" fill="#fff" stroke="#243B53" stroke-width="1.6" stroke-linejoin="round"/>',
 leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8" fill="#9cc7a6" stroke="#243B53" stroke-width="1.6"/>',
 globe:'<circle cx="12" cy="12" r="9" fill="#cfe5ee" stroke="#243B53" stroke-width="1.6"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="#243B53" stroke-width="1.3"/>',
 exam:'<rect x="5" y="3" width="14" height="18" rx="2" fill="#fff" stroke="#243B53" stroke-width="1.6"/><path d="M8 9l2 2 4-4M8 15h8" fill="none" stroke="#438C83" stroke-width="1.8"/>',
 book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" fill="#fff" stroke="#243B53" stroke-width="1.6"/><path d="M12 6v14" stroke="#243B53" stroke-width="1.4"/>',
 cards:'<rect x="3" y="6" width="12" height="14" rx="2" fill="#fff" stroke="#243B53" stroke-width="1.5"/><rect x="9" y="3" width="12" height="14" rx="2" fill="#E8B85C" stroke="#243B53" stroke-width="1.5"/><path d="M12 8h6M12 11h4" stroke="#243B53" stroke-width="1.4"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2" fill="#fff" stroke="#243B53" stroke-width="1.6"/><rect x="9" y="2.5" width="6" height="3.5" rx="1" fill="#C77D63" stroke="#243B53" stroke-width="1.2"/><path d="M8 11l2 2 4-4M8 17h8" fill="none" stroke="#243B53" stroke-width="1.6"/>',
 case:'<rect x="3" y="7" width="18" height="13" rx="2" fill="#C77D63" stroke="#243B53" stroke-width="1.6"/><path d="M9 7V5h6v2M3 12h18" fill="none" stroke="#243B53" stroke-width="1.6"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.5 4.5 3.5 4.5M17 6h3c0 3-1.5 4.5-3.5 4.5M12 14v3M8 20h8l-1-3H9z" fill="#E8B85C" stroke="#243B53" stroke-width="1.5" stroke-linejoin="round"/>',
 lock:'<rect x="6" y="11" width="12" height="9" rx="2" fill="#5d6b78"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#5d6b78" stroke-width="2.2"/>',
 clock:'<circle cx="12" cy="12" r="8.5" fill="#fff" stroke="#5d6b78" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="#5d6b78" stroke-width="2" stroke-linecap="round"/>',
 flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" fill="#fff" stroke="#243B53" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 15h10l2 3.5a1.5 1.5 0 0 1-1.3 2.2H6.3A1.5 1.5 0 0 1 5 18.5z" fill="#438C83"/><circle cx="11" cy="17.5" r="1" fill="#fff"/>',
 dice:'<rect x="3" y="3" width="18" height="18" rx="4" fill="#fff" stroke="#243B53" stroke-width="1.7"/><circle cx="8" cy="8" r="1.7" fill="#C77D63"/><circle cx="16" cy="8" r="1.7" fill="#C77D63"/><circle cx="12" cy="12" r="1.7" fill="#C77D63"/><circle cx="8" cy="16" r="1.7" fill="#C77D63"/><circle cx="16" cy="16" r="1.7" fill="#C77D63"/>',
 atom:'<circle cx="12" cy="12" r="2.2" fill="#C77D63"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#243B53" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#243B53" stroke-width="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#243B53" stroke-width="1.5" transform="rotate(-60 12 12)"/>',
 check:'<circle cx="12" cy="12" r="10" fill="#2f8a5b"/><path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
};
const glyph = (k, x, y, s = 24) => `<g transform="translate(${x},${y}) scale(${s / 24})">${G[k] || ''}</g>`;
const gsvg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${G[k]}</svg>`;

/* ================= header ================= */
function renderHeader() {
  document.documentElement.lang = L();
  $('.brand b').textContent = BC.P.brand.name; $('.brand small').textContent = BC.P.brand.sub; document.title = BC.P.brand.name + ' – Cambridge IGCSE'; document.body.dataset.theme = THEME(); document.body.classList.toggle('mono', !R.bi);
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === L()));
  $('#avatar').textContent = (R.name || '?').trim().charAt(0).toUpperCase() || '?';
  const p = pct(), lv = levelOf(S.xp);
  $('#stats').innerHTML = `<span title="${t('xp')}">${IC.xp}${S.xp} XP</span><span title="${t('coins')}">${IC.coin}${S.coins}</span>
   <span>${IC.flag}${mdoneN()}/${MIS.length} ${t('missions')}</span><span>${chL()} <span class="pbar"><i style="width:${p}%"></i></span> ${p}%</span>
   <span class="muted">${t('level')} ${lv + 1}: ${lvNames()[lv]}</span>`;
  const hh = $('header.top').offsetHeight; document.documentElement.style.setProperty('--hh', hh + 'px');
}

/* ================= city map ================= */
const SECCOL = {1:'#C77D63',2:'#438C83',3:'#E8B85C',4:'#5b7fa3',5:'#3a7a70',6:'#b06b52',7:'#243B53'};
const KIND = {bulb:'shop',cart:'shop',tag:'shop',search:'shop',sectors:'factory',factory:'factory',medal:'factory',calc:'factory',bank:'bank',coins:'bank',ledger:'bank',scale:'bank',hall:'bank',van:'warehouse',pin:'warehouse',globe:'warehouse'};
function wrap(s, n) { const w = s.split(' '); const out = ['']; for (const x of w) { if ((out[out.length - 1] + ' ' + x).trim().length > n && out[out.length - 1]) out.push(x); else out[out.length - 1] = (out[out.length - 1] + ' ' + x).trim(); } return out; }
function building(x, y, c, kind, col, big) {
  const w = big ? 112 : 96, h = big ? 78 : 62, l = x - w / 2, top = y - h;
  const dark = 'rgba(36,59,83,.18)';
  let roof = '', extra = '';
  if (kind === 'shop') roof = `<path d="M${l - 6} ${top} h${w + 12} l-6 14 h-${w} z" fill="${col}"/>` + [0,1,2,3,4,5].map(i => `<path d="M${l - 6 + i * (w + 12) / 6} ${top} h${(w + 12) / 12} l-1 14 h-${(w + 12) / 12 - 2} z" fill="#fff" opacity=".75"/>`).join('');
  else if (kind === 'factory') { roof = [0,1,2].map(i => `<path d="M${l + i * w / 3} ${top} l${w / 3} -14 v14 z" fill="${col}"/>`).join(''); extra = `<rect x="${l + w - 16}" y="${top - 30}" width="10" height="30" fill="#8a97a3"/><circle cx="${l + w - 11}" cy="${top - 36}" r="5" fill="#e6e1d5"/>`; }
  else if (kind === 'bank') roof = `<path d="M${l - 4} ${top} L${x} ${top - 20} L${l + w + 4} ${top} z" fill="${col}"/>` + [1,2,3,4].map(i => `<rect x="${l + i * w / 5 - 4}" y="${top + 6}" width="8" height="${h - 14}" fill="#fff" opacity=".8"/>`).join('');
  else if (kind === 'warehouse') roof = `<path d="M${l - 4} ${top + 2} Q${x} ${top - 20} ${l + w + 4} ${top + 2} z" fill="${col}"/>`;
  else roof = `<rect x="${l + 10}" y="${top - 22}" width="${w - 20}" height="24" rx="3" fill="${col}"/><rect x="${l + 14}" y="${top - 17}" width="${w - 28}" height="5" fill="#fff" opacity=".5"/>`;
  const win = kind === 'bank' ? '' : [0,1,2,3].map(i => [0,1].map(j => `<rect x="${l + 10 + i * (w - 20) / 4}" y="${top + 10 + j * 18}" width="${(w - 20) / 4 - 6}" height="11" rx="2" fill="#DCE9DF"/>`).join('')).join('');
  return `<ellipse cx="${x}" cy="${y + 2}" rx="${w / 2 + 10}" ry="8" fill="${dark}"/>${extra}
   <rect x="${l}" y="${top}" width="${w}" height="${h}" rx="6" fill="#fffaf0" stroke="#243B53" stroke-width="2"/>
   <rect x="${l + w - 14}" y="${top}" width="14" height="${h}" rx="4" fill="${dark}"/>${roof}${win}
   <rect x="${x - 9}" y="${y - 20}" width="18" height="20" rx="3" fill="${col}" stroke="#243B53" stroke-width="1.5"/>`;
}
function tree(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2" y="-4" width="4" height="12" fill="#8a6b4f"/><circle cx="0" cy="-12" r="11" fill="#7fb08a"/><circle cx="-6" cy="-6" r="7" fill="#6aa079"/><circle cx="6" cy="-7" r="7" fill="#8cc097"/></g>`; }
function car(x, y, col, flip) { return `<g transform="translate(${x},${y}) ${flip ? 'scale(-1,1)' : ''}"><rect x="-14" y="-8" width="28" height="10" rx="4" fill="${col}"/><path d="M-8 -8 l4 -6 h9 l4 6z" fill="${col}"/><rect x="-5" y="-13" width="5" height="4" fill="#DCE9DF"/><circle cx="-8" cy="3" r="3.2" fill="#243B53"/><circle cx="8" cy="3" r="3.2" fill="#243B53"/></g>`; }
function deco(i, x, y) {
  const ox = x < 200 ? 330 : 70, k = i % 5;
  if (k === 0) return tree(ox - 20, y - 10) + tree(ox + 18, y + 6, .8);
  if (k === 1) return `<g transform="translate(${ox},${y - 30})"><rect x="-26" y="0" width="52" height="34" rx="3" fill="#fff" stroke="#243B53" stroke-width="1.5"/><path d="M-20 26l10-10 8 6 14-14" fill="none" stroke="#438C83" stroke-width="3" stroke-linecap="round"/><rect x="-2" y="34" width="4" height="22" fill="#8a97a3"/></g>`;
  if (k === 2) return car(ox, y + 18, '#C77D63', x < 200) + tree(ox + 30, y - 18, .7);
  if (k === 3) return `<g transform="translate(${ox},${y - 6})"><circle r="10" fill="#E8B85C" stroke="#243B53" stroke-width="1.5"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#243B53">$</text><circle cx="16" cy="10" r="8" fill="#E8B85C" stroke="#243B53" stroke-width="1.5"/></g>` + tree(ox - 26, y + 10, .75);
  return `<g transform="translate(${ox - 16},${y - 14})"><rect width="30" height="24" rx="3" fill="#d8a77f" stroke="#243B53" stroke-width="1.4"/><path d="M0 8h30M15 0v8" stroke="#243B53" stroke-width="1.2"/></g>` + tree(ox + 26, y + 4, .8);
}
function secSign(sec, x, y) {
  const lines = wrap(tx(sec), 18).slice(0, 3), h = 26 + lines.length * 14;
  return `<g transform="translate(${x},${y - 46})"><rect x="-3" y="${h - 6}" width="6" height="40" fill="#8a97a3"/>
   <rect x="-66" y="0" width="132" height="${h}" rx="9" fill="${SECCOL[sec.n]}" stroke="#243B53" stroke-width="1.5"/>
   <text y="16" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="10.5" fill="#fff" letter-spacing=".5">${esc(tx(BC.P.sectionWord)).toUpperCase()} ${sec.n}</text>
   ${lines.map((l, j) => `<text y="${31 + j * 14}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="11.5" fill="#fff">${esc(l)}</text>`).join('')}</g>`;
}
/* ================= subject themes: city · forest · sky ================= */
const THEME = () => (BC.P && BC.P.theme) || 'city';
function pine(x, y, s = 1, c = '#4f8a5f') { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2" y="0" width="4" height="9" fill="#7a5a3f"/><path d="M0 -30 L12 -10 H6 L15 2 H-15 L-6 -10 H-12 Z" fill="${c}"/><path d="M0 -30 L12 -10 H6 L15 2 H0 Z" fill="rgba(0,0,0,.12)"/></g>`; }
function rock(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14 4 Q-12 -9 -2 -10 Q10 -11 14 4 Z" fill="#a9b2a8" stroke="#5c6b62" stroke-width="1.3"/><path d="M-6 -6 q4 -3 9 -1" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/></g>`; }
function mush(x, y, s = 1, c = '#C77D63') { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-3" y="-6" width="6" height="10" rx="2" fill="#f6eedc" stroke="#5c4a3a" stroke-width="1"/><path d="M-11 -5 Q0 -20 11 -5 Z" fill="${c}" stroke="#5c4a3a" stroke-width="1.2"/><circle cx="-4" cy="-10" r="1.8" fill="#fff"/><circle cx="4" cy="-8" r="1.5" fill="#fff"/></g>`; }
function flower(x, y, c = '#E8B85C') { return `<g transform="translate(${x},${y})"><path d="M0 0 v8" stroke="#4f8a5f" stroke-width="1.5"/>${[0,72,144,216,288].map(a => `<circle cx="${Math.cos(a * Math.PI / 180) * 3.6}" cy="${Math.sin(a * Math.PI / 180) * 3.6}" r="2.8" fill="${c}"/>`).join('')}<circle r="2" fill="#fff6d6"/></g>`; }
function puff(x, y, s = 1, o = 1) { return `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="0" rx="30" ry="12" fill="#fff"/><circle cx="-12" cy="-7" r="11" fill="#fff"/><circle cx="6" cy="-11" r="14" fill="#fff"/><circle cx="20" cy="-4" r="9" fill="#fff"/></g>`; }
function bird(x, y, s = 1) { return `<path transform="translate(${x},${y}) scale(${s})" d="M-8 0 q4 -6 8 0 q4 -6 8 0" fill="none" stroke="#3d5a73" stroke-width="2" stroke-linecap="round"/>`; }
function balloon(x, y, c = '#C77D63') { return `<g transform="translate(${x},${y})"><path d="M0 -26 C16 -26 18 -8 6 4 L-6 4 C-18 -8 -16 -26 0 -26 Z" fill="${c}" stroke="#243B53" stroke-width="1.4"/><path d="M0 -26 C6 -18 6 -4 2 4 M0 -26 C-6 -18 -6 -4 -2 4" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/><path d="M-5 4 L-4 12 M5 4 L4 12" stroke="#5c4a3a" stroke-width="1"/><rect x="-5" y="12" width="10" height="7" rx="1.5" fill="#b07a4f" stroke="#5c4a3a" stroke-width="1"/></g>`; }
function leafBoat() { return `<g><path d="M-16 0 Q0 -10 16 0 Q0 7 -16 0 Z" fill="#7fb08a" stroke="#2f5d43" stroke-width="1.3"/><path d="M-12 0 H12" stroke="#2f5d43" stroke-width="1"/><path d="M0 -1 V-16 L9 -6 Z" fill="#fff8e6" stroke="#5c4a3a" stroke-width="1"/></g>`; }
function wave(x, y, s = 1) { return `<path transform="translate(${x},${y}) scale(${s})" d="M-14 0 q3.5 -5 7 0 t7 0 t7 0 t7 0" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`; }
function fish(x, y, c = '#E8B85C', f) { return `<g transform="translate(${x},${y}) ${f ? 'scale(-1,1)' : ''}"><path d="M-10 0 Q0 -8 10 0 Q0 8 -10 0 Z" fill="${c}" stroke="#24405E" stroke-width="1"/><path d="M10 0 l6 -5 v10 z" fill="${c}" stroke="#24405E" stroke-width="1"/><circle cx="-5" cy="-1" r="1.2" fill="#24405E"/></g>`; }
function sailboat(c = '#C77D63') { return `<g><path d="M-14 0 H14 L9 7 H-9 Z" fill="#8a5a3f" stroke="#24405E" stroke-width="1.2"/><path d="M0 0 V-22" stroke="#24405E" stroke-width="1.4"/><path d="M1 -21 L13 -3 H1 Z" fill="#fff" stroke="#24405E" stroke-width="1"/><path d="M-1 -18 L-10 -3 H-1 Z" fill="${c}" stroke="#24405E" stroke-width="1"/></g>`; }
function palm(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q2 -14 -2 -26" stroke="#8a6a4f" stroke-width="3" fill="none"/>${[[-14, -22], [12, -24], [-10, -32], [10, -32]].map(([a, b]) => `<path d="M-2 -26 Q${a / 2} ${b - 6} ${a} ${b}" stroke="#4f8a5f" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</g>`; }
/* sea node: small island with a lighthouse / hut */
function islet(x, y, col, big) {
  const s = big ? 1.15 : 1;
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="4" rx="66" ry="14" fill="#7fc3dc" opacity=".6"/>
   <path d="M-56 2 Q-40 -18 0 -20 Q40 -18 56 2 Q30 10 0 10 Q-30 10 -56 2 Z" fill="#f1dca7" stroke="#b8975a" stroke-width="2"/>
   <path d="M-40 -8 Q-20 -22 10 -20 Q30 -18 42 -8 Q10 -12 -40 -8 Z" fill="#8cc097"/>
   ${palm(-36, -10, .8)}
   <path d="M-2 -18 L2 -70 H22 L26 -18 Z" fill="#fffaf0" stroke="#24405E" stroke-width="2"/>
   <path d="M0 -34 H24 M1 -50 H25" stroke="${col}" stroke-width="7"/>
   <rect x="2" y="-82" width="20" height="12" rx="2" fill="#ffe7a3" stroke="#24405E" stroke-width="1.6"/>
   <path d="M0 -82 L12 -94 L24 -82 Z" fill="${col}" stroke="#24405E" stroke-width="1.6"/>
   <rect x="8" y="-30" width="8" height="12" rx="2" fill="#24405E"/>
   ${wave(-44, 12, .8)}${wave(40, 14, .8)}</g>`;
}
/* forest node: a cabin under a big tree */
function cabin(x, y, col, big) {
  const s = big ? 1.15 : 1;
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="2" rx="58" ry="8" fill="rgba(30,60,40,.2)"/>
   <rect x="22" y="-70" width="8" height="70" fill="#7a5a3f"/>
   <circle cx="26" cy="-84" r="28" fill="#5e9b6c"/><circle cx="8" cy="-74" r="18" fill="#4f8a5f"/><circle cx="44" cy="-70" r="17" fill="#6eab7b"/>
   <rect x="-42" y="-44" width="60" height="44" rx="3" fill="#c99a6b" stroke="#4a3527" stroke-width="2"/>
   ${[-36,-28,-20,-12].map(yy => `<path d="M-42 ${yy} h60" stroke="#a87a50" stroke-width="1.4"/>`).join('')}
   <path d="M-50 -42 L-12 -66 L26 -42 Z" fill="${col}" stroke="#4a3527" stroke-width="2" stroke-linejoin="round"/>
   <rect x="-20" y="-24" width="14" height="24" rx="2" fill="#6b4a33" stroke="#4a3527" stroke-width="1.3"/>
   <rect x="2" y="-34" width="11" height="11" rx="1.5" fill="#fff3c4" stroke="#4a3527" stroke-width="1.3"/>
   <rect x="-37" y="-34" width="11" height="11" rx="1.5" fill="#fff3c4" stroke="#4a3527" stroke-width="1.3"/></g>`;
}
/* sky node: floating garden island */
function island(x, y, col, big) {
  const s = big ? 1.15 : 1;
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-56 -8 Q-50 30 -10 46 Q0 52 10 44 Q48 28 56 -8 Z" fill="#b08a6a" stroke="#6b4f3a" stroke-width="2"/>
   <path d="M-30 10 q10 8 20 4 M8 24 q10 -2 16 -10" stroke="#8a6a4f" stroke-width="2" fill="none"/>
   <ellipse cx="0" cy="-8" rx="58" ry="12" fill="#8cc097" stroke="#4f8a5f" stroke-width="2"/>
   <path d="M-34 -20 h36 v-26 h-36 z" fill="#fffaf0" stroke="#243B53" stroke-width="1.8"/>
   <path d="M-38 -46 Q-16 -66 6 -46 Z" fill="${col}" stroke="#243B53" stroke-width="1.8"/>
   <rect x="-21" y="-34" width="10" height="14" rx="2" fill="${col}" stroke="#243B53" stroke-width="1.2"/>
   <path d="M-6 -40 h6 v6 h-6z" fill="#cfe6f7" stroke="#243B53" stroke-width="1"/>
   <path d="M16 -14 Q30 -38 44 -14" fill="none" stroke="#4f8a5f" stroke-width="3"/>
   ${flower(22, -22, '#E8B85C')}${flower(34, -26, '#C77D63')}${flower(44, -18, '#fff')}${flower(-46, -16, '#E8B85C')}
   <path d="M-8 46 q-2 10 3 16 M12 42 q4 9 0 15" stroke="#6eab7b" stroke-width="2" fill="none"/></g>`;
}
function thDeco(i, x, y) {
  const th = THEME(); if (th === 'city') return deco(i, x, y);
  const ox = x < 200 ? 330 : 70, k = i % 5;
  if (th === 'forest') {
    if (k === 0) return pine(ox - 18, y - 4) + pine(ox + 14, y + 8, .8, '#3f7a52') + mush(ox + 2, y + 22, .8);
    if (k === 1) return rock(ox - 10, y + 6) + rock(ox + 14, y + 14, .7) + flower(ox - 26, y - 10, '#E8B85C') + flower(ox + 24, y - 14, '#fff');
    if (k === 2) return pine(ox, y - 6, 1.1, '#5e9b6c') + mush(ox - 22, y + 14, .9, '#E8B85C') + mush(ox + 20, y + 16, .7);
    if (k === 3) return `<g transform="translate(${ox},${y - 10})"><ellipse rx="22" ry="8" fill="#9ccfdb" stroke="#4d8ea3" stroke-width="1.3"/><path d="M-6 -2 q6 -5 12 0" stroke="#fff" stroke-width="1.5" fill="none"/></g>` + pine(ox + 28, y + 10, .7) + flower(ox - 26, y + 8, '#C77D63');
    return pine(ox - 20, y, .9, '#3f7a52') + pine(ox + 6, y - 14, 1) + pine(ox + 26, y + 6, .75, '#5e9b6c');
  }
  if (th === 'sea') {
    if (k === 0) return fish(ox - 14, y - 6) + fish(ox + 16, y + 10, '#C77D63', 1) + wave(ox, y + 26);
    if (k === 1) return `<g transform="translate(${ox},${y + 6})">${sailboat('#438C83')}</g>` + bird(ox + 20, y - 30, .8) + wave(ox - 20, y + 20);
    if (k === 2) return `<g transform="translate(${ox},${y})"><ellipse rx="26" ry="8" fill="#f1dca7" stroke="#b8975a" stroke-width="1.4"/></g>` + palm(ox + 4, y - 2, .9) + wave(ox - 24, y + 18);
    if (k === 3) return `<g transform="translate(${ox},${y - 4})"><path d="M-6 10 V-6 H6 V10 Z" fill="#C77D63" stroke="#24405E" stroke-width="1.2"/><path d="M-8 -6 H8 L0 -16 Z" fill="#fff" stroke="#24405E" stroke-width="1.2"/><path d="M-6 2 H6" stroke="#fff" stroke-width="3"/></g>` + wave(ox + 20, y + 12) + fish(ox - 22, y + 18, '#9b7fd1');
    return wave(ox - 10, y - 10) + wave(ox + 14, y + 6) + bird(ox, y - 36, .9) + bird(ox + 18, y - 28, .7);
  }
  if (k === 0) return puff(ox, y - 16, .9) + bird(ox + 22, y - 44, .9) + bird(ox + 38, y - 36, .7);
  if (k === 1) return balloon(ox, y - 10, '#E8B85C') + puff(ox + 14, y + 26, .6, .9);
  if (k === 2) return puff(ox - 8, y + 4, 1.1) + `<g transform="translate(${ox + 18},${y - 34})"><path d="M0 -10 L9 0 L0 12 L-9 0 Z" fill="#C77D63" stroke="#243B53" stroke-width="1.2"/><path d="M0 12 q6 10 -2 18 q-6 6 2 14" stroke="#243B53" stroke-width="1" fill="none"/></g>`;
  if (k === 3) return balloon(ox - 6, y - 16, '#438C83') + bird(ox + 26, y + 10, .8);
  return puff(ox, y - 6, .8) + puff(ox - 18, y + 22, .55, .85) + bird(ox - 20, y - 36, .8);
}
function thSign(sec, x, y) {
  const th = THEME(); if (th === 'city') return secSign(sec, x, y);
  const lines = wrap(tx(sec), 18).slice(0, 3), h = 26 + lines.length * 14;
  const word = `<text y="${th === 'sea' ? 20 : 16}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="10.5" fill="${th === 'sky' || th === 'sea' ? '#3d5a73' : '#fff'}" letter-spacing=".5">${esc(tx(BC.P.sectionWord)).toUpperCase()} ${sec.n}</text>`;
  const txt = lines.map((l, j) => `<text y="${31 + j * 14}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="11.5" fill="${th === 'sky' || th === 'sea' ? '#243B53' : '#fff'}">${esc(l)}</text>`).join('');
  if (th === 'forest') return `<g transform="translate(${x},${y - 46})"><rect x="-3" y="${h - 6}" width="7" height="40" fill="#6b4a33"/>
   <path d="M-66 2 L60 0 L70 ${h / 2} L60 ${h} L-66 ${h - 2} Z" fill="#a8754c" stroke="#4a3527" stroke-width="1.6"/><path d="M-60 ${h / 3} h110 M-60 ${2 * h / 3} h112" stroke="#8f6140" stroke-width="1"/>${word}${txt}</g>`;
  if (th === 'sea') return `<g transform="translate(${x},${y - 46})"><rect x="-3" y="${h - 6}" width="6" height="40" fill="#8a5a3f"/><path d="M-64 0 H64 V${h} H-64 Z" fill="#fffaf0" stroke="${SECCOL[sec.n]}" stroke-width="3" rx="6"/><path d="M-64 6 H64" stroke="${SECCOL[sec.n]}" stroke-width="5"/>${word.replace('#3d5a73', '#24405E')}${txt}</g>`;
  return `<g transform="translate(${x},${y - 46})">${puff(0, h - 2, 2.4, .95)}<rect x="-62" y="0" width="124" height="${h}" rx="${h / 2}" fill="#fff" stroke="${SECCOL[sec.n]}" stroke-width="2.5"/>${word}${txt}</g>`;
}
function thNode(x, y, c, kind, col, big) {
  const th = THEME();
  return th === 'sea' ? islet(x, y - 6, col, big) : th === 'forest' ? cabin(x, y, col, big) : th === 'sky' ? island(x, y - 14, col, big) : building(x, y, c, kind, col, big);
}
Object.defineProperty(IC, 'coin', {get() { const th = THEME(); const inner = th === 'sea' ? '<path d="M12 6 Q18 8 17 14 Q12 18 7 14 Q6 8 12 6 Z" fill="#fff3e0" stroke="#243B53" stroke-width=".8"/><path d="M12 7 V16 M9 8 L10 16 M15 8 L14 16" stroke="#C77D63" stroke-width=".8"/>' : th === 'forest' ? '<path d="M12 6 Q18 9 15 16 Q11 18 8 14 Q7 9 12 6 Z" fill="#4f8a5f"/><path d="M9 16 L14 9" stroke="#fff" stroke-width="1"/>' : th === 'sky' ? '<path d="M12 6.5l1.7 3.6 3.9.4-2.9 2.6.8 3.9L12 15l-3.5 2 .8-3.9-2.9-2.6 3.9-.4z" fill="#fff8e0" stroke="#243B53" stroke-width=".8"/>' : '<text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="800" fill="#243B53" font-family="Nunito">B</text>';
  return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#E8B85C" stroke="#243B53" stroke-width="1.5"/>${inner}</svg>`; }});
let GID = 0;
function thGround(W, H, d, rx = 0) {
  const th = THEME(), gid = 'g' + (++GID);
  if (th === 'forest') return `<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#cfe5c6"/><stop offset="1" stop-color="#b9d8ae"/></linearGradient></defs>
   <rect width="${W}" height="${H}" rx="${rx}" fill="url(#${gid})"/>
   <path d="${d}" fill="none" stroke="#a5c9a0" stroke-width="58" stroke-linecap="round"/>
   <path d="${d}" fill="none" stroke="#6fb3c9" stroke-width="40" stroke-linecap="round"/>
   <path d="${d}" fill="none" stroke="#9fd3e2" stroke-width="28" stroke-linecap="round"/>
   <path d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 18" opacity=".85"><animate attributeName="stroke-dashoffset" from="0" to="-44" dur="2.5s" repeatCount="indefinite"/></path>`;
  if (th === 'sea') return `<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a9dcef"/><stop offset=".6" stop-color="#8fd0e8"/><stop offset="1" stop-color="#7cc3df"/></linearGradient></defs>
   <rect width="${W}" height="${H}" rx="${rx}" fill="url(#${gid})"/>
   <path d="${d}" fill="none" stroke="#bfe8f5" stroke-width="34" stroke-linecap="round" opacity=".7"/>
   <path d="${d}" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="1 12" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="0" to="-26" dur="2s" repeatCount="indefinite"/></path>`;
  if (th === 'sky') return `<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#bfe0f5"/><stop offset=".5" stop-color="#dcefff"/><stop offset="1" stop-color="#f3e9f7"/></linearGradient></defs>
   <rect width="${W}" height="${H}" rx="${rx}" fill="url(#${gid})"/>
   <circle cx="${W - 46}" cy="46" r="24" fill="#ffe7a3"/><circle cx="${W - 46}" cy="46" r="34" fill="#ffe7a3" opacity=".35"/>
   <path d="${d}" fill="none" stroke="#ffffff" stroke-width="44" stroke-linecap="round" opacity=".75"/>
   <path d="${d}" fill="none" stroke="#ffffff" stroke-width="30" stroke-linecap="round"/>
   <path d="${d}" fill="none" stroke="#f2c9d6" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>`;
  return `<rect width="${W}" height="${H}" rx="${rx}" fill="#e7efe7"/>
   <path d="${d}" fill="none" stroke="#b8c4cc" stroke-width="40" stroke-linecap="round"/>
   <path d="${d}" fill="none" stroke="#cdd6dc" stroke-width="32" stroke-linecap="round"/>
   <path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 12"/>`;
}
function thMover(d) {
  const th = THEME();
  const g = th === 'sea' ? sailboat('#C77D63') : th === 'forest' ? leafBoat() : th === 'sky' ? `<g transform="rotate(90)">${balloon(0, 0, '#C77D63')}</g>` : car(0, 0, '#438C83');
  return `<g>${g}<animateMotion dur="${th === 'forest' ? 110 : 80}s" repeatCount="indefinite" rotate="${th === 'sky' || th === 'sea' ? '0' : 'auto'}" path="${d}"/></g>`;
}
function thSide(i, y) {
  const th = THEME();
  if (th === 'forest') return i % 2 ? pine(60, y - 2, .8) + pine(34, y + 16, .6, '#3f7a52') : pine(345, y, .8) + mush(370, y + 18, .7);
  if (th === 'sea') return i % 2 ? wave(52, y) + fish(40, y + 20, '#E8B85C') : wave(350, y + 4) + `<g transform="translate(360,${y - 20})">${sailboat('#438C83')}</g>`;
  if (th === 'sky') return i % 2 ? puff(52, y, .7) + bird(36, y - 30, .7) : puff(350, y + 4, .7) + bird(366, y - 26, .7);
  return i % 2 ? tree(60, y - 6, .8) + tree(36, y + 14, .6) : tree(345, y - 4, .8) + tree(368, y + 16, .6);
}
const THWELCOME = {city: ['Welcome to Business City', 'Chào mừng đến Business City'], forest: ['Welcome to Science Forest', 'Chào mừng đến Khu rừng Khoa học'], sky: ['Welcome to Sky Garden', 'Chào mừng đến Khu vườn trên mây'], sea: ['Welcome to English Islands', 'Chào mừng đến Quần đảo Tiếng Anh']};

function renderCity() {
  const W = 400, step = 160, y0 = 200, N = BC.chapters.length, H = y0 + (N - 1) * step + 120;
  const P = BC.chapters.map((c, i) => ({x: i % 2 ? 292 : 108, y: y0 + i * step}));
  let d = `M200 70 C200 130 ${P[0].x} ${P[0].y - 80} ${P[0].x} ${P[0].y}`;
  for (let i = 1; i < N; i++) d += ` C${P[i - 1].x} ${P[i - 1].y + 85} ${P[i].x} ${P[i].y - 85} ${P[i].x} ${P[i].y}`;
  const firsts = Object.fromEntries(BC.sections.map(sc => [sc.ch[0] - 1, sc]));
  const th = THEME(), wl = THWELCOME[th] || THWELCOME.city, hc = th === 'forest' ? '#2f5d43' : th === 'sky' ? '#3d6a8f' : th === 'sea' ? '#1f5f7a' : '#243B53';
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(BC.P.brand.name)} map"><defs><filter id="gray"><feColorMatrix type="saturate" values="0.15"/></filter></defs>
   ${thGround(W, H, d)}
   ${th === 'sky' ? puff(70, 120, .8, .9) + puff(330, 330, .6, .8) : th === 'sea' ? wave(60, 110) + wave(340, 300) + fish(330, 120, '#E8B85C', 1) : ''}
   <g transform="translate(200,40)"><rect x="-122" y="-22" width="244" height="40" rx="${th === 'sky' ? 20 : 12}" fill="${hc}"/><text y="5" text-anchor="middle" fill="#F8F5EC" font-family="Fredoka" font-size="17">${L() === 'vi' ? wl[1] : wl[0]}</text></g>`;
  BC.chapters.forEach((c, i) => { const ox = P[i].x < 200 ? 322 : 78; s += firsts[i] ? thSign(firsts[i], ox, P[i].y) : thDeco(i, P[i].x, P[i].y); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) s += thMover(d);
  BC.chapters.forEach((c, i) => {
    const {x, y} = P[i], sec = BC.sections.find(z => z.ch.includes(c.n)).n, col = SECCOL[sec];
    const st = c.status, big = st === 'open';
    const filt = st === 'closed' ? 'filter="url(#gray)" opacity=".8"' : st === 'soon' ? 'filter="url(#gray)" opacity=".55"' : '';
    let title = wrap(tx(c), 23); if (title.length > 3) { title = title.slice(0, 3); title[2] += '…'; }
    const sh = 16 + title.length * 14;
    const label = st === 'open' ? t('open') : st === 'closed' ? t('closed') : t('soon');
    s += `<g class="node" data-ch="${i}" tabindex="0" role="button" aria-label="Chapter ${c.code || c.n}: ${esc(c.en)} – ${esc(label)}" ${st === 'open' && (!c.pack || c.pack === BC.P.key) ? 'id="ch6node"' : ''}>
     <g ${filt}>${thNode(x, y - 4, c, c.n === 6 ? 'tower' : (KIND[c.icon] || 'tower'), col, big)}
      <circle cx="${x + (big ? 48 : 40)}" cy="${y - (big ? 84 : 70)}" r="${big ? 17 : 14}" fill="#F8F5EC" stroke="#243B53" stroke-width="1.6"/>${glyph(c.icon, x + (big ? 48 : 40) - (big ? 12 : 10), y - (big ? 84 : 70) - (big ? 12 : 10), big ? 24 : 20)}</g>
     <g class="sign"><rect x="${x - 80}" y="${y + 6}" width="160" height="${sh}" rx="9" fill="#fff" stroke="${big ? '#438C83' : '#c9c2b0'}" stroke-width="${big ? 3 : 1.5}"/>
      ${title.map((l, j) => `<text x="${x}" y="${y + 21 + j * 14}" text-anchor="middle" font-family="Nunito" font-weight="${j ? 700 : 800}" font-size="11.5" fill="#243B53">${j ? '' : (c.code || c.n) + ' · '}${esc(l)}</text>`).join('')}</g>
     <g transform="translate(${x},${y + sh + 18})"><rect x="-42" y="-10" width="84" height="20" rx="10" fill="${big ? '#438C83' : st === 'closed' ? '#8a97a3' : '#e6dfcf'}"/>
      ${!big ? glyph(st === 'closed' ? 'lock' : 'clock', -38, -8, 16) : ''}
      <text x="${big ? 0 : 7}" y="4" text-anchor="middle" font-size="11" font-weight="800" fill="${st === 'soon' ? '#5d6b78' : '#fff'}" font-family="Nunito">${esc(label)}</text></g>
     ${big && (!c.pack || c.pack === BC.P.key) ? `<g class="here"><g transform="translate(${x - 62},${y - 152})"><rect width="124" height="28" rx="14" fill="#E8B85C" stroke="#243B53" stroke-width="2"/><text x="62" y="19" text-anchor="middle" font-family="Fredoka" font-size="15" fill="#243B53">${esc(t('here'))}</text><path d="M56 28l6 9 6-9" fill="#E8B85C" stroke="#243B53" stroke-width="2" stroke-linejoin="round"/></g></g>` : ''}
    </g>`;
  });
  s += `</svg>`;
  const c6 = BC.chapters.find(c => c.status === 'open' && (!c.pack || c.pack === BC.P.key)), p = pct();
  const others = BC.P.group ? BC.chapters.filter(c => c.status === 'open' && c.pack && c.pack !== BC.P.key && PACKS[c.pack]) : [];
  s += `<div class="dock"><div><b>${chL()}: ${esc(tx(c6))}</b><div class="row"><span class="pbar" style="width:110px"><i style="width:${p}%"></i></span> ${p}% · ${mdoneN()}/${MIS.length} ${t('tasks')}</div></div>
    <button class="btn gold" data-go="chapter-6">${p > 0 ? t('cont') : t('start')}</button>
    ${others.map(c => { const q = (R.stats[c.pack] || {}).pct || 0; return `<div class="dock2"><b>${esc(tx(PACKS[c.pack].c6.label))}: ${esc(tx(c))}</b> <span class="muted">${q}%</span> <button class="btn sm ghost" data-ch="${BC.chapters.indexOf(c)}">${L() === 'vi' ? 'Chuyển sang' : 'Switch'} →</button></div>`; }).join('')}</div>
`;
  $('#citymap').innerHTML = s;
  const dl = new Date(DEADLINE + 'T23:59:59+07:00'), days = Math.ceil((dl - Date.now()) / 86400000);
  const prog = TAB_KEYS.map(k => { const v = grpPct(R.stats, k, pct()); return `<span class="${v >= 100 ? 'ok' : ''}">${esc(tx(PACKS[k].groupName || PACKS[k].subject))} ${v}%</span>`; }).join('');
  const dlTxt = L() === 'vi' ? `Hạn hoàn thành cả ${TAB_KEYS.length} môn: <b>04/01/2027</b> · ${days > 0 ? 'còn ' + days + ' ngày' : 'đã hết hạn'}` : `Finish all ${TAB_KEYS.length} subjects by <b>4 January 2027</b> · ${days > 0 ? days + ' days left' : 'deadline passed'}`;
  $('#v-city .hero').innerHTML = `<h1>${esc(BC.P.brand.name)}</h1><p>${esc(BC.P.slogan || 'Learn. Build Your Future.')}</p><div class="deadline ${days <= 7 ? 'soon' : ''}">⏰ ${dlTxt}<div class="dlprog">${prog}</div>${GAS ? `<button class="btn sm gold" data-modal="board" style="margin-top:8px">🏆 ${L() === 'vi' ? 'Xem bảng xếp hạng' : 'See the leaderboard'}</button>` : ''}</div><div class="subjtabs" role="group" aria-label="Subject">${TAB_KEYS.map(k => `<button data-subj="${k}" aria-pressed="${tabOn(k)}">${gsvg(PACKS[k].icon || 'book', 'sico')}${esc(tx(PACKS[k].groupName || PACKS[k].subject))}</button>`).join('')}</div>`;
}

/* ================= chapter 6 mission street ================= */
function ring(p) { const r = 30, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 74 74" aria-label="${p}%"><circle cx="37" cy="37" r="${r}" fill="#fff" stroke="#e8e2d2" stroke-width="9"/><circle cx="37" cy="37" r="${r}" fill="none" stroke="#438C83" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c * p / 100} ${c}" transform="rotate(-90 37 37)"/><text x="37" y="43" text-anchor="middle" font-family="Fredoka" font-size="18" fill="#243B53">${p}%</text></svg>`; }
function nextMission() { for (const m of MIS) if (!S.md[m.n]) return m; return MIS[MIS.length - 1]; }
const BLDS = [{k:'shop',c:10},{k:'retail',c:30},{k:'office',c:60},{k:'warehouse',c:100},{k:'factory',c:150},{k:'hq',c:220}];
function skyline() {
  const w = 360, h = 130, th = THEME();
  if (th !== 'city') {
    let s = `<svg class="skyline" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t('tycoon')}" style="background:${th === 'forest' ? 'linear-gradient(#e3f0dc,#f4f8ef)' : th === 'sea' ? 'linear-gradient(#cdeef8,#e9f8fc)' : 'linear-gradient(#d6ebfa,#f3f8fd)'}"><rect y="${h - 18}" width="${w}" height="18" fill="${th === 'forest' ? '#9cc68f' : th === 'sea' ? '#7cc3df' : '#fff'}"/>`;
    BLDS.forEach((b, i) => { const own = S.own.includes(b.k), x = 37 + i * 58, sc = .7 + i * .22, by = h - 18;
      if (!own) { s += `<circle cx="${x}" cy="${by - 14}" r="12" fill="none" stroke="#a9b3bb" stroke-width="1.5" stroke-dasharray="4 4"/>`; return; }
      if (th === 'sea') { s += i < 2 ? `<ellipse cx="${x}" cy="${by - 2}" rx="${16 + i * 4}" ry="5" fill="#f1dca7" stroke="#b8975a"/>` + (i ? palm(x, by - 4, .8) : '') : i === 2 ? `<path d="M${x - 14} ${by} V${by - 16} H${x + 14} V${by} Z M${x - 17} ${by - 16} L${x} ${by - 28} L${x + 17} ${by - 16} Z" fill="#C77D63" stroke="#24405E"/>` : i === 3 ? `<path d="M${x - 22} ${by - 8} H${x + 22} M${x - 18} ${by - 8} V${by} M${x} ${by - 8} V${by} M${x + 18} ${by - 8} V${by}" stroke="#8a5a3f" stroke-width="3"/>` : i === 4 ? `<g transform="translate(${x},${by - 6})">${sailboat('#438C83')}</g>` : `<g transform="translate(${x - 12},${by + 2}) scale(.75)"><path d="M-2 0 L2 -70 H22 L26 0 Z" fill="#fffaf0" stroke="#24405E" stroke-width="2"/><path d="M0 -24 H24 M1 -46 H25" stroke="#C77D63" stroke-width="7"/><rect x="2" y="-82" width="20" height="12" fill="#ffe7a3" stroke="#24405E"/><path d="M0 -82 L12 -94 L24 -82 Z" fill="#C77D63" stroke="#24405E"/></g>`; return; }
      s += th === 'forest' ? pine(x, by - 9 * sc, sc * 1.25, ['#7fb08a','#6eab7b','#5e9b6c','#4f8a5f','#3f7a52','#2f6a45'][i])
        : `<g transform="translate(${x},${by})"><path d="M0 0 V-${20 + i * 12}" stroke="#4f8a5f" stroke-width="3"/><path d="M0 -${8 + i * 4} q-10 -4 -12 -12 q8 0 12 8" fill="#6eab7b"/>${flower(0, -(22 + i * 12), ['#f2c9d6','#E8B85C','#f5c542','#C77D63','#9b7fd1','#438C83'][i])}</g>`; });
    return s + '</svg>';
  }
  let s = `<svg class="skyline" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t('tycoon')}"><rect y="${h - 18}" width="${w}" height="18" fill="#cdd6dc"/>`;
  BLDS.forEach((b, i) => {
    const own = S.own.includes(b.k), x = 14 + i * 58, bh = 30 + i * 13, y = h - 18 - bh;
    s += own ? `<rect x="${x}" y="${y}" width="46" height="${bh}" rx="4" fill="${['#C77D63','#E8B85C','#438C83','#8a97a3','#5b7fa3','#243B53'][i]}" stroke="#243B53" stroke-width="1.5"/>` + Array.from({length: Math.floor(bh / 14)}, (_, j) => `<rect x="${x + 8}" y="${y + 6 + j * 13}" width="10" height="6" fill="#DCE9DF"/><rect x="${x + 27}" y="${y + 6 + j * 13}" width="10" height="6" fill="#DCE9DF"/>`).join('')
      : `<rect x="${x}" y="${y}" width="46" height="${bh}" rx="4" fill="none" stroke="#a9b3bb" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  });
  return s + '</svg>';
}
function renderCh6() {
  const p = pct(), nm = nextMission();
  const W = 400, step = 142, y0 = 120, H = y0 + (MIS.length - 1) * step + 110;
  const P = MIS.map((m, i) => ({x: i % 2 ? 282 : 118, y: y0 + i * step}));
  let d = `M200 30 C200 70 ${P[0].x} ${P[0].y - 70} ${P[0].x} ${P[0].y}`;
  for (let i = 1; i < MIS.length; i++) d += ` C${P[i - 1].x} ${P[i - 1].y + 70} ${P[i].x} ${P[i].y - 70} ${P[i].x} ${P[i].y}`;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Missions">${THEME() === 'city' ? `<rect width="${W}" height="${H}" rx="22" fill="#e7efe7"/>
   <path d="${d}" fill="none" stroke="#d9cfb8" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 10"/>` : thGround(W, H, d, 22)}`;
  MIS.forEach((m, i) => {
    const st = mstate(m.n), {x, y} = P[i];
    const col = st.done ? '#2f8a5b' : st.unlocked ? (m.n === 6 ? '#E8B85C' : '#438C83') : '#b9b3a4';
    s += thSide(i, y);
    s += `<g class="node" data-mis="${m.n}" tabindex="0" role="button" aria-label="Mission ${m.n}: ${esc(mt(m.n))}">
      <ellipse cx="${x}" cy="${y + 30}" rx="52" ry="9" fill="rgba(36,59,83,.15)"/>
      <circle cx="${x}" cy="${y}" r="36" fill="#fff" stroke="${col}" stroke-width="6"/>
      ${glyph(st.unlocked || st.done ? m.icon : 'lock', x - 20, y - 20, 40)}
      ${st.done ? glyph('check', x + 18, y - 40, 24) : ''}
      <rect x="${x - 82}" y="${y + 42}" width="164" height="26" rx="13" fill="${st.unlocked ? '#243B53' : '#c9c2b0'}"/>
      <text x="${x}" y="${y + 59}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#fff">${m.n}. ${esc(mt(m.n))}</text>
      ${!st.done && st.unlocked && m.n === nm.n ? `<g class="here"><g transform="translate(${x - 34},${y - 74})"><rect width="68" height="24" rx="12" fill="#E8B85C" stroke="#243B53" stroke-width="2"/><text x="34" y="17" text-anchor="middle" font-family="Fredoka" font-size="13" fill="#243B53">START</text></g></g>` : ''}
    </g>`;
  });
  s += '</svg>';
  const list = MIS.map(m => { const st = mstate(m.n); const lbl = st.done ? `${t('done')} · ${S.md[m.n].score}%` : !st.unlocked ? t('locked') : `${Math.round(st.frac * 100)}%`;
    return `<li class="${st.done ? 'done' : st.unlocked ? '' : 'lock'}">${gsvg(st.unlocked || st.done ? m.icon : 'lock', 'mico')}<div><b>${m.n}. ${esc(mt(m.n))}</b><br><small class="muted">${esc(tx(m.d))}</small></div><span class="st">${lbl}</span></li>`; }).join('');
  $('#v-ch6').innerHTML = `
   <div class="ch6head"><button class="btn ghost sm" data-go="city">← ${t('back')}</button></div>
   <div class="ch6head">${ring(p)}<div class="grow"><h1>${chL()}: ${esc(tx(BC.c6.title))}</h1><div class="muted" style="font-weight:700">${mdoneN()}/${MIS.length} ${t('tasks')}</div></div>
    <button class="btn gold" data-mis="${nm.n}">${p ? t('cont') : t('start')} → ${esc(mt(nm.n))}</button></div>
   <div class="mgrid"><div class="street">${s}</div>
    <div><div class="mcard"><h3>${t('missions')}</h3><ul class="mlist">${list}</ul></div>
     <div class="mcard"><h3>${t('tycoon')}</h3>${skyline()}<p class="muted" style="margin:.5em 0">${IC.coin.replace('<svg', '<svg width="18" height="18" style="vertical-align:-4px"')} ${S.coins} ${t('coins')}</p><button class="btn sm" data-modal="tycoon">${t('tycoon')} →</button></div></div></div>`;
}

/* ================= learning page ================= */
function chipSrc(q) {
  const qq = qt(q);
  if (q.src === 'Coursebook') return `<span class="chip cb">${t('src_cb')} ${t('p')} ${esc(q.pg)}</span>`;
  if (q.src === 'Workbook') return `<span class="chip wb">${t('src_wb')} ${t('p')} ${esc(q.pg)}</span>`;
  if (q.rv) return `<span class="chip wb">${q.sec === 'A' ? (L() === 'vi' ? 'Đề Midterm 3 (viết lại)' : 'Midterm 3 paper (reworded)') : (L() === 'vi' ? 'Ôn tập Midterm 3' : 'Midterm 3 review')}</span>`;
  if (q.src && q.src !== 'App-written') return `<span class="chip wb">${esc(q.src)} ${t('p')} ${esc(q.pg)}</span>`;
  return `<span class="chip app">${t('src_app')}</span>`;
}
function metaChips(q) {
  return `<div class="meta">${chipSrc(q)}${q.marks ? `<span class="chip">${q.marks} ${t('marks')}</span>` : ''}</div>`;
}
function hintsHtml(q, key) {
  const n = S.ans[key]?.hn || 0, H = qt(q).h || [];
  return `<div class="hints">${n < H.length ? `<button class="btn ghost sm" data-act="hint" data-k="${key}" data-i="${n}">💡 ${t('hint')}${n ? ' ' + (n + 1) : ''}</button>` : ''}</div>${H.slice(0, n).map((h, i) => { const o = ((L() === 'vi' ? q.e : q.v).h || [])[i]; return `<div class="hint"><b>💡 ${L() === 'vi' ? 'Gợi ý' : 'Hint'} ${i + 1}:</b> ${h}${o && o !== h ? `<div class="fbo"><span class="lg">${L() === 'vi' ? 'EN' : 'VI'}</span> ${o}</div>` : ''}</div>`; }).join('')}`;
}
function caseBox(q, open) { const a = BC.acts[q.act]; if (!a || !tx(a)) return ''; return `<details class="ans" ${open ? 'open' : ''}><summary>${t('caseLbl')}: ${esc(a.label)}${a.title ? ' – ' + esc(a.title) : ''}</summary><div>${biO(a)}</div></details>`; }

/* ===== full feedback: correct answer + bilingual explanation + evidence (shown after every answer) ===== */
function ansText(q, lg) {
  const T2 = lg === 'vi' ? q.v : q.e, O = T2.o || (q.e.o) || [];
  if (q.type === 'mcq' || q.type === 'tf') return `${String.fromCharCode(65 + q.ans)}. ${O[q.ans]}`;
  if (q.type === 'multi') return q.ans.map(i => `${String.fromCharCode(65 + i)}. ${O[i]}`).join('<br>');
  if (q.type === 'calc') return esc(String(q.ansT != null ? q.ansT : q.ans)) + (q.unit ? ' ' + esc(q.unit) : '');
  if (q.type === 'fill') return esc(Array.isArray(q.ans) ? q.ans[0] : q.ans);
  if (q.type === 'match') return q.rows[lg].map((r, i) => `${r} → <b>${q.choices[lg][q.ans[i]]}</b>`).join('<br>');
  if (q.type === 'sort') return q.buckets[lg].map((b, j) => `<b>${b}:</b> ${q.items[lg].filter((x, i) => q.ans[i] === j).join('; ')}`).join('<br>');
  return '';
}
function evidenceHtml(q) {
  const vi = L() === 'vi', a = q.act && BC.acts[q.act], sub = SUB[q.sub];
  const srcN = q.src === 'Coursebook' ? 'Coursebook' : q.src === 'Workbook' ? 'Workbook' : q.src === 'Practice Book' ? 'Practice Book' : null;
  const pg = q.pg || (a && a.pg) || (sub && sub.p) || '';
  let src = srcN ? `${srcN} ${vi ? 'tr.' : 'p.'} ${esc(pg)}${q.qn ? ' · ' + esc(q.qn) : a ? ' · ' + esc(a.label) : ''}` : `${vi ? 'Câu hỏi biên soạn dựa trên' : 'App question based on'} ${(BC.c6.pages || '').split('·')[0].trim().replace(/pp?\. [0-9–-]+/, '')} ${sub ? (vi ? 'tr. ' : 'p. ') + esc(sub.p) : ''}`;
  const caseTxt = a && a.title && (a.en || a.vi) ? `<details class="fbcase"><summary>${vi ? 'Đọc lại tình huống' : 'Re-read the case'}: ${esc(a.title)}</summary><p>${a[vi ? 'vi' : 'en']}</p><p class="fbo">${a[vi ? 'en' : 'vi']}</p></details>` : '';
  const jump = sub ? ` · <a href="#" data-jump="sub-${q.sub}">${vi ? 'Xem lại mục' : 'Review section'} ${sn(q.sub)} ${esc(tx(sub))}</a>` : '';
  return `<div class="fbev"><b>📖 ${vi ? 'Căn cứ (Evidence)' : 'Evidence (Căn cứ)'}:</b> ${src}${jump}${caseTxt}</div>`;
}
function fbFull(q, ok, first, extra = '') {
  const vi = L() === 'vi', lg1 = vi ? 'vi' : 'en', lg2 = vi ? 'en' : 'vi';
  const verdict = ok ? (first ? t('correct') : t('correct2')) : t('incorrect') + '.';
  const at = ansText(q, lg1), at2 = ansText(q, lg2);
  const ex1 = (vi ? q.v : q.e).e, ex2 = (vi ? q.e : q.v).e;
  return `<div class="fb ${ok ? 'ok' : 'no'}"><b class="v">${verdict}</b> ${extra}
    ${at ? `<div class="fbans"><b>✅ ${vi ? 'Đáp án đúng' : 'Correct answer'}:</b><div>${at}</div>${at2 && at2 !== at ? `<div class="fbo">${at2}</div>` : ''}</div>` : ''}
    ${ex1 || ex2 ? `<div class="fbex"><b>💬 ${vi ? 'Giải thích' : 'Explanation'}:</b><div><span class="lg">${vi ? 'VI' : 'EN'}</span> ${ex1 || ''}</div>${ex2 && ex2 !== ex1 ? `<div class="fbo"><span class="lg">${vi ? 'EN' : 'VI'}</span> ${ex2}</div>` : ''}</div>` : ''}
    ${evidenceHtml(q)}${ok ? '' : `<div class="fbretry">${vi ? '👉 Đọc giải thích rồi chọn lại đáp án đúng để hoàn thành câu này (kết quả lần đầu vẫn được ghi nhận).' : '👉 Read the explanation, then give the correct answer to complete this question (your first-try result is still recorded).'}</div>`}</div>`;
}
function qCard(q, ctx = '') {
  const key = ctx ? ctx + ':' + q.id : q.id, st = S.ans[key] || {}, Q = qt(q);
  let body = '';
  const stem = Q.q ? `<div class="stem">${Q.q}</div>` : (BC.acts[q.act] ? `<div class="stem">${tx(BC.acts[q.act])}</div>` : '');
  if (q.type === 'mcq' || q.type === 'tf') {
    body = `<div class="opts">${Q.o.map((o, i) => { const right = st.c && i === q.ans, wrong = (st.w || []).includes(i);
      return `<button class="opt ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}" data-act="opt" data-k="${key}" data-i="${i}" ${st.c || wrong ? 'disabled' : ''}><span class="k">${String.fromCharCode(65 + i)}</span><span>${o}</span></button>`; }).join('')}</div>`;
    if (st.c) body += fbFull(q, true, st.f);
    else if (st.lw != null) body += fbFull(q, false, false, Q.w && Q.w[st.lw] ? qbiA(q, 'w', st.lw) : '');
  } else if (q.type === 'multi') {
    const sel = TMP.sel[key] || [];
    body = `<div class="opts">${Q.o.map((o, i) => { const right = st.c && q.ans.includes(i);
      return `<button class="opt ${right ? 'right' : ''} ${sel.includes(i) && !st.c ? 'sel' : ''}" data-act="mopt" data-k="${key}" data-i="${i}" aria-pressed="${sel.includes(i)}" ${st.c ? 'disabled' : ''}><span class="k">${sel.includes(i) || right ? '✓' : ''}</span><span>${o}</span></button>`; }).join('')}</div>
      ${st.c ? '' : `<div style="margin-top:10px"><button class="btn sm" data-act="mcheck" data-k="${key}">${t('check')}</button></div>`}`;
    if (st.c) body += fbFull(q, true, st.f);
    else if (st.lw != null) body += fbFull(q, false, false, `${st.lw} ${L() === 'vi' ? 'lựa chọn chưa đúng hoặc còn thiếu.' : 'choice(s) wrong or missing.'}`);
  } else if (q.type === 'fill' || q.type === 'calc') {
    const pre = q.unit === '$' ? '<b>$</b>' : '', post = q.unit && q.unit !== '$' ? `<b>${esc(q.unit)}</b>` : '';
    body = `<div class="inrow">${pre}<input data-act="inp" data-k="${key}" value="${esc(st.val || st.draft || '')}" ${st.c ? 'disabled' : ''} class="${st.c ? 'ok' : st.lw != null ? 'no' : ''}" inputmode="text" aria-label="${t('yourAns')}" autocomplete="off" autocapitalize="off" spellcheck="false">${post}${q.type === 'calc' && !st.c ? `<button type="button" class="pmbtn" data-act="pm" data-k="${key}" title="± dấu âm · negative sign">±</button>` : ''}${st.c ? '' : `<button class="btn sm" data-act="inpchk" data-k="${key}">${t('check')}</button>`}</div>`;
    if (st.c) body += fbFull(q, true, st.f);
    else if (st.lw != null) body += fbFull(q, false, false);
  } else if (q.type === 'match') {
    const R = q.rows[L()], C = q.choices[L()];
    body = R.map((r, i) => { const rr = st.r?.[i] || {}; return `<div class="mrow"><div>${r}</div><select data-act="msel" data-k="${key}" data-i="${i}" class="${rr.ok ? 'ok' : rr.v != null ? 'no' : ''}" ${rr.ok ? 'disabled' : ''} aria-label="${esc(r)}"><option value="">${t('pick')}</option>${C.map((c, j) => `<option value="${j}" ${rr.v === j ? 'selected' : ''}>${c}</option>`).join('')}</select><span aria-hidden="true">${rr.ok ? gsvg('check') : ''}</span></div>`; }).join('');
    if (st.c) body += fbFull(q, true, st.f);
    else if (Object.values(st.r || {}).some(r => r.v != null && !r.ok)) body += fbFull(q, false, false);
  } else if (q.type === 'sort') {
    const I = q.items[L()], B = q.buckets[L()], placed = st.r || {}, sel = TMP.sortSel[key];
    body = `<div class="sortbox"><div class="pool" data-pool="${key}">${I.map((it, i) => placed[i]?.ok ? '' : `<button class="${sel === i ? 'sel' : ''}" data-act="chip" data-k="${key}" data-i="${i}" draggable="true">${it}</button>`).join('') || `<span class="muted">✓</span>`}</div>
      <div class="bkts">${B.map((b, j) => `<div class="bkt" data-act="bkt" data-k="${key}" data-j="${j}" role="button" tabindex="0"><h5>${b}</h5><div class="in">${I.map((it, i) => placed[i]?.ok && q.ans[i] === j ? `<span>${it}</span>` : '').join('')}</div></div>`).join('')}</div></div>`;
    if (st.c) body += fbFull(q, true, st.f);
    else if (st.lw != null) body += fbFull(q, false, false);
  } else if (q.type === 'struct') {
    const showM = TMP.model[key], chk = st.sc || [];
    const items = [...(Q.ms || []), ...T[L()].chkGeneric];
    body = `<div class="struct"><textarea data-act="txt" data-k="${key}" aria-label="${t('yourAns')}" placeholder="${t('yourAns')}…">${esc(st.text || '')}</textarea>
      <p class="muted" style="font-size:14px;margin:6px 0">${t('noAutoMark')}</p>
      <button class="btn ghost sm" data-act="model" data-k="${key}">${showM ? t('hideModel') : t('showModel')}</button>
      ${showM ? `<div class="model"><b>${t('model')}</b>${L() === 'vi' ? q.v.model : q.e.model}<div class="fbo"><span class="lg">${L() === 'vi' ? 'EN' : 'VI'}</span>${L() === 'vi' ? q.e.model : q.v.model}</div></div>${evidenceHtml(q)}<div><b>${t('ms')}</b><ul class="ms">${msBi(q)}</ul></div>
        <div class="selfchk"><b>${t('selfchk')}</b>${items.map((m, i) => `<label><input type="checkbox" data-act="sc" data-k="${key}" data-i="${i}" ${chk.includes(i) ? 'checked' : ''}> <span>${m}</span></label>`).join('')}</div>
        <button class="btn sm" data-act="selfsave" data-k="${key}">${st.done ? '✓ ' + t('selfDone') : t('saveSelf')}</button>` : ''}
      ${st.done ? ` <span class="donechip">✓ ${t('selfDone')} (${chk.length}/${items.length})</span>` : ''}</div>`;
  }
  return `<article class="q ${itemDone(q, key) ? 'ok' : ''}" id="q-${key.replace(':', '-')}" data-q="${q.id}" data-key="${key}">${metaChips(q)}${ctx === 'r' ? caseBox(q) : ''}${stem}${body}${hintsHtml(q, key)}</article>`;
}
function refreshCard(key) {
  const q = QBY[key.includes(':') ? key.split(':')[1] : key], ctx = key.includes(':') ? key.split(':')[0] : '';
  const el = document.getElementById('q-' + key.replace(':', '-'));
  if (el) el.outerHTML = qCard(q, ctx);
  const before = mdoneN(); checkMissions(); save(); renderHeader();
  if (mdoneN() !== before) rerenderKeep(); else refreshMstats();
}
function refreshMstats() {
  $$('[data-mstat]').forEach(e => e.outerHTML = mstatHtml(+e.dataset.mstat));
  $$('[data-ceo]').forEach(e => e.outerHTML = ceoHtml());
  $$('[data-weak]').forEach(e => e.outerHTML = weakHtml());
  $$('[data-bossbox]').forEach(e => e.outerHTML = bossHead());
}
function mstatHtml(n) {
  const st = mstate(n), sc = Math.round(st.score * 100);
  let fail = '';
  if (n !== 7 && !st.done && st.allAns && st.extra && st.score < .7) {
    const subs = [...new Set(qOf(n).filter(q => isAuto(q) && itemScore(q) < 1).map(q => q.sub))];
    fail = `<div style="flex-basis:100%"><div class="fb no">${t('need70')} ${t('reviewSubs')} ${subs.map(s => `<a href="#" data-jump="sub-${s}">${sn(s)} ${esc(tx(SUB[s]))}</a>`).join(', ')}</div><button class="btn sm" data-act="retry" data-n="${n}" style="margin-top:8px">${t('retry')}</button></div>`;
  }
  return `<div class="mstat" data-mstat="${n}">${gsvg(MIS[n - 1].icon, 'mico')}<span>${mt(n)}</span><span class="pbar"><i style="width:${Math.round(st.frac * 100)}%"></i></span><span>${st.answered}/${st.total} ${t('answered')}</span><span>${t('score')}: ${sc}%</span>${st.done ? `<span class="donechip">✓ ${t('passed')}</span>` : ''}${fail}</div>`;
}
const lockCard = n => `<div class="lockcard">${gsvg('lock', 'mico')}<br>${t('lockMsg', {n: n - 1})}</div>`;

function figure(id) {
  if (BC.figs && BC.figs[id]) return BC.figs[id](L());
  if (id === 'f61') { const f = L() === 'vi' ? ['Tiền (Money)','Ổn định công việc (Job security)','Thăng tiến (Promotion)','Đào tạo (Training)','Địa vị (Status)','Trách nhiệm (Responsibility)','Phúc lợi phụ (Fringe benefits)','Đa dạng nhiệm vụ (Variety of tasks)','Tình bạn (Friendship)','Nơi làm việc sạch, an toàn (Clean and safe workplace)'] : ['Money','Job security','Promotion','Training','Status','Responsibility','Fringe benefits','Variety of tasks','Friendship','Clean and safe workplace'];
    return `<figure class="fig"><div class="f61">${f.map(x => `<span>${x}</span>`).join('')}</div><figcaption>${t('figure')} 6.1 – ${L() === 'vi' ? 'Các yếu tố ảnh hưởng đến động lực làm việc' : 'Factors that influence motivation at work'} (Coursebook p. 72)</figcaption></figure>`; }
  if (id === 'f62') { const f = L() === 'vi' ? ['Năng suất tăng','Ít vắng mặt','Ít nghỉ việc','Hàng hóa, dịch vụ chất lượng hơn','Cạnh tranh hơn'] : ['Improved productivity','Low rate of absenteeism','Low rate of labour turnover','Better quality goods and services','More competitive'];
    const pts = f.map((x, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return {x: 200 + Math.cos(a) * 140, y: 130 + Math.sin(a) * 92, s: x}; });
    return `<figure class="fig"><svg viewBox="0 0 400 260" style="width:100%;max-width:560px;height:auto">${pts.map(p => `<line x1="200" y1="130" x2="${p.x}" y2="${p.y}" stroke="#c9c2b0" stroke-width="2"/>`).join('')}<circle cx="200" cy="130" r="48" fill="#438C83"/><text x="200" y="124" text-anchor="middle" fill="#fff" font-family="Fredoka" font-size="13">${L() === 'vi' ? 'Lợi ích của' : 'Benefits of a'}</text><text x="200" y="142" text-anchor="middle" fill="#fff" font-family="Fredoka" font-size="13">${L() === 'vi' ? 'NV có động lực' : 'motivated workforce'}</text>${pts.map(p => { const w = wrap(p.s, 16); return `<rect x="${p.x - 62}" y="${p.y - 18}" width="124" height="${w.length * 15 + 10}" rx="10" fill="#fff" stroke="#E8B85C" stroke-width="2"/>${w.map((l, j) => `<text x="${p.x}" y="${p.y - 2 + j * 15}" text-anchor="middle" font-size="12" font-weight="700" fill="#243B53">${esc(l)}</text>`).join('')}`; }).join('')}</svg><figcaption>${t('figure')} 6.2 (Coursebook p. 73)</figcaption></figure>`; }
  if (id === 'f63') { const lv = L() === 'vi' ? MOv : MO, ds = L() === 'vi' ? ['Nước, thức ăn, nơi ở, quần áo, nghỉ ngơi','Sức khỏe & an toàn lao động, ổn định công việc','Tình bạn, được chấp nhận, thuộc về nhóm','Được tôn trọng, ghi nhận, địa vị','Phát huy hết tiềm năng'] : ['Water, food, shelter, clothing and rest','Health and safety at work, job security, free from threats','Friendship, accepted, belonging to a group','Respect, recognition for a job well done, status','Reaching one’s potential'];
    const cols = ['#C77D63','#E8B85C','#438C83','#5b7fa3','#243B53'];
    let s = '<svg viewBox="0 0 420 300" style="width:100%;max-width:560px;height:auto" role="img" aria-label="Maslow hierarchy">';
    for (let i = 0; i < 5; i++) { const yb = 290 - i * 56, yt = yb - 56, wb = 400 - i * 72, wt = 400 - (i + 1) * 72; s += `<path d="M${210 - wb / 2} ${yb} L${210 - wt / 2} ${yt} L${210 + wt / 2} ${yt} L${210 + wb / 2} ${yb}z" fill="${cols[i]}" stroke="#fff" stroke-width="3"/>`;
      s += `<text x="210" y="${yb - 32}" text-anchor="middle" fill="#fff" font-family="Fredoka" font-size="${i === 4 ? 11 : 14}">${esc(lv[i].split(' (')[0])}</text>`;
      if (i < 4) s += `<text x="210" y="${yb - 14}" text-anchor="middle" fill="#fff" font-size="10.5">${esc(wrap(ds[i], 46)[0])}</text>`; }
    s += '</svg>';
    return `<figure class="fig">${s}<figcaption>${t('figure')} 6.3 – ${L() === 'vi' ? 'Tháp nhu cầu Maslow; đỉnh: ' + ds[4] : 'Maslow’s Hierarchy of Needs; top: ' + ds[4]} (Coursebook p. 74)</figcaption></figure>`; }
  if (id === 't61') { const h = L() === 'vi' ? [['Yếu tố duy trì (Hygiene factors)','Yếu tố tạo động lực (Motivators)'],['Điều kiện làm việc','Bản thân công việc'],['Lương','Thăng tiến'],['Quan hệ với người khác','Trách nhiệm'],['Sự giám sát','Thành tựu'],['Chính sách và quản trị công ty','Ghi nhận thành tích']] : [['Hygiene factors','Motivators'],['Working conditions','The work itself'],['Salary or wage','Advancement'],['Relationships with others','Responsibility'],['Supervision','Achievement'],['Company policy and administration','Recognition of achievement']];
    return `<figure class="fig"><table class="tbl"><tr><th>${h[0][0]}</th><th>${h[0][1]}</th></tr>${h.slice(1).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><figcaption>${t('table')} 6.1 – Herzberg (Coursebook p. 77)</figcaption></figure>`; }
  if (id === 'f65') { const f = L() === 'vi' ? ['Nhân viên bất mãn và mất động lực','Yếu tố duy trì →','Không bất mãn nhưng chưa có động lực','Yếu tố tạo động lực →','Hài lòng và có động lực'] : ['Employees are dissatisfied and demotivated','Hygiene factors →','Employees are not dissatisfied but are not motivated','Motivators →','Employees are satisfied and motivated'];
    return `<figure class="fig"><div class="flow"><div style="border-color:#b9533d">${f[0]}</div><div class="ar">${f[1]}</div><div style="border-color:#E8B85C">${f[2]}</div><div class="ar">${f[3]}</div><div style="border-color:#2f8a5b">${f[4]}</div></div><figcaption>${t('figure')} 6.5 (Coursebook p. 78)</figcaption></figure>`; }
  if (id === 'f66') { const fin = ['hourly','salary','piecerate','commission','bonus','fringe','profitsharing'].map(i => VOC[i]), nf = L() === 'vi' ? ['Luân chuyển công việc','Mở rộng công việc','Làm giàu công việc','Vòng tròn chất lượng','Làm việc nhóm','Ủy quyền','Đào tạo','Cơ hội thăng tiến'] : ['Job rotation','Job enlargement','Job enrichment','Quality circles','Team working','Delegation','Training','Opportunities for promotion'];
    return `<figure class="fig"><div class="advbox"><div class="a"><h4>${L() === 'vi' ? 'Phần thưởng tài chính' : 'Financial rewards'}</h4><ul>${fin.map(v => `<li>${L() === 'vi' ? v.vi + ' (' + v.t + ')' : v.t}</li>`).join('')}</ul></div><div class="d"><h4>${L() === 'vi' ? 'Phần thưởng phi tài chính' : 'Non-financial rewards'}</h4><ul>${nf.map(x => `<li>${x}</li>`).join('')}</ul></div></div><figcaption>${t('figure')} 6.6 (Coursebook p. 80)</figcaption></figure>`; }
  return '';
}
function termsHtml(ids) { return `<div class="terms">${ids.map(i => { const v = VOC[i]; return `<div class="term"><b>${esc(v.t)} / ${esc(v.vi)}:</b> ${bi(esc(v.en), esc(v.vd))}<small>Key term · ${esc(v.src || 'Coursebook')}${v.p && v.p !== '–' ? ' p. ' + v.p : ''}</small></div>`; }).join('')}</div>`; }
function ansSummary(q) {
  const Q = qt(q);
  if (q.type === 'mcq' || q.type === 'tf') return `<p><b>${qbiA(q, 'o', q.ans)}</b></p><p>${qbi(q, 'e')}</p>`;
  if (q.type === 'multi') return `<ul>${q.ans.map(i => `<li>${qbiA(q, 'o', i)}</li>`).join('')}</ul><p>${qbi(q, 'e')}</p>`;
  if (q.type === 'calc' || q.type === 'fill') return `<p><b>${q.type === 'calc' ? (q.unit === '$' ? '$' : '') + (q.ansT || q.ans) + (q.unit && q.unit !== '$' ? q.unit : '') : q.ans[0]}</b></p><p>${qbi(q, 'e')}</p>`;
  if (q.type === 'match') return `<table class="mt">${q.rows[L()].map((r, i) => `<tr><td>${r}</td><td><b>${q.choices[L()][q.ans[i]]}</b></td></tr>`).join('')}</table><p>${qbi(q, 'e')}</p>`;
  if (q.type === 'struct') return biBlock(q.e.model, q.v.model) + `<ul class="ms">${msBi(q)}</ul>`;
  return '';
}
function actBox(id) {
  const a = BC.acts[id]; const qs = a.q.map(i => QBY[i] || QALL[i]).filter(Boolean); const firstP = qs.find(q => QBY[q.id]);
  let extra = '';
  if (a.table) extra = `<div class="scroll"><table class="tbl">${a.table.map((r, i) => `<tr>${r.map(c => i ? `<td class="${/^[\d$–,.]/.test(c) ? 'n' : ''}">${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
  if (a.graph) extra = `<div class="graph2"><svg viewBox="0 0 160 120"><path d="M25 10v90h125" fill="none" stroke="#243B53" stroke-width="2"/><path d="M25 55h120" stroke="#438C83" stroke-width="3"/><text x="30" y="50" font-size="10" fill="#243B53">$200</text><text x="85" y="114" font-size="9" text-anchor="middle">Output per week</text><text x="85" y="9" font-size="10" text-anchor="middle" font-weight="700">Company A</text></svg><svg viewBox="0 0 160 120"><path d="M25 10v90h125" fill="none" stroke="#243B53" stroke-width="2"/><path d="M25 100L145 20" stroke="#C77D63" stroke-width="3"/><text x="85" y="114" font-size="9" text-anchor="middle">Output per week</text><text x="85" y="9" font-size="10" text-anchor="middle" font-weight="700">Company B</text></svg></div>`;
  return `<div class="act" id="act-${id}"><header><b>${esc(a.label)}${a.title ? ' – ' + esc(a.title) : ''}</b><span class="chip ${a.src === 'Workbook' ? 'wb' : 'cb'}">${a.src} ${t('p')} ${a.pg}</span></header>
   ${tx(a) ? `<p>${biO(a)}</p>` : ''}${extra}
   <ol>${qs.map(q => `<li>${qt(q).q || ''}${q.marks ? ` <span class="muted">[${q.marks}]</span>` : ''}<details class="ans"><summary>${t('ansExp')}</summary><div>${ansSummary(q)}</div></details></li>`).join('')}</ol>
   ${id !== 'explore' && firstP ? `<button class="btn ghost sm" data-jump="q-${firstP.id}">${t('practise')} →</button>` : ''}</div>`;
}
function methodsHtml() {
  return `<div class="methods">${BC.methods.map(m => { const v = VOC[m.id]; return `<div class="method"><h4>${L() === 'vi' ? v.vi + ' (' + v.t + ')' : v.t} <span class="chip">${tx(m.who)}</span></h4><div class="pc"><div><b style="color:var(--ok)">+</b> ${biO(m.adv)}</div><div><b style="color:var(--bad)">−</b> ${biO(m.dis)}</div>${m.calc ? `<div><b>${L() === 'vi' ? 'Ví dụ' : 'Example'}:</b> ${tx(m.calc)}</div>` : ''}</div></div>`; }).join('')}</div>`;
}
function blocksHtml(blocks, noAct) {
  let h = '';
  for (const b of blocks) {
    if (noAct && b.k === 'act') continue;
      if (b.k === 'p') h += `<p>${bi(b.en, b.vi)}</p>`;
      else if (b.k === 'h') h += `<h4>${tx(b)}</h4>`;
      else if (b.k === 'list') h += `<ul>${biL(b.en, b.vi)}</ul>`;
      else if (b.k === 'terms') h += termsHtml(b.ids);
      else if (b.k === 'tip') h += `<div class="tip">${IC.tip}<div><b>Top tip:</b> ${bi(b.en, b.vi)}</div></div>`;
      else if (b.k === 'fig') h += figure(b.id);
      else if (b.k === 'adv') h += `<div class="advbox">${b.adv ? `<div class="a"><h4>+</h4><ul>${biL(b.adv.en, b.adv.vi)}</ul></div>` : ''}<div class="d"><h4>${tx(b.title)}</h4><ul>${biL(b.dis.en, b.dis.vi)}</ul></div></div>`;
      else if (b.k === 'methods') h += methodsHtml();
      else if (b.k === 'act') h += actBox(b.id);
      else if (b.k === 'we') h += `<div class="we"><div class="weh">${esc(tx(b.t))}</div><div class="web"><p>${bi(b.q.en, b.q.vi)}</p>${b.tbl ? b.tbl : ''}<b class="wa">${L() === 'vi' ? 'Lời giải' : 'Answer'}</b><ul class="tl">${b.a.map(x => `<li>${bi(x.en, x.vi)}</li>`).join('')}</ul></div></div>`;
      else if (b.k === 'fx') h += `<div class="fx">${bi(b.en, b.vi)}</div>`;
    }
  return h;
}
function page1() {
    let h = `<section class="page" id="p1"><h2><span class="pnum">1</span>${t('p1')}</h2>
   <div class="obj"><b>${t('obj')}</b><ul>${biL(BC.c6.objectives.en, BC.c6.objectives.vi)}</ul><small class="muted">${esc(BC.c6.objSrc || 'Coursebook p. 71')}</small></div>
   ${mstatHtml(mk('academy').n)}`;
  for (const s of BC.subs) {
    h += `<section class="sub" id="sub-${s.id}"><h3>${sn(s.id)} ${esc(tx(s))} <span class="chip ${s.srcCls || 'cb'}">${esc(s.src || 'Coursebook')} pp. ${s.p}</span><span class="tr" lang="${oth()}">${esc(L() === 'vi' ? s.en : s.vi)}</span></h3>`;
    h += blocksHtml(s.blocks);
    const qc = QBY['qc-' + s.id];
    h += `<div class="readbtn"><button class="btn ${S.read[s.id] ? 'ghost' : ''} sm" data-act="read" data-s="${s.id}">${S.read[s.id] ? '✓ ' + t('readDone') : t('markRead')}</button></div>
      <h4>${t('quick')}</h4>${qCard(qc)}</section>`;
  }
  return h + '</section>';
}
function speak(text) {
  try { const ss = window.speechSynthesis; if (!ss) { toast(L() === 'vi' ? 'Trình duyệt chưa hỗ trợ đọc âm thanh' : 'Audio is not supported in this browser'); return; }
    ss.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = .85;
    const vs = ss.getVoices(), vo = vs.find(x => /en-GB/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)); if (vo) u.voice = vo; ss.speak(u); } catch (e) {}
}
const sayBtn = v => `<button class="say" data-act="say" data-text="${esc(v.say || v.t)}" aria-label="${L() === 'vi' ? 'Nghe phát âm' : 'Listen'}: ${esc(v.t)}">🔊</button>`;
const ipaH = v => v.ipa ? `<span class="ipa">${esc(v.ipa)}</span>` : '';
function flashHtml() {
  const v = BC.vocab[TMP.flash], seen = BC.vocab.filter(x => S.fl[x.id]).length;
  return `<div id="flashbox"><div class="flash"><button class="btn ghost sm" data-act="fprev" aria-label="${t('prev')}">←</button>
   <div class="card3d ${TMP.flip ? 'back' : ''}" data-act="flip" role="button" tabindex="0" aria-live="polite">${TMP.flip ? `<div><div class="d">${bi(esc(v.en), esc(v.vd))}</div><small>${bi(esc(v.ex), esc(v.exv))}</small><small>${esc(v.src || 'Coursebook')}${v.p && v.p !== '–' ? ' p. ' + v.p : ''}</small></div>` : `<div><div class="w">${esc(v.t)}</div><div class="ipaRow">${ipaH(v)} ${sayBtn(v)}</div><div class="vimean">${esc(v.vi)}</div><small>${t('flip')}</small></div>`}</div>
   <button class="btn ghost sm" data-act="fnext" aria-label="${t('next')}">→</button></div><div class="fprog">${TMP.flash + 1}/${BC.vocab.length} · ${seen}/${BC.vocab.length} ${t('seen')}</div></div>`;
}
const PCOL = ['#C77D63','#E8B85C','#438C83','#5b7fa3','#243B53'];
const prod = i => `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-4 9 4v9l-9 4-9-4z" fill="${PCOL[i % 5]}" stroke="#243B53" stroke-width="1.3"/><path d="M3 8l9 4 9-4M12 12v9" fill="none" stroke="#243B53" stroke-width="1.3"/></svg>`;
function marketRound() {
  const left = BC.vocab.filter(v => !S.vm[v.id]?.ok); const pool = (left.length ? left : BC.vocab).slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const ids = pool.slice(0, 5).map(v => v.id); const defs = ids.slice().sort(() => Math.random() - .5);
  TMP.mround = {ids, defs, sel: null, ok: [], miss: {}};
}
function marketHtml() {
  if (!TMP.mround) marketRound();
  const R = TMP.mround, okN = BC.vocab.filter(v => S.vm[v.id]?.ok).length;
  return `<div id="marketbox"><p class="muted">${t('marketHow')}</p><div class="market">${R.ids.map((id, i) => `<button class="t ${R.sel === id ? 'sel' : ''} ${R.ok.includes(id) ? 'ok' : ''}" data-act="vt" data-id="${id}" ${R.ok.includes(id) ? 'disabled' : ''}>${esc(VOC[id].t)}${L() === 'vi' ? `<br><small>${esc(VOC[id].vi)}</small>` : ''}</button><button class="${R.ok.includes(R.defs[i]) ? 'ok' : ''}" data-act="vd" data-id="${R.defs[i]}" ${R.ok.includes(R.defs[i]) ? 'disabled' : ''}>${esc(L() === 'vi' ? VOC[R.defs[i]].vd : VOC[R.defs[i]].en)}</button>`).join('')}</div>
   <p><b>${t('basket')}:</b> <span class="basket" style="display:inline-flex">${BC.vocab.filter(v => S.vm[v.id]?.ok).map((v, i) => prod(i)).join('')}</span> ${okN}/${BC.vocab.length}</p>
   ${R.ok.length === R.ids.length ? `<button class="btn gold sm" data-act="vnew">${t('newRound')} →</button>` : ''}</div>`;
}
PACKS.business.cases = [
 {k:'ZHAF (Activity 6.1)', en:'New machines removed variety; pay fell below rivals; bonus targets too high → turnover, absenteeism and complaints rose. Shows pay (hygiene) and the work itself (motivator) both matter.', vi:'Máy móc mới làm mất sự đa dạng; lương thấp hơn đối thủ; chỉ tiêu thưởng quá cao → nghỉ việc, vắng mặt và khiếu nại tăng. Cho thấy cả lương (duy trì) và bản thân công việc (tạo động lực) đều quan trọng.'},
 {k:'Farook Fashions (Activity 6.3)', en:'Same pay as other factories but worse conditions and poor supervision → productivity 220 vs 350. Classic Herzberg: fix hygiene factors first.', vi:'Lương bằng nhà máy khác nhưng điều kiện tệ hơn và giám sát kém → năng suất 220 so với 350. Điển hình Herzberg: khắc phục yếu tố duy trì trước.'},
 {k:'Company X (Activity 6.6)', en:'Automation made work boring and skills unused. Job redesign (rotation, enlargement, enrichment) targets the cause.', vi:'Tự động hóa làm công việc nhàm chán, kỹ năng không được dùng. Thiết kế lại công việc (luân chuyển, mở rộng, làm giàu) nhắm đúng nguyên nhân.'},
 {k:'MFC (Activity 6.8)', en:'Piece-rate + specialisation vs a rival offering hourly pay, bonus and better conditions → skilled staff leave. Choosing a pay method depends on security and conditions too.', vi:'Trả theo sản phẩm + chuyên môn hóa so với đối thủ trả lương giờ, thưởng và điều kiện tốt hơn → thợ giỏi ra đi. Chọn cách trả lương còn phụ thuộc sự ổn định và điều kiện làm việc.'},
 {k:'Roxy plc (Workbook 6.2)', en:'Effective management → high productivity, low absenteeism and turnover: the benefits of motivation in action.', vi:'Quản lý hiệu quả → năng suất cao, ít vắng mặt và nghỉ việc: lợi ích của động lực trong thực tế.'},
 {k:'Capture Ltd (Workbook 6.4)', en:'Moving from Taylor (targets, high pay) to Herzberg (hygiene + responsibility, achievement).', vi:'Chuyển từ Taylor (chỉ tiêu, lương cao) sang Herzberg (yếu tố duy trì + trách nhiệm, thành tựu).'},
 {k:'Tarit’s supermarket (Workbook 6.6)', en:'Quality circles and job enrichment used to give demotivated staff responsibility and a voice.', vi:'Dùng vòng tròn chất lượng và làm giàu công việc để trao trách nhiệm và tiếng nói cho nhân viên mất động lực.'},
 {k:'Aspire Ltd (Workbook p. 37)', en:'High salary (hygiene) + recognition and enjoyable work (motivators) → 20% market share and rising profit.', vi:'Lương cao (duy trì) + ghi nhận và công việc yêu thích (tạo động lực) → thị phần 20% và lợi nhuận tăng.'}
];
PACKS.business.examSkills.exEn = '<b>Example:</b> “Factory A should improve working conditions (Point). Workers complain the factory is noisy and dirty (Application). Herzberg says this hygiene factor causes dissatisfaction, so workers stay away (Explanation). Fixing it should cut the 19 days’ absence, raise productivity and lower average costs (Business Impact).”';
PACKS.business.examSkills.exVi = '<b>Ví dụ:</b> “Nhà máy A nên cải thiện điều kiện làm việc (Point). Công nhân phàn nàn nhà máy ồn và bẩn (Application). Theo Herzberg, đây là yếu tố duy trì gây bất mãn, nên công nhân nghỉ nhiều (Explanation). Khắc phục sẽ giảm vắng mặt 19 ngày, tăng năng suất và giảm chi phí bình quân (Business Impact).”';
PACKS.business.examSkills.evEn = '<b>Evaluation questions (Justify / Do you think…?):</b> argue both sides, choose one option, explain why it matters most <i>in this case</i>, and say what the decision depends on. Don’t use one template for everything — a 2-mark “Define” only needs a precise definition; “Identify” only needs the point.';
PACKS.business.examSkills.evVi = '<b>Câu hỏi đánh giá (Justify / Do you think…?):</b> nêu lập luận hai phía, chọn một phương án, giải thích vì sao nó quan trọng nhất <i>trong tình huống này</i>, và nói kết luận phụ thuộc vào điều gì. Không áp dụng máy móc một khuôn — câu “Define” 2 điểm chỉ cần định nghĩa chính xác; câu “Identify” chỉ cần nêu ý.';
/* advantages / disadvantages stated in the Coursebook (pp. 80–84) for terms that are not payment methods */
PACKS.business.xadv = {
 rotation:{a:{en:['Work is more interesting and boredom is reduced','Employees become multi-skilled, giving a more flexible workforce'],vi:['Công việc thú vị hơn, giảm nhàm chán','Nhân viên đa kỹ năng, lực lượng lao động linh hoạt hơn']}},
 enlargement:{a:{en:['Jobs become more interesting','Reduces boredom'],vi:['Công việc thú vị hơn','Giảm nhàm chán']}},
 enrichment:{a:{en:['Employees use more of their skills and are involved in decisions','Feel valued → higher job satisfaction, efficiency and motivation'],vi:['Nhân viên dùng nhiều kỹ năng hơn và tham gia ra quyết định','Cảm thấy được coi trọng → tăng sự hài lòng, hiệu quả và động lực']}},
 qcircles:{a:{en:['Employees suggest solutions and improvements','Good ideas are introduced; similar to Herzberg’s “responsibility”'],vi:['Nhân viên đề xuất giải pháp, cải tiến','Ý tưởng tốt được áp dụng; giống yếu tố “trách nhiệm” của Herzberg']}},
 productivity:{a:{en:['Higher productivity lowers average costs and raises competitiveness'],vi:['Năng suất cao giúp giảm chi phí bình quân, tăng khả năng cạnh tranh']}}
};
function termTable() {
  const vi = L() === 'vi', M = Object.fromEntries((BC.methods || []).map(m => [m.id, m])), X = BC.xadv || {}, AD = !!(BC.methods || BC.xadv);
  const li = (en, v) => en && en.length ? `<ul class="tl">${en.map((x, i) => `<li>${bi(x, v[i])}</li>`).join('')}</ul>` : '<span class="muted">–</span>';
  const rows = BC.vocab.map(v => {
    const m = M[v.id], x = X[v.id];
    const adv = m ? li([m.adv.en], [m.adv.vi]) : x && x.a ? li(x.a.en, x.a.vi) : li();
    const dis = m ? li([m.dis.en], [m.dis.vi]) : x && x.d ? li(x.d.en, x.d.vi) : li();
    return `<tr><td><b>${esc(v.t)}</b> ${sayBtn(v)}<div>${ipaH(v)}</div><div class="vimean">${esc(v.vi)}</div></td><td>${bi(esc(v.en), esc(v.vd))}</td>${AD ? `<td>${adv}</td><td>${dis}</td>` : ''}<td class="n">${v.p}</td></tr>`;
  }).join('');
  return `<h4 id="p2-termtable">${vi ? 'Bảng thuật ngữ song ngữ' : 'Bilingual key terms table'} (${BC.vocab.length})</h4>
   <p class="muted" style="font-size:14px">${BC.P.termNote ? biO(BC.P.termNote) : bi('Definitions from the Coursebook key-term boxes. Advantages and disadvantages are shown only where the Coursebook gives them (“–” = not given).', 'Định nghĩa lấy từ các ô Key term trong Coursebook. Ưu điểm và nhược điểm chỉ ghi khi Coursebook có nêu (“–” = sách không nêu).')}</p>
   <div class="scroll"><table class="tbl ttbl stack"><thead><tr><th>${vi ? 'Thuật ngữ' : 'Key term'}</th><th>${vi ? 'Định nghĩa' : 'Definition'}</th>${AD ? `<th>${vi ? 'Ưu điểm' : 'Advantages'}</th><th>${vi ? 'Nhược điểm' : 'Disadvantages'}</th>` : ''}<th>${vi ? 'Tr.' : 'p.'}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function summaryHtml() {
  const S2 = BC.summary; if (!S2) return '';
  const vi = L() === 'vi';
  return `<section class="sub" id="p2-summary"><h3>${vi ? 'Tóm tắt nội dung chính' : 'Key content summary'}</h3>
   <div class="sumgrid">${S2.map(r => `<div class="sumcard"><h4>${biO(r.t)}</h4><ul>${r.pts.en.map((x, i) => `<li>${bi(x, r.pts.vi[i])}</li>`).join('')}</ul>${r.f ? `<div class="sumf">${biO(r.f)}</div>` : ''}</div>`).join('')}</div></section>`;
}
function page2() {
  const vi = L() === 'vi', vm = mk('vocab');
  let h = `<section class="page" id="p2"><h2><span class="pnum">2</span>${t('p2')}<button class="btn ghost sm bitog" data-act="bitog" aria-pressed="${!!R.bi}">${L() === 'vi' ? (R.bi ? 'Song ngữ: Bật' : 'Song ngữ: Tắt') : (R.bi ? 'Bilingual: On' : 'Bilingual: Off')}</button></h2>
   <section class="sub" id="p2-vocab"><h3>${t('vocab')}</h3>${vm ? mstatHtml(vm.n) : ''}
    ${flashHtml()}<h4>${t('market')}</h4>${marketHtml()}${vm && qOf(vm.n).length ? `<h4>${t('defch')}</h4>${qOf(vm.n).map(q => qCard(q)).join('')}` : ''}
    ${termTable()}</section>${summaryHtml()}`;
  if ((BC.concepts && BC.concepts.length) || BC.methods || (BC.confusions && BC.confusions.length)) {
    h += `<section class="sub" id="p2-concepts"><h3>${t('concepts')}</h3>${(BC.concepts || []).map(c => { const B = f => bi(c.en[f], c.vi[f]); return `<div class="concept"><h4>${tx({en: c.en.t, vi: c.vi.t})}</h4><dl><dt>${vi ? 'Là gì' : 'What it is'}</dt><dd>${B('what')}</dd><dt>${vi ? 'Mục đích' : 'Purpose'}</dt><dd>${B('purpose')}</dd><dt>${vi ? 'Áp dụng' : 'Application'}</dt><dd>${B('apply')}</dd><dt>${vi ? 'Nhân – quả' : 'Cause → effect'}</dt><dd>${B('cause')}</dd></dl></div>`; }).join('')}
    ${BC.methods ? figure('f66') + methodsHtml() : ''}
    ${BC.confusions && BC.confusions.length ? `<h4>${t('confuse')}</h4><div class="compare">${BC.confusions.map(c => `<details><summary>${bi(c.en[0], c.vi[0])}</summary><p>${bi(c.en[1], c.vi[1])}</p></details>`).join('')}</div>` : ''}</section>`;
  }
  if (BC.cases) h += `<section class="sub" id="p2-cases"><h3>${t('cases')}</h3><div class="scroll"><table class="tbl"><tr><th>${vi ? 'Tình huống' : 'Case'}</th><th>${vi ? 'Kiến thức được áp dụng' : 'How the business applies the knowledge'}</th></tr>${BC.cases.map(c => `<tr><td><b>${esc(c.k)}</b></td><td>${biO(c)}</td></tr>`).join('')}</table></div></section>`;
  const X = BC.examSkills;
  if (X) h += `<section class="sub" id="p2-skills"><h3>${t('skills')}</h3>${X.aos ? `<div class="ao">${X.aos.map(a => `<div><b>${a.k}</b><br>${biO(a)}</div>`).join('')}</div>` : ''}
    ${X.cmds ? `<h4>${vi ? 'Từ khóa mệnh lệnh (command words)' : 'Command words'}</h4><div class="scroll"><table class="tbl"><tr><th>Command</th><th>${vi ? 'Cách trả lời' : 'How to answer'}</th><th>${vi ? 'Ví dụ' : 'Example'}</th></tr>${X.cmds.map(c => `<tr><td><b>${c.k}</b></td><td>${biO(c)}</td><td><i>${esc(c.ex)}</i></td></tr>`).join('')}</table></div>` : ''}
    ${X.exEn ? `<h4>${vi ? 'Phát triển câu trả lời' : 'Developing an answer'}</h4><div class="pae"><span>Point</span>→<span>Application</span>→<span>Explanation</span>→<span>Business Impact</span></div><p>${bi(X.exEn, X.exVi)}</p>` : ''}
    ${X.evEn ? `<div class="info">${bi(X.evEn, X.evVi)}</div>` : ''}${X.tips ? `<ul>${X.tips.map(x => `<li>${biO(x)}</li>`).join('')}</ul>` : ''}</section>`;
  if (BC.mistakes) h += `<section class="sub" id="p2-mistakes"><h3>${t('mistakes')}</h3><div class="compare">${BC.mistakes.map(m => `<details><summary>${bi(m.en[0], m.vi[0])}</summary><p>${bi(m.en[1], m.vi[1])}</p></details>`).join('')}</div></section>`;
  return h + '</section>';
}
function ceoHtml() {
  const cm = mk('case'); if (!cm) return '';
  const qs = qOf(cm.n).filter(q => q.game === 'ceo'); const idx = qs.findIndex(q => !S.ans[q.id]?.c);
  const right = qs.filter(q => S.ans[q.id]?.f).length;
  const cur = idx === -1 ? null : qs[idx];
  return `<div class="ceo" data-ceo="1"><div class="ttl">${gsvg('case', 'mico')} ${t('ceo')} <span style="margin-left:auto;font-size:14px">${qs.filter(q => S.ans[q.id]?.c).length}/${qs.length}</span></div><div class="bd"><p class="muted">${t('ceoHow')}</p>
   ${cur ? `<b>${t('scenario')} ${idx + 1}</b>${qCard(cur)}` : `<div class="fb ok"><b class="v">${t('ceoDone')}</b> ${right}/${qs.length} ${L() === 'vi' ? 'quyết định tốt nhất ngay lần đầu.' : 'best decisions on the first try.'}</div>`}
   ${idx > 0 || idx === -1 ? `<details class="ans"><summary>${L() === 'vi' ? 'Quyết định đã đưa ra' : 'Decisions made'}</summary><div>${qs.filter(q => S.ans[q.id]?.c).map(q => `<p>${S.ans[q.id].f ? '✓' : '↻'} ${qt(q).q}<br><i>${qt(q).o[q.ans]}</i></p>`).join('')}</div></details>` : ''}</div></div>`;
}
function bossHead() { const bm = mk('boss'); if (!bm) return ''; return `<div data-bossbox="1">${mstatHtml(bm.n)}${S.boss ? `<div class="info">${t('bossBest')}: <b>${S.boss.score}%</b></div>` : ''}</div>`; }
function weakHtml() {
  const ss = subStats(), weak = weakList(), mm = mk('mastery'), any = Object.values(ss).some(s => s.n);
  let h = `<div data-weak="1"><p>${t('weakIntro')}</p>`;
  if (!any) h += `<div class="info">${t('noData')}</div>`;
  else h += `<div class="weak">${BC.subs.map(s => { const a = ss[s.id].acc; return `<div class="w"><a href="#" data-jump="sub-${s.id}">${sn(s.id)} ${esc(tx(s))}</a><span class="wbar"><i style="width:${a === null ? 0 : a * 100}%;background:${a === null ? '#ccc' : a < .7 ? '#C77D63' : '#438C83'}"></i></span><b>${a === null ? '–' : Math.round(a * 100) + '%'}</b></div>`; }).join('')}</div>`;
  if (weak.length) {
    const wbs = Object.entries(BC.acts || {}).filter(([k, a]) => a.src !== 'Coursebook' && weak.some(w => w.id === a.sub));
    h += `<div class="info"><b>${t('reread')}:</b> ${weak.map(s => `<a href="#" data-jump="sub-${s.id}">${sn(s.id)} ${esc(tx(s))} (pp. ${s.p})</a>`).join(' · ')}${wbs.length ? `<br><b>${t('wbPractise')}:</b> ${wbs.map(([k, a]) => `<a href="#" data-jump="q-${a.q[0]}">${esc(a.label)} (p. ${a.pg})</a>`).join(' · ')}` : ''}</div>`;
  }
  if (mm) {
    const st = mstate(mm.n);
    if (S.mr) { h += `<h4>${t('roundOf')} ${(S.mr.n || 1)}</h4>${mstatHtml(mm.n)}${S.mr.ids.filter(id => QBY[id]).map(id => qCard(QBY[id], 'r')).join('')}`; if (st.allAns) h += `<button class="btn gold" data-act="round">${t('newRoundR')}</button>`; }
    else h += `<button class="btn gold" data-act="round">${t('startRound')}</button>`;
  }
  return h + '</div>';
}
function buildRound() {
  const ss = subStats(); let weak = weakList().map(s => s.id);
  if (!weak.length) weak = BC.subs.slice().sort((a, b) => (ss[a.id].n - ss[b.id].n) || ((ss[a.id].acc ?? 1) - (ss[b.id].acc ?? 1))).map(s => s.id);
  const eff = id => S.h[id] ? (S.h[id].rf ?? S.h[id].f) : null;
  const mastered = id => eff(id) === 1;
  const pool = BC.Q.filter(q => isAuto(q) && !q.game && q.part !== 'V');
  const pick = []; const add = q => { if (q && isAuto(q) && !q.game && !pick.includes(q.id) && pick.length < 10) pick.push(q.id); };
  for (const sid of weak) pool.filter(q => q.sub === sid && eff(q.id) !== null && eff(q.id) < 1).forEach(add);
  for (const sid of weak) pool.filter(q => q.sub === sid && q.part === 'R' && !mastered(q.id)).forEach(add);
  for (const sid of weak) pool.filter(q => q.sub === sid && !S.h[q.id]).forEach(add);
  pool.filter(q => q.part === 'R' && !mastered(q.id)).forEach(add);
  pool.filter(q => !mastered(q.id)).forEach(add);
  pool.forEach(add);
  for (const id of pick) delete S.ans['r:' + id];
  S.mr = {ids: pick, n: (S.mr?.n || 0) + 1, at: Date.now()};
}
function page3() {
  const vi = L() === 'vi';
  const cm = mk('case');
  const group = (part) => { const acts = [...new Set(BC.Q.filter(q => q.part === part && q.act).map(q => q.act))];
    const loose = BC.Q.filter(q => q.part === part && !q.act);
    return acts.map(a => { const A = BC.acts[a]; const qs = BC.Q.filter(q => q.part === part && q.act === a && !(cm && q.m === cm.n));
      if (!qs.length) return ''; return `<div class="act" id="pa-${a}"><header><b>${esc(A.label)}${A.title ? ' – ' + esc(A.title) : ''}</b><span class="chip ${A.src === 'Coursebook' ? 'cb' : 'wb'}">${A.src} ${t('p')} ${A.pg}</span></header>${tx(A) ? `<details class="ans" open><summary>${t('caseLbl')}</summary><div>${biO(A)}</div></details>` : ''}${A.fig ? figure(A.fig) : ''}${A.table ? actTable(A) : ''}${qs.map(q => qCard(q)).join('')}</div>`; }).join('') + loose.map(q => qCard(q)).join(''); };
  let h = `<section class="page" id="p3"><h2><span class="pnum">3</span>${t('p3')}<button class="btn ghost sm bitog" data-act="bitog" aria-pressed="${!!R.bi}">${L() === 'vi' ? (R.bi ? 'Song ngữ: Bật' : 'Song ngữ: Tắt') : (R.bi ? 'Bilingual: On' : 'Bilingual: Off')}</button></h2>
`;
  for (const p of BC.P.parts) h += `<div class="part" id="${p.id}"><h3>${tx(p)}</h3>${p.nostat ? '' : mstatHtml(p.m)}${p.flat ? BC.Q.filter(q => q.part === p.part).map(q => qCard(q)).join('') : group(p.part)}</div>`;
  if (cm) h += `<div class="part" id="p3-case"><h3>${t('partCase')}</h3>${mstatHtml(cm.n)}${ceoHtml()}<h4 style="margin-top:16px">${vi ? 'Phân tích tình huống (tự đánh giá ít nhất 3 câu)' : 'Case-study analysis (self-assess at least 3)'}</h4>${qOf(cm.n).filter(q => !q.game).map(q => caseBox(q, false) + qCard(q)).join('')}</div>`;
  const bm = mk('boss');
  if (bm) h += `<div class="part" id="p3-d"><h3>${t('partD')}</h3><p class="muted">${t('bossIntro')}</p>${bossHead()}${qOf(bm.n).map(q => qCard(q)).join('')}</div>`;
  const mm = mk('mastery');
  if (mm) h += `<div class="part" id="p3-weak"><h3>${t('weak')} · ${mt(mm.n)}</h3>${weakHtml()}</div>`;
  return h + '</section>';
}
function actTable(a) { return `<div class="scroll"><table class="tbl">${a.table.map((r, i) => `<tr>${r.map(c => i ? `<td class="${/^[\d$–,.\-−]/.test(c) ? 'n' : ''}">${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`; }
function renderLearn() {
  const bm = mk('boss');
  $('#v-learn').innerHTML = `<div class="lhead"><button class="btn ghost sm" data-go="chapter-6">← ${t('backCh')}</button><button class="btn ghost sm" data-go="city">${t('back')}</button><h1>${chL()}: ${esc(tx(BC.c6.title))}</h1><button class="btn gold sm" data-mis="${nextMission().n}">${t('cont')} →</button></div>
   <nav class="tabs" aria-label="Sections"><button data-jump="p1">1 · ${t('p1')}</button><button data-jump="p2">2 · ${t('p2')}</button>${BC.summary ? `<button data-jump="p2-summary">${L() === 'vi' ? 'Bảng tóm tắt' : 'Summary table'}</button>` : ''}<button data-jump="p2-termtable">${L() === 'vi' ? 'Bảng thuật ngữ' : 'Key terms table'}</button><button data-jump="p3">3 · ${t('p3')}</button>${bm ? `<button data-jump="p3-d">${mt(bm.n)}</button>` : ''}<button data-jump="p3-weak">${t('weak')}</button></nav>
   ${page1()}${page2()}${page3()}`;
  spyTabs();
}
function spyTabs() {
  const ids = ['p1','p2','p3']; const tb = $$('.tabs button');
  const on = () => { let cur = 'p1'; for (const id of ids) { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < 200) cur = id; } tb.forEach(b => b.classList.toggle('on', b.dataset.jump === cur)); };
  window.onscroll = route.cur === 'learn' ? on : null; on();
}

/* ================= modals ================= */
function openModal(html) { $('#mbody').innerHTML = html; $('#modal').hidden = false; $('.mclose').focus(); }
function closeModal() { $('#modal').hidden = true; }
const pctS = v => v === null || v === undefined ? '–' : Math.round(v * 100) + '%';
function progressModal() {
  const tt = totals(), ss = subStats(), vi = L() === 'vi';
  const ranked = BC.subs.filter(s => ss[s.id].acc !== null).sort((a, b) => ss[b.id].acc - ss[a.id].acc);
  const bar = (lbl, v) => `<div class="r"><span>${lbl}</span><span class="pbar" style="width:100%;height:10px"><i style="width:${v === null ? 0 : v * 100}%;background:${v !== null && v < .7 ? '#C77D63' : '#438C83'}"></i></span><b>${pctS(v)}</b></div>`;
  const hintsN = Object.values(S.ans).reduce((a, s) => a + (s.hn || 0), 0);
  return `<h2 id="mtitle">${t('dash')}${R.name ? ' – ' + esc(R.name) : ''}</h2>
   <div class="kpis"><div class="kpi"><b>${pct()}%</b><span>${t('k_comp')}</span></div><div class="kpi"><b>${tt.attempted}</b><span>${t('k_att')}</span></div><div class="kpi"><b>${tt.c}</b><span>${t('k_cor')}</span></div><div class="kpi"><b>${tt.i}</b><span>${t('k_inc')}</span></div><div class="kpi"><b>${pctS(tt.first)}</b><span>${t('k_first')}</span></div><div class="kpi"><b>${pctS(tt.overall)}</b><span>${t('k_all')}</span></div><div class="kpi"><b>${S.xp}</b><span>XP</span></div><div class="kpi"><b>${S.coins}</b><span>${t('coins')}</span></div><div class="kpi"><b>${mdoneN()}/${MIS.length}</b><span>${t('k_mis')}</span></div><div class="kpi"><b>${hintsN}</b><span>${t('k_hint')}</span></div><div class="kpi"><b>${tt.selfd}</b><span>${t('k_self')}</span></div><div class="kpi"><b>${S.boss ? S.boss.score + '%' : '–'}</b><span>${t('bossBest')}</span></div></div>
   <h3>${t('missions')}</h3><div class="bars">${MIS.map(m => bar(`${m.n}. ${mt(m.n)}`, mstate(m.n).frac)).join('')}</div>
   <div class="advbox"><div class="a"><h4>${t('strong')}</h4>${ranked.slice(0, 3).map(s => `<div>${sn(s.id)} ${esc(tx(s))} – ${pctS(ss[s.id].acc)}</div>`).join('') || t('none')}</div><div class="d"><h4>${t('weakT')}</h4>${ranked.slice(-3).reverse().filter(s => ss[s.id].acc < 1).map(s => `<div>${sn(s.id)} ${esc(tx(s))} – ${pctS(ss[s.id].acc)}</div>`).join('') || t('none')}</div></div>
   <h3>${t('bySrc')} <small class="muted">(${t('k_first')})</small></h3><div class="bars">${bar(t('cbPerf'), srcPerf(q => q.src === 'Coursebook'))}${bar(t('wbPerf'), srcPerf(q => q.src === 'Workbook'))}${bar(t('casePerf'), srcPerf(isCase))}${bar(t('appPerf'), srcPerf(q => q.src === 'App-written'))}</div>
   <h3>${t('bySub')}</h3><div class="bars">${BC.subs.map(s => bar(`${sn(s.id)} ${esc(tx(s))}`, ss[s.id].acc)).join('')}</div>
   <div class="info">${syncMsg()}</div>`;
}
function syncMsg() { if (GAS) return gas.status === 'err' ? (L() === 'vi' ? 'Chưa lưu được lên Google Sheet — kiểm tra mạng, ứng dụng sẽ thử lại.' : 'Could not save to the Google Sheet yet — check the connection; the app will retry.') : (L() === 'vi' ? 'Tiến độ được lưu vào Google Sheet của lớp; giáo viên theo dõi hằng tuần trên Sheet.' : 'Progress is saved to the class Google Sheet; your teacher tracks it weekly there.'); return cloud.status === 'on' ? t('sync_on') : cloud.status === 'err' ? t('sync_err') : t('sync_local'); }
let boardKey = null;
const subjRow = (r, key) => { const x = r.subj && r.subj[key]; if (x) return Object.assign({name: r.name}, x); return key === 'business' && r.pct != null ? r : null; };
const subName = (key, id) => { const sb = (PACKS[key].subs || []).find(x => x.id === id); return sb ? ((sb.no || ((PACKS[key].c6.num || '') + '.' + id.slice(1))) + ' ' + tx(sb)) : ''; };
function csvOf(rows, key) { const h = [t('bName'), t('bComp') + ' %', t('bMis'), t('bBoss') + ' %', t('bAcc') + ' %', t('bUpd'), t('bWeak')]; const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const rr = rows.map(r => subjRow(r, key)).filter(Boolean);
  return [h, ...rr.map(r => [r.name, r.pct, (r.missions ?? 0) + '/' + (r.of || PACKS[key].missions.length), r.boss ?? '', r.acc ?? '', new Date(r.upd).toLocaleString(), (r.weak || []).map(id => subName(key, id)).join('; ')])].map(r => r.map(q).join(',')).join('\n'); }
function boardTable(rows, key) {
  const rr = rows.map(r => subjRow(r, key)).filter(Boolean);
  if (!rr.length) return `<p class="muted">${t('empty')}</p>`;
  return `<div class="scroll"><table class="board"><tr><th>${t('bName')}</th><th>${t('bComp')}</th><th>${t('bMis')}</th><th>${t('bBoss')}</th><th>${t('bAcc')}</th><th>${t('bUpd')}</th><th>${t('bWeak')}</th></tr>${rr.map(r => `<tr><td>${esc(r.name)}</td><td class="n">${esc(r.pct)}%</td><td class="n">${esc(r.missions ?? 0)}/${esc(r.of || PACKS[key].missions.length)}</td><td class="n">${r.boss == null ? '–' : esc(r.boss) + '%'}</td><td class="n">${r.acc == null ? '–' : esc(r.acc) + '%'}</td><td class="n">${esc(new Date(r.upd).toLocaleString())}</td><td>${(Array.isArray(r.weak) ? r.weak : []).map(id => esc(subName(key, id))).filter(Boolean).join(', ') || '–'}</td></tr>`).join('')}</table></div>`;
}
const boardTabs = key => `<div class="tabs" style="position:static">${PACK_KEYS.map(k => `<button class="${k === key ? 'on' : ''}" data-act="bsub" data-k="${k}">${esc(tx(PACKS[k].subject))}</button>`).join('')}</div>`;
let boardRows = [];
/* ---------- class leaderboard (Apps Script / Vercel) ---------- */
const SUBJ_KEYS = () => TAB_KEYS.slice();
const GRP = k => PACK_KEYS.filter(j => j === k || (PACKS[k].group && PACKS[j].group === PACKS[k].group));
const grpPct = (st, k, cur) => { const g = GRP(k); return Math.round(g.reduce((a, j) => a + (cur && j === BC.P.key ? cur : ((st[j] && st[j].pct) || 0)), 0) / g.length); };
function agoTxt(iso) {
  if (!iso) return L() === 'vi' ? 'chưa vào' : 'never';
  const d = new Date(iso), mins = Math.round((Date.now() - d) / 60000), vi = L() === 'vi';
  if (mins < 2) return vi ? 'vừa xong' : 'just now';
  if (mins < 60) return vi ? mins + ' phút trước' : mins + ' min ago';
  const h = Math.round(mins / 60); if (h < 24) return vi ? h + ' giờ trước' : h + ' h ago';
  const days = Math.round(h / 24); if (days < 7) return vi ? days + ' ngày trước' : days + ' days ago';
  return d.toLocaleDateString(vi ? 'vi-VN' : 'en-GB', {day: '2-digit', month: '2-digit'});
}
function boardCalc(rows) {
  const keys = SUBJ_KEYS();
  const out = rows.map(r => { const st = r.stats || {}; const per = keys.map(k => grpPct(st, k));
    const accs = PACK_KEYS.map(k => st[k] && st[k].acc).filter(v => v !== null && v !== undefined);
    return Object.assign({}, r, {per, done: Math.round(per.reduce((a, b) => a + b, 0) / keys.length), acc: accs.length ? Math.round(accs.reduce((a, b) => a + b, 0) / accs.length) : null}); });
  out.sort((a, b) => (b.done - a.done) || ((b.acc ?? -1) - (a.acc ?? -1)) || ((b.xp || 0) - (a.xp || 0)) || a.name.localeCompare(b.name));
  out.forEach((r, i) => r.rank = i && r.done === out[i - 1].done && r.acc === out[i - 1].acc && (r.xp || 0) === (out[i - 1].xp || 0) ? out[i - 1].rank : i + 1);
  return out;
}
function myAdvice(me) {
  const keys = SUBJ_KEYS(), vi = L() === 'vi', weak = [], todo = [];
  PACK_KEYS.forEach(k => { const P = PACKS[k], st = (me.stats || {})[k] || {};
    (st.weak || []).forEach(id => { const s = (P.subs || []).find(x => x.id === id); if (s) weak.push(`<b>${esc(tx(P.groupName || P.subject))}</b> · ${esc(s.no || '')} ${esc(tx(s))}`); }); });
  keys.forEach((k, i) => { if (me.per[i] < 100) todo.push({k, p: me.per[i]}); });
  todo.sort((a, b) => a.p - b.p);
  const tips = todo.slice(0, 2).map(x => `${vi ? 'Làm tiếp' : 'Continue'} <b>${esc(tx(PACKS[x.k].groupName || PACKS[x.k].subject))}</b> (${x.p}%)`);
  if (weak.length) tips.push(vi ? 'Vào nhiệm vụ cuối <b>Làm chủ / Ôn câu sai</b> để ôn các phần yếu' : 'Use the last mission (Mastery) to revise your weak sections');
  if (me.acc !== null && me.acc < 70) tips.push(vi ? 'Đọc lại phần Kiến thức trọng tâm trước khi làm bài để tăng % đúng' : 'Review Key knowledge before practising to raise your accuracy');
  return {weak, tips};
}
async function gasBoard() {
  const vi = L() === 'vi';
  openModal(`<h2 id="mtitle">🏆 ${vi ? 'Bảng xếp hạng lớp' : 'Class leaderboard'}</h2><div id="boardbox">${t('loading')}</div>`);
  try { R.stats[BC.P.key] = subjStats(); if (R.name) await gasPush(); } catch (e) {}
  let rows;
  try { rows = await gcall('getBoard'); } catch (e) { $('#boardbox').innerHTML = `<div class="info">${t('sync_err')}</div>`; return; }
  rows = (rows || []).filter(r => r.name === R.name || !/\(test\)/i.test(r.name));
  rows = rows.map(r => r.name === R.name ? Object.assign({}, r, {stats: Object.assign({}, r.stats, R.stats), last: new Date().toISOString(), xp: Math.max(r.xp || 0, PACK_KEYS.reduce((a, k) => a + ((R.subj[PACKS[k].store] || {}).xp || 0), 0))}) : r);
  const B = boardCalc(rows), me = B.find(r => r.name === R.name), n = B.length, keys = SUBJ_KEYS();
  let mine = '';
  if (me) { const adv = myAdvice(me);
    mine = `<div class="mecard"><div class="merank"><b>#${me.rank}</b><span>/ ${n}</span></div>
     <div class="mestats"><div><b>${me.done}%</b><span>${vi ? 'Hoàn thành' : 'Completed'}</span></div><div><b>${me.acc === null ? '–' : me.acc + '%'}</b><span>${vi ? 'Đúng' : 'Correct'}</span></div><div><b>${agoTxt(me.last)}</b><span>${vi ? 'Lần cuối vào' : 'Last visit'}</span></div></div>
     <div class="mesubj">${keys.map((k, i) => `<span>${esc(tx(PACKS[k].groupName || PACKS[k].subject))} <b>${me.per[i]}%</b></span>`).join('')}</div>
     <div class="meadv"><div><h4>⚠️ ${vi ? 'Đang yếu' : 'Weak points'}</h4>${adv.weak.length ? `<ul>${adv.weak.map(w => `<li>${w}</li>`).join('')}</ul>` : `<p class="muted">${vi ? 'Chưa có phần nào yếu – cứ tiếp tục!' : 'No weak sections yet – keep going!'}</p>`}</div>
      <div><h4>🎯 ${vi ? 'Cần cải thiện' : 'To improve'}</h4>${adv.tips.length ? `<ul>${adv.tips.map(w => `<li>${w}</li>`).join('')}</ul>` : `<p class="muted">${vi ? 'Đã hoàn thành tất cả – tuyệt vời!' : 'All done – excellent!'}</p>`}</div></div></div>`; }
  else mine = `<div class="info">${vi ? 'Chọn tên của em (biểu tượng tròn góc phải) để xem thứ hạng của mình.' : 'Choose your name (round icon, top right) to see your rank.'}</div>`;
  const medal = (r, d) => !d ? r : r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : r;
  $('#boardbox').innerHTML = mine + `<p class="muted" style="margin:10px 0 6px">${vi ? 'Xếp theo % hoàn thành cả 4 môn, rồi % đúng · hạn 04/01/2027' : 'Ranked by completion of all 4 subjects, then accuracy · deadline 4 Jan 2027'}</p>
   <div class="scroll"><table class="tbl lb"><thead><tr><th>#</th><th>${vi ? 'Tên' : 'Name'}</th><th>${vi ? 'Hoàn thành' : 'Done'}</th><th>${vi ? 'Đúng' : 'Correct'}</th><th>XP</th><th>${vi ? 'Lần cuối' : 'Last visit'}</th></tr></thead><tbody>
   ${B.map(r => `<tr class="${me && r.name === me.name ? 'me' : ''}"><td class="n">${medal(r.rank, r.done)}</td><td><b>${esc(r.name)}</b></td><td><span class="pbar" style="width:70px"><i style="width:${r.done}%"></i></span> ${r.done}%</td><td class="n">${r.acc === null ? '–' : r.acc + '%'}</td><td class="n">${r.xp || 0}</td><td>${agoTxt(r.last)}</td></tr>`).join('')}</tbody></table></div>`;
}
async function boardModal(key) {
  if (GAS) { gasBoard(); return; }
  key = key || boardKey || BC.P.key; boardKey = key;
  if (!cloud.db) { openModal(`<h2 id="mtitle">${t('boardT')}</h2><div class="info">${t('boardOff')}</div>${boardTabs(key)}${R.name ? boardTable([boardRow()], key) : ''}`); return; }
  if (!cloud.teacher) { openModal(`<h2 id="mtitle">${t('boardT')}</h2><p>${t('boardStudent')}</p>${boardTabs(key)}${boardTable([boardRow()], key)}<div class="info">${syncMsg()}</div>`); return; }
  openModal(`<h2 id="mtitle">${t('boardT')}</h2><p class="muted">${t('boardTeacher')}</p>${boardTabs(key)}<div id="boardbox">${t('loading')}</div>`);
  const tm = setTimeout(() => { const b = $('#boardbox'); if (b && b.textContent === t('loading')) b.textContent = t('empty'); }, 10000);
  try {
    const snap = await cloud.db.collection('board').get(); clearTimeout(tm);
    boardRows = snap.docs.map(d => d.data()).filter(r => r && r.name).sort((a, b) => String(a.name).localeCompare(String(b.name)));
    const dl = await window.claude.use('downloads');
    $('#boardbox').innerHTML = boardTable(boardRows, key) + `<div class="inrow" style="margin-top:12px">${dl ? `<button class="btn sm" data-act="csv">${t('csv')}</button>` : ''}<button class="btn ghost sm" data-act="copycsv">${t('copy')}</button></div>`;
  } catch (e) { clearTimeout(tm); $('#boardbox').innerHTML = `<div class="info">${t('sync_err')}</div>`; }
}
function howModal() {
  const vi = L() === 'vi';
  return `<h2 id="mtitle">${t('howT')}</h2><div class="howsteps">${T[L()].how.map(s => `<div>${s}</div>`).join('')}</div>
   <h3 style="margin-top:16px">${t('level')}</h3><div class="scroll"><table class="tbl"><tr><th>${t('level')}</th><th>XP</th></tr>${lvNames().map((l, i) => `<tr><td>${i + 1}. ${l}</td><td class="n">${LV[i]}+</td></tr>`).join('')}</table></div>
   <h3 style="margin-top:16px">${t('storage')}</h3><div class="info">${vi ? 'Tiến độ luôn được lưu trên trình duyệt này. Nếu bạn mở ứng dụng khi đã đăng nhập Claude (và được chia sẻ quyền phù hợp), tiến độ cũng đồng bộ với tài khoản và xuất hiện trên Bảng lớp học của giáo viên. Nếu không, giáo viên không thể theo dõi tập trung từ xa.' : 'Progress is always saved in this browser. If you open the app while signed in to Claude (with suitable access), it also syncs to your account and appears on your teacher’s Class Board. Otherwise your teacher cannot track it centrally from another device.'}</div>`;
}
function achIcon(k) { return `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#E8B85C" stroke="#243B53" stroke-width="2"/>${glyph({vocab:'cards',analyst:'chart',decision:'case',case:'search',perfect:'target',master:'trophy'}[k], 12, 12, 24)}</svg>`; }
function profileModal() {
  const lv = levelOf(S.xp), nxt = LV[lv + 1];
  return `<h2 id="mtitle">${t('profile')}</h2>
   <div class="field"><label for="nm"><b>${t('name')}</b></label><div class="inrow">${GAS ? nameSelect() : `<input id="nm" maxlength="60" value="${esc(R.name)}">`}<button class="btn sm" data-act="savename">${t('save')}</button></div><small class="muted">${t('nameHelp')}</small></div>
   <div class="kpis"><div class="kpi"><b>${lv + 1}</b><span>${lvNames()[lv]}</span></div><div class="kpi"><b>${S.xp}</b><span>XP${nxt ? ' · ' + (nxt - S.xp) + ' → ' + lvNames()[lv + 1] : ''}</span></div><div class="kpi"><b>${S.coins}</b><span>${t('coins')}</span></div><div class="kpi"><b>${S.own.length}/6</b><span>${t('tycoon')}</span></div></div>
   <h3>Achievements</h3><div class="achs">${BC.P.ach.map(k => `<div class="ach ${S.ach[k] ? '' : 'off'}">${achIcon(k)}<div>${achName(k)}</div><small class="muted">${achDesc(k)}</small></div>`).join('')}</div>
   <div class="info">${syncMsg()}</div><div id="resetbox"><button class="btn ghost sm" data-act="reset">${t('reset')}</button></div>`;
}
function bldSvg(i, own) { const c = ['#C77D63','#E8B85C','#438C83','#8a97a3','#5b7fa3','#243B53'][i]; const h = 22 + i * 6; return `<svg viewBox="0 0 80 64"><rect y="56" width="80" height="8" fill="#cdd6dc"/><rect x="${18}" y="${56 - h}" width="44" height="${h}" rx="3" fill="${own ? c : '#e6e1d5'}" stroke="#243B53" stroke-width="1.5"/>${Array.from({length: Math.floor(h / 10)}, (_, j) => `<rect x="25" y="${60 - h + j * 9}" width="8" height="5" fill="#DCE9DF"/><rect x="46" y="${60 - h + j * 9}" width="8" height="5" fill="#DCE9DF"/>`).join('')}</svg>`; }
function tycoonModal() {
  return `<h2 id="mtitle">${t('tycoon')}</h2><p>${t('tycoonHow')}</p><p><b>${IC.coin.replace('<svg', '<svg width="20" height="20" style="vertical-align:-4px"')} ${S.coins} ${t('coins')}</b></p>${skyline()}
   <div class="shop">${BLDS.map((b, i) => { const own = S.own.includes(b.k), prevOk = i === 0 || S.own.includes(BLDS[i - 1].k);
     return `<div class="it ${own ? 'own' : ''}">${bldSvg(i, own)}<div><b>${t('bld')[b.k]}</b></div><div class="muted">${b.c} ${t('coins')}</div>${own ? `<span class="donechip">✓ ${t('owned')}</span>` : `<button class="btn sm" data-act="buy" data-b="${b.k}" ${S.coins >= b.c && prevOk ? '' : 'disabled'}>${t('buy')}</button>${!prevOk ? `<div class="muted" style="font-size:12px">${t('need')}: ${t('bld')[BLDS[i - 1].k]}</div>` : ''}`}</div>`; }).join('')}</div>`;
}
const tb = k => (tth('bld') || T[L()].bld)[k];
function nameSelect() { return `<select id="nm" class="namesel"><option value="">${L() === 'vi' ? '— chọn tên —' : '— choose your name —'}</option>${gas.roster.map(n => `<option ${n === R.name ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`; }
function nameModal(then) {
  if (GAS) { openModal(`<h2 id="mtitle">${t('name')}</h2><p class="muted">${L() === 'vi' ? 'Chọn đúng tên của em. Tiến độ sẽ được lưu vào bảng theo dõi của lớp.' : 'Choose your own name. Your progress is saved to the class tracking sheet.'}</p><div class="field">${nameSelect()}</div><button class="btn gold" data-act="savename" data-then="${then || ''}">${t('letsgo')}</button>`); return; }
  openModal(`<h2 id="mtitle">${t('name')}</h2><p class="muted">${t('nameHelp')}</p><div class="field"><input id="nm" maxlength="60" value="${esc(R.name)}" autocomplete="name"></div><button class="btn gold" data-act="savename" data-then="${then || ''}">${t('letsgo')}</button>`);
  setTimeout(() => $('#nm')?.focus(), 50);
}

/* ================= routing ================= */
const route = {cur: 'city'};
function go(view, anchor) {
  if (view === 'chapter-6' || view === 'learn') { if (!R.name) { nameModal(view + (anchor ? '|' + anchor : '')); return; } }
  route.cur = view === 'chapter-6' ? 'ch6' : view;
  const h = view === 'city' ? '#city' : view === 'chapter-6' ? '#chapter-6' : '#learn';
  if (location.hash !== h) history.replaceState(null, '', h);
  render();
  if (anchor) setTimeout(() => jump(anchor), 30);
  else if (route.cur === 'city') setTimeout(() => { const n = $('#ch6node'); if (n) { const r = n.getBoundingClientRect(); scrollTo({top: scrollY + r.top - innerHeight / 2 + 40, behavior: 'instant'}); } }, 30);
  else scrollTo(0, 0);
}
function jump(id) { const e = document.getElementById(id); if (e) e.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); }
function render() {
  renderHeader();
  $$('.view').forEach(v => v.classList.remove('on'));
  if (route.cur === 'city') { renderCity(); $('#v-city').classList.add('on'); window.onscroll = null; }
  else if (route.cur === 'ch6') { renderCh6(); $('#v-ch6').classList.add('on'); window.onscroll = null; }
  else { renderLearn(); $('#v-learn').classList.add('on'); }
}
function rerenderKeep() {
  let anchor = null, off = 0;
  if (route.cur === 'learn') { for (const e of $$('#v-learn [id]')) { const r = e.getBoundingClientRect(); if (r.top > 60) { anchor = e.id; off = r.top; break; } } }
  render();
  if (anchor) { const e = document.getElementById(anchor); if (e) scrollTo(0, scrollY + e.getBoundingClientRect().top - off); }
}

/* ================= answer checking ================= */
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[-–_]/g, ' ').replace(/[^a-z0-9 .]/g, '').replace(/\s+/g, ' ').trim();
function parseNum(val) {
  let v = String(val).trim().replace(/[$%\s]/g, '').replace(/−/g, '-');
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)) v = v.replace(/,/g, ''); else v = v.replace(',', '.');
  const m = v.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2];
  return /^-?\d*\.?\d+$/.test(v) ? parseFloat(v) : NaN;
}
function checkInput(key, el) {
  const id = key.includes(':') ? key.split(':')[1] : key, q = QBY[id], st = (S.ans[key] ||= {});
  const inp = document.querySelector(`input[data-k="${CSS.escape(key)}"]`); if (!inp || st.c) return;
  const val = inp.value.trim(); if (!val) return;
  if (val === st.val && st.lw != null) return;
  st.val = val; let ok;
  ok = window.CHK ? CHK.ansOK(q, val) : (q.type === 'calc' ? Math.abs(parseNum(val) - q.ans) <= (q.tol || 0.001) : q.ans.some(a => norm(a) === norm(val)));
  if (!ok) st.lw = 1;
  recordSingle(q, key, ok, el || inp);
  refreshCard(key);
}

/* ================= events ================= */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-subj],[data-go],[data-modal],[data-lang],[data-close],[data-act],[data-jump],[data-ch],[data-mis]');
  if (!el) { if (e.target.id === 'modal') closeModal(); return; }
  if (el.dataset.go) { e.preventDefault(); closeModal(); go(el.dataset.go); return; }
  if (el.dataset.close !== undefined) { closeModal(); return; }
  if (el.dataset.subj) { const P = PACKS[el.dataset.subj]; activate(P && P.group && R.grp && PACKS[R.grp[P.group]] ? R.grp[P.group] : el.dataset.subj); save(); go('city'); return; }
  if (el.dataset.lang) { R.lang = el.dataset.lang; save(); rerenderKeep(); if (!$('#modal').hidden) { const m = $('#mbody').dataset.m; if (m) openSaved(m); } return; }
  if (el.dataset.modal) { openSaved(el.dataset.modal); return; }
  if (el.dataset.jump) { e.preventDefault(); jump(el.dataset.jump); return; }
  if (el.dataset.ch) { const c = BC.chapters[+el.dataset.ch]; if (c.status === 'open') { if (c.pack && c.pack !== BC.P.key && PACKS[c.pack]) { activate(c.pack); save(); } go('chapter-6'); } else toast(t(c.status === 'closed' ? 'closedMsg' : 'soonMsg', {n: c.code || c.n})); return; }
  if (el.dataset.mis && !el.dataset.act) { const n = +el.dataset.mis, st = mstate(n); if (!st.unlocked) { toast(t('lockMsg', {n: n - 1})); return; } go('learn', MIS[n - 1].anchor); return; }
  const a = el.dataset.act, key = el.dataset.k;
  const qid = key ? (key.includes(':') ? key.split(':')[1] : key) : null, q = qid ? QBY[qid] : null;
  if (a === 'opt') { const i = +el.dataset.i, st = (S.ans[key] ||= {}); if (st.c) return; const ok = i === q.ans; if (!ok) { (st.w ||= []).push(i); st.lw = i; } recordSingle(q, key, ok, el); refreshCard(key); }
  else if (a === 'mopt') { const i = +el.dataset.i, s = (TMP.sel[key] ||= []); const k = s.indexOf(i); k < 0 ? s.push(i) : s.splice(k, 1); refreshCardSoft(key); }
  else if (a === 'mcheck') { const s = TMP.sel[key] || []; if (!s.length) return; const st = (S.ans[key] ||= {}); const ok = s.length === q.ans.length && q.ans.every(i => s.includes(i)); if (!ok) st.lw = q.ans.filter(i => !s.includes(i)).length + s.filter(i => !q.ans.includes(i)).length; recordSingle(q, key, ok, el); refreshCard(key); }
  else if (a === 'inpchk') checkInput(key, el);
  else if (a === 'pm') { const inp = document.querySelector(`input[data-k="${CSS.escape(key)}"]`); if (inp && !inp.disabled) { const v = inp.value.trim(); inp.value = /^[-−–]/.test(v) ? v.replace(/^[-−–]\s*/, '') : '-' + v; inp.focus(); (S.ans[key] ||= {}).draft = inp.value; } }
  else if (a === 'say') { speak(el.dataset.text); }
  else if (a === 'bitog') { R.bi = !R.bi; save(); renderHeader(); $$('.bitog').forEach(b => { b.setAttribute('aria-pressed', !!R.bi); b.textContent = L() === 'vi' ? (R.bi ? 'Song ngữ: Bật' : 'Song ngữ: Tắt') : (R.bi ? 'Bilingual: On' : 'Bilingual: Off'); }); }
  else if (a === 'hint') { const st = (S.ans[key] ||= {}); const i = +el.dataset.i; if (i >= (st.hn || 0)) { st.hn = i + 1; S.hints++; } refreshCardSoft(key, true); }
  else if (a === 'model') { TMP.model[key] = !TMP.model[key]; refreshCardSoft(key); }
  else if (a === 'selfsave') { const st = (S.ans[key] ||= {}); if (!st.done) pend('self'); st.done = true; const H = hist(qid); if (!H.x) { H.x = 1; addXP(5, el); } refreshCard(key); }
  else if (a === 'chip') { TMP.sortSel[key] = TMP.sortSel[key] === +el.dataset.i ? null : +el.dataset.i; refreshCardSoft(key); }
  else if (a === 'bkt') { const i = TMP.sortSel[key]; if (i == null) return; placeChip(key, i, +el.dataset.j, el); }
  else if (a === 'read') { S.read[el.dataset.s] = !S.read[el.dataset.s]; if (S.read[el.dataset.s]) pend('read'); checkMissions(); save(); renderHeader(); el.outerHTML = `<button class="btn ${S.read[el.dataset.s] ? 'ghost' : ''} sm" data-act="read" data-s="${el.dataset.s}">${S.read[el.dataset.s] ? '✓ ' + t('readDone') : t('markRead')}</button>`; refreshMstats(); }
  else if (a === 'flip') { TMP.flip = !TMP.flip; const v = BC.vocab[TMP.flash]; if (TMP.flip && !S.fl[v.id]) { S.fl[v.id] = 1; checkMissions(); save(); renderHeader(); refreshMstats(); } $('#flashbox').outerHTML = flashHtml(); }
  else if (a === 'fprev' || a === 'fnext') { TMP.flash = (TMP.flash + (a === 'fnext' ? 1 : -1) + BC.vocab.length) % BC.vocab.length; TMP.flip = false; $('#flashbox').outerHTML = flashHtml(); }
  else if (a === 'vt') { TMP.mround.sel = el.dataset.id; $('#marketbox').outerHTML = marketHtml(); }
  else if (a === 'vd') { const R = TMP.mround; if (!R.sel) { toast(L() === 'vi' ? 'Hãy chọn một thuật ngữ trước.' : 'Pick a term first.'); return; }
    const id = R.sel, ok = el.dataset.id === id, pid = 'vm-' + id, H = hist(pid); H.a++; ok ? H.c++ : H.i++;
    const vm = (S.vm[id] ||= {}); if (vm.f === undefined && !R.miss[id]) { if (ok) vm.f = true; }
    if (!ok) { R.miss[id] = 1; if (vm.f === undefined) vm.f = false; if (H.f === null) H.f = 0; el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 400); save(); return; }
    if (H.f === null) H.f = 1; vm.ok = true; R.ok.push(id); R.sel = null; award(pid, !R.miss[id], el); checkMissions(); save(); renderHeader(); refreshMstats(); $('#marketbox').outerHTML = marketHtml(); }
  else if (a === 'vnew') { marketRound(); $('#marketbox').outerHTML = marketHtml(); }
  else if (a === 'retry') { const n = +el.dataset.n; for (const qq of qOf(n)) if (isAuto(qq)) delete S.ans[qq.id]; if (n === 2) { for (const v of BC.vocab) delete S.vm[v.id]; TMP.mround = null; } save(); rerenderKeep(); }
  else if (a === 'round') { buildRound(); save(); const box = $('[data-weak]'); if (box) box.outerHTML = weakHtml(); }
  else if (a === 'savename') { const v = ($('#nm')?.value || '').trim(); if (!v) { $('#nm')?.focus(); return; }
    if (GAS) { closeModal(); gasPush(); gasSwitch(v, el.dataset.then); return; } R.name = v.slice(0, 60); save(); if (cloud.db) push(); renderHeader(); closeModal(); const th = el.dataset.then; if (th) { const [vw, an] = th.split('|'); go(vw, an); } }
  else if (a === 'reset') { $('#resetbox').innerHTML = `<p>${t('resetQ')}</p><button class="btn sm" style="background:var(--bad);box-shadow:0 4px 0 #8a3b2a" data-act="resetyes">${t('yes')}</button> <button class="btn ghost sm" data-act="resetno">${t('no')}</button>`; }
  else if (a === 'resetno') { openSaved('profile'); }
  else if (a === 'resetyes') { R.subj[BC.P.store] = fresh(); activate(BC.P.key); save(); if (cloud.db) push(); closeModal(); go('city'); }
  else if (a === 'buy') { const b = BLDS.find(x => x.k === el.dataset.b); if (b && S.coins >= b.c && !S.own.includes(b.k)) { S.coins -= b.c; S.own.push(b.k); save(); renderHeader(); toast(`${tb(b.k)} ✓`); openSaved('tycoon'); if (route.cur === 'ch6') renderCh6(); } }
  else if (a === 'csv') { window.claude.use('downloads').then(dl => dl && dl.save({filename: 'class-board-' + boardKey + '.csv', data: csvOf(boardRows, boardKey)})).catch(() => toast('CSV ✕')); }
  else if (a === 'bsub') { boardKey = key; boardModal(key); }
  else if (a === 'copycsv') { navigator.clipboard?.writeText(csvOf(boardRows, boardKey)).then(() => toast(t('copied'))).catch(() => toast('✕')); }
});
function refreshCardSoft(key) { const q = QBY[key.includes(':') ? key.split(':')[1] : key], ctx = key.includes(':') ? key.split(':')[0] : ''; const el = document.getElementById('q-' + key.replace(':', '-')); if (el) el.outerHTML = qCard(q, ctx); save(); }
function placeChip(key, i, j, el) {
  const id = key.includes(':') ? key.split(':')[1] : key, q = QBY[id], st = (S.ans[key] ||= {});
  const ok = q.ans[i] === j; if (!ok) st.lw = 1; else delete st.lw;
  recordRow(q, key, i, ok, el); TMP.sortSel[key] = null; refreshCard(key);
}
function openSaved(m) {
  $('#mbody').dataset.m = m;
  if (m === 'progress') openModal(progressModal());
  else if (m === 'board') boardModal();
  else if (m === 'how') openModal(howModal());
  else if (m === 'profile') openModal(profileModal());
  else if (m === 'tycoon') openModal(tycoonModal());
  $('#mbody').dataset.m = m;
}
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.act === 'msel') { const key = el.dataset.k, i = +el.dataset.i, q = QBY[key.includes(':') ? key.split(':')[1] : key]; if (el.value === '') return; const v = +el.value; const st = (S.ans[key] ||= {}); st.r ||= {}; (st.r[i] ||= {}).v = v; recordRow(q, key, i, v === q.ans[i], el); refreshCard(key); }
  else if (el.dataset.act === 'inp') checkInput(el.dataset.k, el);
  else if (el.dataset.act === 'sc') { const st = (S.ans[el.dataset.k] ||= {}); st.sc ||= []; const i = +el.dataset.i; const k = st.sc.indexOf(i); el.checked ? (k < 0 && st.sc.push(i)) : (k >= 0 && st.sc.splice(k, 1)); save(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
  const el = e.target;
  if (e.key === 'Enter' && el.dataset?.act === 'inp') { e.preventDefault(); checkInput(el.dataset.k, el); }
  if (e.key === 'Enter' && el.id === 'nm') { e.preventDefault(); $('[data-act="savename"]')?.click(); }
  if ((e.key === 'Enter' || e.key === ' ') && (el.matches?.('.node,[data-act="flip"],.bkt'))) { e.preventDefault(); el.click(); }
});
let txtTimer;
document.addEventListener('input', e => { const el = e.target; if (el.dataset.act === 'inp' && el.dataset.k) { (S.ans[el.dataset.k] ||= {}).draft = el.value; clearTimeout(txtTimer); txtTimer = setTimeout(save, 600); return; } if (el.dataset.act === 'txt') { (S.ans[el.dataset.k] ||= {}).text = el.value; clearTimeout(txtTimer); txtTimer = setTimeout(save, 600); } });
/* drag & drop for sorting (desktop); tap-to-place works everywhere */
document.addEventListener('dragstart', e => { const c = e.target.closest?.('[data-act="chip"]'); if (c) { e.dataTransfer.setData('text/plain', c.dataset.k + '|' + c.dataset.i); } });
document.addEventListener('dragover', e => { const b = e.target.closest?.('.bkt'); if (b) { e.preventDefault(); b.classList.add('over'); } });
document.addEventListener('dragleave', e => { const b = e.target.closest?.('.bkt'); if (b) b.classList.remove('over'); });
document.addEventListener('drop', e => { const b = e.target.closest?.('.bkt'); if (!b) return; e.preventDefault(); b.classList.remove('over'); const [k, i] = (e.dataTransfer.getData('text/plain') || '').split('|'); if (k === b.dataset.k && i !== undefined) placeChip(k, +i, +b.dataset.j, b); });
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h === 'city' || h === 'chapter-6' || h === 'learn') go(h); });
window.addEventListener('resize', () => { const hh = $('header.top').offsetHeight; document.documentElement.style.setProperty('--hh', hh + 'px'); });

/* ================= start ================= */
const h0 = location.hash.slice(1);
activate(R.cur);
route.cur = h0 === 'chapter-6' ? 'ch6' : h0 === 'learn' ? 'learn' : 'city';
if (route.cur !== 'city' && !R.name) route.cur = 'city';
render();
if (route.cur === 'city') setTimeout(() => { const n = $('#ch6node'); if (n) { const r = n.getBoundingClientRect(); scrollTo({top: scrollY + r.top - innerHeight / 2 + 40, behavior: 'instant'}); } }, 60);
if (GAS) {
  gcall('getStudents').then(list => { gas.roster = list || []; if (!R.name || !gas.roster.includes(R.name)) { R.name = ''; nameModal(); } else gasSwitch(R.name); }).catch(() => { gas.status = 'err'; });
  window.addEventListener('beforeunload', () => { if (Object.keys(gas.pend).length) gasPush(); });
} else initCloud();
/* ===== ARENA START ===== */
/* ===== 9I1 IGCSE Learning Arena – weekly home screen (layout and art adapted from the 10I1 Learning Arena) =====
   Loaded after app.js; uses its globals (R, PACKS, activate, go, render, save, gcall, GAS, gas …).
   Weeks: Week 2 Term 3 (21/12) · Week 3 Term 3 (28/12) · Week 4 Term 3 = Midterm 3 (04/01).
   Coursework mark (CAT, thang 10) = average "% correct" of Weeks 2–3 for each subject + up to 1 point (10%) for logging in every day. */
(function () {
const ICON = {
  flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#ff8a1f"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1.5-2.5.2 1 .8 1.5 1.5 1.5 0-1.5-.5-2.5 0-4z" fill="#ffd34d"/></svg>',
  star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#ffc928" stroke="#e09a00" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  gem:'<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#4fc3f7" stroke="#1e88c7" stroke-width="1.2" stroke-linejoin="round"/><path d="M2 9h20M9 3l3 18 3-18" stroke="#1e88c7" stroke-width="1" fill="none"/></svg>',
  home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="#e85a4f" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" fill="#fff"/><rect x="3" y="5" width="18" height="5" rx="2" fill="#e85a4f"/><path d="M7 14l2 2 4-4M14 16h4" stroke="#2fa45a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  trophy:'<svg viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#ffc928"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" stroke="#ffc928" stroke-width="2" fill="none"/><rect x="10" y="13" width="4" height="4" fill="#e09a00"/><rect x="7" y="17" width="10" height="4" rx="1" fill="#a86b00"/></svg>',
  chart:'<svg viewBox="0 0 24 24"><rect x="3" y="13" width="4" height="8" rx="1" fill="#ffc928"/><rect x="10" y="8" width="4" height="13" rx="1" fill="#4fc3f7"/><rect x="17" y="3" width="4" height="18" rx="1" fill="#5fcf6c"/></svg>',
  gift:'<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="12" rx="2" fill="#e85a4f"/><rect x="2" y="7" width="20" height="4" rx="1" fill="#ff7b6e"/><path d="M12 7v14" stroke="#ffc928" stroke-width="3"/><path d="M12 7c-2-4-6-3-5 0zM12 7c2-4 6-3 5 0z" fill="#ffc928"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M2 5c4-1 7 0 10 2v13c-3-2-6-3-10-2z" fill="#fff"/><path d="M22 5c-4-1-7 0-10 2v13c3-2 6-3 10-2z" fill="#ffe7b0"/><path d="M5 9h4M5 12h4M15 9h4M15 12h4" stroke="#c98a2b" stroke-width="1.2"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" fill="#fff"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#fff" stroke-width="2.5" fill="none"/><circle cx="12" cy="15" r="1.6" fill="#7d8096"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff"/></svg>'
};
function fluffPath(cx, cy, r, n, amp){
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (!i) { d += 'M' + x.toFixed(1) + ' ' + y.toFixed(1); continue; }
    const m = (i - 0.5) / n * Math.PI * 2;
    d += ' Q' + (cx + Math.cos(m) * (r + amp)).toFixed(1) + ' ' + (cy + Math.sin(m) * (r + amp)).toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + 'Z';
}
const BODY = fluffPath(60, 70, 38, 18, 6), CAP = fluffPath(60, 46, 22, 10, 4);
function mascot(s, sz){
  const acc = {
    math: '<path d="M38 36 L64 -4 L84 36Z" fill="#2f4fae"/><path d="M44 34 Q61 40 80 34" stroke="#ffc928" stroke-width="4" fill="none"/><path d="M62 12l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" fill="#ffc928"/><g transform="translate(84 70) rotate(12)"><rect width="22" height="28" rx="4" fill="#2f6fde" stroke="#173f99" stroke-width="2"/><rect x="4" y="4" width="14" height="6" rx="1" fill="#c9f2d4"/><g fill="#fff"><rect x="4" y="13" width="4" height="4" rx="1"/><rect x="10" y="13" width="4" height="4" rx="1"/><rect x="4" y="19" width="4" height="4" rx="1"/><rect x="10" y="19" width="4" height="4" rx="1"/><rect x="16" y="13" width="3" height="10" rx="1"/></g></g>',
    sci: '<rect x="30" y="40" width="60" height="7" rx="3" fill="#6b4a2f"/><circle cx="47" cy="44" r="10" fill="#bfe9ff" stroke="#a87a3c" stroke-width="4"/><circle cx="73" cy="44" r="10" fill="#bfe9ff" stroke="#a87a3c" stroke-width="4"/><circle cx="44" cy="41" r="3" fill="#fff"/><circle cx="70" cy="41" r="3" fill="#fff"/><g transform="translate(88 64)"><path d="M6 0h10v10l9 18a4 4 0 0 1-4 6H1a4 4 0 0 1-4-6l9-18z" fill="#fff" stroke="#8a4fd8" stroke-width="2.5"/><path d="M-1 24h22l2 4a3 3 0 0 1-3 4H0a3 3 0 0 1-3-4z" fill="#b57bff"/><circle cx="12" cy="20" r="2" fill="#d6b4ff"/></g>',
    eng: '<path d="M26 66 Q26 22 60 22 Q94 22 94 66" stroke="#3a3f5c" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="18" y="58" width="16" height="24" rx="8" fill="#5a6fd6" stroke="#3a3f5c" stroke-width="3"/><rect x="86" y="58" width="16" height="24" rx="8" fill="#5a6fd6" stroke="#3a3f5c" stroke-width="3"/><g transform="translate(86 6)"><path d="M0 8a10 10 0 0 1 10-10h14a10 10 0 0 1 10 10v4a10 10 0 0 1-10 10H12l-8 6 2-6a10 10 0 0 1-6-8z" fill="#7b8cff"/><circle cx="10" cy="10" r="2.4" fill="#fff"/><circle cx="17" cy="10" r="2.4" fill="#fff"/><circle cx="24" cy="10" r="2.4" fill="#fff"/></g>',
    bus: '<path d="M54 92 L60 86 L66 92 L60 110Z" fill="#d9434b"/><g transform="translate(-6 78)"><rect width="28" height="20" rx="3" fill="#8a5a2b" stroke="#5e3a17" stroke-width="2"/><path d="M9 0v-4h10v4" stroke="#5e3a17" stroke-width="3" fill="none"/><rect x="12" y="8" width="4" height="4" fill="#ffc928"/></g>'
  }[s] || '';
  const eyes = s === 'bus'
    ? '<circle cx="48" cy="66" r="3.4" fill="#2b2420"/><circle cx="72" cy="66" r="3.4" fill="#2b2420"/><circle cx="48" cy="66" r="10" fill="none" stroke="#3a2a20" stroke-width="3"/><circle cx="72" cy="66" r="10" fill="none" stroke="#3a2a20" stroke-width="3"/><path d="M58 66h4" stroke="#3a2a20" stroke-width="3"/>'
    : '<path d="M42 67 Q48 60 54 67M66 67 Q72 60 78 67" stroke="#2b2420" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  return `<svg viewBox="-10 -10 140 130" width="${sz}" height="${sz}" aria-hidden="true"><ellipse cx="60" cy="112" rx="30" ry="5" fill="#0002"/><g class="float"><circle cx="32" cy="38" r="9" fill="#e9b47e"/><circle cx="88" cy="38" r="9" fill="#e9b47e"/><circle cx="32" cy="38" r="4.5" fill="#f7c4bd"/><circle cx="88" cy="38" r="4.5" fill="#f7c4bd"/><path d="${BODY}" fill="#fffaf3" stroke="#eadbc8" stroke-width="2"/><path d="${CAP}" fill="#eab47c"/>${eyes}<ellipse cx="40" cy="78" rx="6" ry="4" fill="#f7a6a0" opacity=".75"/><ellipse cx="80" cy="78" rx="6" ry="4" fill="#f7a6a0" opacity=".75"/><path d="M54 78 q3 4 6 0 q3 4 6 0" stroke="#2b2420" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="88" rx="8" ry="6" fill="#fffaf3" stroke="#eadbc8" stroke-width="2"/><ellipse cx="90" cy="88" rx="8" ry="6" fill="#fffaf3" stroke="#eadbc8" stroke-width="2"/>${acc}</g></svg>`;
}
const nest = (s, x, y, w) => mascot(s, w).replace('<svg ', `<svg x="${x}" y="${y}" `);
const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 C-6 -40 10 -70 -4 -110" stroke="#7a4b2a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-4 -80 C20 -100 40 -100 60 -120M-2 -60 C-30 -80 -50 -80 -70 -100" stroke="#7a4b2a" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="#f8b9d4"><circle cx="-10" cy="-130" r="40"/><circle cx="40" cy="-130" r="34"/><circle cx="-60" cy="-110" r="30"/><circle cx="60" cy="-100" r="26"/><circle cx="10" cy="-160" r="30"/></g><g fill="#fcd6e6"><circle cx="-20" cy="-145" r="18"/><circle cx="35" cy="-145" r="14"/><circle cx="-55" cy="-120" r="12"/></g></g>`;
const island = (x, y, col, s) => `<g transform="translate(${x} ${y})"><path d="M-130 0 Q-110 90 -30 130 Q0 150 30 130 Q110 90 130 0Z" fill="#b5aca2"/><path d="M0 0 L130 0 Q110 90 30 130 Q0 150 0 140Z" fill="#9a9189"/><path d="M-60 40 L-40 90 M30 30 L50 100 M-10 60 L0 120" stroke="#8a8178" stroke-width="3"/><ellipse cx="0" cy="0" rx="132" ry="34" fill="#d9d3c8"/><ellipse cx="0" cy="-4" rx="120" ry="28" fill="#89c96b"/><ellipse cx="0" cy="-6" rx="70" ry="16" fill="${col}" opacity=".55" class="glow"/>${nest(s, -78, -158, 156)}</g>`;
const SCENE = `<svg viewBox="0 0 1200 640" role="img" aria-label="Learning arena with four floating islands: Maths, Science, ESL and Business">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec8f2"/><stop offset=".6" stop-color="#d7f0ff"/><stop offset="1" stop-color="#f3fbff"/></linearGradient>
<radialGradient id="cry" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient>
<linearGradient id="fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f8ff"/><stop offset="1" stop-color="#9fdcf5"/></linearGradient></defs>
<rect width="1200" height="640" fill="url(#sky)"/>
<g fill="#fff" opacity=".9"><ellipse cx="180" cy="90" rx="70" ry="22"/><ellipse cx="215" cy="74" rx="40" ry="22"/><ellipse cx="980" cy="70" rx="80" ry="22"/><ellipse cx="1020" cy="54" rx="44" ry="22"/></g>
<path d="M0 300 L120 170 L210 250 L330 120 L450 260 L560 190 L640 250 L760 130 L880 240 L1000 150 L1120 230 L1200 180 V420 H0Z" fill="#a9c3e3"/>
<path d="M330 120 L360 160 L345 158 L330 175 L312 158 L300 160Z M760 130 L790 170 L772 168 L760 182 L746 168 L732 170Z M1000 150 L1026 185 L1012 183 L1000 196 L988 183 L976 185Z M120 170 L144 200 L130 198 L120 210 L110 198 L98 200Z" fill="#fff"/>
<path d="M0 360 Q200 280 400 330 T800 320 T1200 330 V640 H0Z" fill="#8fcf7a"/>
<g transform="translate(600 40)"><rect x="-70" y="60" width="140" height="80" fill="#f4efe6"/><rect x="-100" y="30" width="34" height="110" fill="#ece5d9"/><rect x="66" y="30" width="34" height="110" fill="#ece5d9"/><rect x="-22" y="0" width="44" height="140" fill="#f7f3eb"/><path d="M-104 30 L-83 -14 L-62 30Z M62 30 L83 -14 L104 30Z" fill="#5d7fd8"/><path d="M-26 0 L0 -50 L26 0Z" fill="#e85a7a"/><path d="M0 -50 V-70 L16 -64 L0 -58" fill="#e85a4f" stroke="#7a4b2a" stroke-width="2"/><rect x="-10" y="100" width="20" height="40" rx="10" fill="#8a6a4a"/><g fill="#7ab8e8"><rect x="-90" y="60" width="12" height="16" rx="6"/><rect x="78" y="60" width="12" height="16" rx="6"/><rect x="-6" y="30" width="12" height="16" rx="6"/></g></g>
<rect x="250" y="250" width="26" height="160" fill="url(#fall)" opacity=".9"/><rect x="930" y="250" width="22" height="150" fill="url(#fall)" opacity=".9"/>
<path d="M440 640 L500 420 L700 420 L760 640Z" fill="#e8e0d2"/><g stroke="#cfc4b2" stroke-width="3"><path d="M490 460 H710 M478 500 H722 M466 540 H734 M454 580 H746 M446 620 H754"/></g>
<ellipse cx="600" cy="420" rx="110" ry="28" fill="#d8cfbf"/><ellipse cx="600" cy="414" rx="90" ry="20" fill="#f1d27a"/>
<circle cx="600" cy="330" r="110" fill="url(#cry)" class="glow"/>
<path d="M600 250 L640 320 L600 410 L560 320Z" fill="#9a6cff"/><path d="M600 250 L640 320 L600 330Z" fill="#c7a8ff"/><path d="M600 250 L560 320 L600 330Z" fill="#7d4fe6"/>
<g transform="translate(600 210)"><path d="M-60 0 Q-30 -20 0 0 Q30 -20 60 0 L60 30 Q30 12 0 30 Q-30 12 -60 30Z" fill="#fff5d6" stroke="#e0a82e" stroke-width="3"/><path d="M0 0 V30" stroke="#e0a82e" stroke-width="3"/></g>
${island(300, 240, '#2f6fde', 'math')}${island(900, 240, '#8a4fd8', 'sci')}${island(290, 470, '#e0484f', 'eng')}${island(910, 470, '#2fa45a', 'bus')}
${tree(80, 620, 1.1)}${tree(1130, 640, 1.2)}
<g fill="#f8b9d4"><ellipse class="petal" cx="900" cy="20" rx="5" ry="3"/><ellipse class="petal" cx="500" cy="-20" rx="5" ry="3" style="animation-delay:-3s"/><ellipse class="petal" cx="1150" cy="40" rx="5" ry="3" style="animation-delay:-6s"/><ellipse class="petal" cx="300" cy="-10" rx="5" ry="3" style="animation-delay:-4.5s"/></g>
<g><circle cx="200" cy="625" r="10" fill="#9b8cf0"/><circle cx="215" cy="618" r="9" fill="#b6a9ff"/><circle cx="1000" cy="628" r="10" fill="#f78fb3"/><circle cx="1016" cy="620" r="8" fill="#ffd0e0"/><circle cx="380" cy="630" r="8" fill="#ffd34d"/><circle cx="820" cy="630" r="8" fill="#ffd34d"/></g>
</svg>`;
const PLATES = {math:[25, 46], sci:[75, 46], eng:[24, 82], bus:[76, 82]};
const CHEST = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="38" ry="6" fill="#0002"/><path d="M14 44 Q14 18 50 18 Q86 18 86 44Z" fill="#8a4fd8" stroke="#5a2ea0" stroke-width="3"/><rect x="14" y="44" width="72" height="40" rx="4" fill="#9b5fe6" stroke="#5a2ea0" stroke-width="3"/><rect x="10" y="40" width="80" height="10" rx="3" fill="#f5c443" stroke="#b07a10" stroke-width="2"/><rect x="42" y="44" width="16" height="18" rx="3" fill="#f5c443" stroke="#b07a10" stroke-width="2"/><path d="M26 22v62M74 22v62" stroke="#f5c443" stroke-width="5"/><circle cx="50" cy="54" r="3" fill="#7a4b00"/></svg>';
const badgeSvg = c => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4l7 6 9-1 2 9 8 5-4 8 4 8-8 5-2 9-9-1-7 6-7-6-9 1-2-9-8-5 4-8-4-8 8-5 2-9 9 1z" fill="${c}"/><circle cx="30" cy="30" r="13" fill="#fff8"/><path d="M30 21l3 6 6 .8-4.4 4.2 1 6-5.6-3-5.6 3 1-6-4.4-4.2 6-.8z" fill="#fff"/></svg>`;

/* ---------- plan ---------- */
const CLASS = '9I1';
const SUBJ = [
  {id: 'math', name: 'Maths', vi: 'Toán', code: '0580', col: '#2f6fde'},
  {id: 'sci', name: 'Science', vi: 'Khoa học', code: '0654', col: '#8a4fd8'},
  {id: 'eng', name: 'ESL', vi: 'Tiếng Anh', code: '0510', col: '#e0484f'},
  {id: 'bus', name: 'Business', vi: 'Kinh doanh', code: '0450', col: '#2fa45a'}
];
/* one unit (pack) per subject per week. A week opens 0:00 on its date and closes 23:59 on its last Sunday;
   after it closes students can only look back (Week 1 = trial, not shown). */
const WEEKS = [
  {w: 2, open: '2026-12-16', start: '2026-12-21', close: '2027-01-05', term: 'Week 2 · Term 3', units: {math: 'math', sci: 'science', eng: 'english9', bus: 'business'}},
  {w: 3, open: '2026-12-23', start: '2026-12-28', close: '2027-01-05', term: 'Week 3 · Term 3', units: {math: 'math9', sci: 'science2', eng: 'english10', bus: 'business7'}},
  {w: 4, open: '2027-01-04', start: '2027-01-04', close: '2027-01-10', term: 'Week 4 · Term 3 · Midterm 3', mid: true, units: {}}
];
/* coursework (CAT) columns: CAT 1 = average of Weeks 2 and 3 (both due 05/01/2027); CAT 2 = Week 4 */
const CATS = [
  {n: 1, weeks: [2, 3], from: '2026-12-16', to: '2027-01-05'},
  {n: 2, weeks: [4], from: '2027-01-04', to: '2027-01-10'}
];
const MAXT = 3, BONUS = 10, BONUS_DAYS = 7, LRN_WARN = 50, ACC_WARN = 60;
/* optional Midterm 3 review (Week 3 Science): finishing all questions adds 15% (1.5 points) to Science CAT 1 */
const REV = {pk: 'science2', cat: 1, sid: 'sci', add: 1.5, due: '2027-01-05'};
const revIds = () => Object.values(QALL).filter(q => q.rv).map(q => q.id);
function revInfo() { const ids = revIds(); let ans = 0, cor = 0; ids.forEach(id => { const f = ansF('rv:' + id); if (f != null) { ans++; cor += f; } }); return {n: ids.length, ans, cor, done: ids.length > 0 && ans === ids.length}; }
const revDone = st => { const r = statOf(st, REV.pk).rv; return !!(r && r.n && r.ans >= r.n); };
const DAY = 86400000;
const today = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Ho_Chi_Minh'}).format(new Date());
const dnum = s => Math.round(new Date(s + 'T00:00:00Z').getTime() / DAY);
const dstr = n => new Date(n * DAY).toISOString().slice(0, 10);
const ddmm = s => s.slice(8, 10) + '/' + s.slice(5, 7);
const dmy = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
const vi = () => L() === 'vi';
const bi = (en, v) => vi() ? v : en;
const $a = s => document.querySelector('#arena ' + s);
const isTest = () => /\(test\)/i.test(R.name || '');
const wOpen = W => isTest() || today() >= W.open;
const wClosed = W => !!W && !isTest() && today() > W.close;
const openWeeks = () => WEEKS.filter(wOpen);
const curWeekIdx = () => { let k = 0; WEEKS.forEach((W, i) => { if (today() >= W.open && Object.keys(W.units).length) k = i; }); return k; };
const weekOfPk = pk => WEEKS.find(W => Object.values(W.units).includes(pk));
const pkClosed = pk => wClosed(weekOfPk(pk));
let selW = curWeekIdx(), page = 'home', curPk = null, curB = 0, mockMode = 'p', boardCache = null, boardAt = 0, timerT = null, testKind = 'mk';

/* ---------- the 3 tasks of a unit (works on the active pack: call useUnit first) ---------- */
function ansF(key) {   /* first-try result of a question in the current attempt: 1, 0, a fraction, or null if not answered */
  const st = S.ans[key]; if (!st) return null;
  if (st.f !== undefined) return st.f ? 1 : 0;
  if (st.r) { const q = QALL[key.split(':').pop()]; const n = q ? (q.rows || q.items).en.length : 0; const fs = Object.values(st.r).filter(x => x.f !== undefined); return n && fs.length === n ? fs.filter(x => x.f).length / n : null; }
  return null;
}
const quizIds = pk => UNITS[pk].branches.flatMap(b => b.q).filter(id => QALL[id] && QALL[id].type !== 'struct');
function quizInfo(pk) {
  const ids = quizIds(pk), qz = S.qz || {}; let ans = 0, cor = 0;
  ids.forEach(id => { const f = ansF(id); if (f != null) { ans++; cor += f; } });
  const n = ids.length, arch = qz.tries || 0, cur = n ? cor / n : 0;
  return {n, ans, cor, arch, attempt: arch + 1, cur, pct: Math.max(qz.best || 0, cur), bestN: Math.round(Math.max(qz.best || 0, cur) * n), done: arch > 0 || ans === n, full: ans === n, canRedo: ans === n && arch + 1 < MAXT, learned: Math.max(n ? ans / n : 0, arch > 0 ? 1 : 0)};
}
function mockInfo(pk) {
  const ids = UNITS[pk].mock.filter(id => QALL[id]), mk = S.mock || {}, n = ids.length;
  let ans = 0, cor = 0; ids.forEach(id => { const H = S.h[id]; if (H && H.f !== null && H.f !== undefined) { ans++; cor += H.f; } });
  const tries = mk.tries || 0, best = Math.max(cor, mk.bestN || 0);
  return {n, ans, cor, tries, bestN: best, pct: n ? best / n : 0, done: tries > 0 || ans === n, learned: Math.max(n ? ans / n : 0, tries ? 1 : 0)};
}
function utInfo(pk) {
  const U = UNITS[pk];
  if (UTEST[pk]) { const r = S.utest || {}, of = r.of || U.utOf || 1, tries = r.tries || (r.done ? 1 : 0); return {n: of, tries, bestN: r.best || 0, pct: (r.best || 0) / of, done: tries > 0, learned: tries ? 1 : 0, esl: true}; }
  const ids = (U.ut || []).filter(id => QALL[id]), r = S.uts || {}, n = ids.length || 1, tries = r.tries || 0;
  return {n, tries, bestN: r.bestN || 0, pct: (r.bestN || 0) / n, done: tries > 0, learned: tries ? 1 : 0};
}
function unitTaskStats(pk) {
  const T = [quizInfo(pk), mockInfo(pk), utInfo(pk)];
  const answered = T[0].ans + T[1].ans + (T[2].tries ? T[2].n : 0), correct = T[0].cor + T[1].cor + (T[2].tries ? T[2].bestN : 0);
  return {w: Math.round(T.reduce((a, t) => a + t.pct, 0) / 3 * 100), l: Math.round(T.reduce((a, t) => a + t.learned, 0) / 3 * 100), a: answered ? Math.round(correct / answered * 100) : null,
    st: Math.round(T[0].bestN + T[1].bestN + T[2].bestN) + 5 * T.filter(t => t.done).length, t: T.map(t => Math.round(t.pct * 100)), ...(pk === REV.pk ? (() => { const r = revInfo(), o = (R.stats[pk] || {}).rv || {}; return {rv: {n: r.n, ans: r.ans, cor: Math.round(r.cor), d: r.done ? (o.d || today()) : null}}; })() : {})};
}
function taskList(pk) {
  const q = quizInfo(pk), m = mockInfo(pk), u = utInfo(pk);
  return [Object.assign(q, {name: bi('Theory quiz', 'Quiz lý thuyết'), used: q.ans || q.arch ? Math.min(MAXT, q.attempt - (q.ans ? 0 : 1)) : 0}),
          Object.assign(m, {name: 'Mock test', used: m.tries}),
          Object.assign(u, {name: 'Unit test', used: u.tries})];
}
/* ---------- week scores, bonus, CAT ---------- */
const statOf = (st, pk) => (st || {})[pk] || {};
const wdIn = (W, wd) => new Set((wd || []).filter(d => d >= W.open && d <= W.close)).size;
const hasBonus = (W, wd) => wdIn(W, wd) >= BONUS_DAYS;
const subjWeek = (W, sid, st, wd) => { const pk = W.units[sid]; if (!pk) return null; const s = statOf(st, pk); return Math.min(100, (s.w || 0) + (hasBonus(W, wd) ? BONUS : 0)); };
const weekAgg = (W, st, k) => { const s = SUBJ.filter(x => W.units[x.id]); if (!s.length) return 0; const v = s.map(x => statOf(st, W.units[x.id])[k]).filter(v => v != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / (k === 'a' ? v.length : s.length)) : (k === 'a' ? null : 0); };
const weekLearned = (W, st) => weekAgg(W, st || R.stats, 'l');
const weekPct = (W, st) => weekLearned(W, st);
const weekSubjPct = (W, sid, st) => W.units[sid] ? (statOf(st || R.stats, W.units[sid]).l || 0) : 0;
const weekStars = (W, st) => SUBJ.reduce((a, x) => a + (W.units[x.id] ? (statOf(st, W.units[x.id]).st || 0) : 0), 0);
const allXP = () => PACK_KEYS.reduce((a, k) => a + ((R.subj[PACKS[k].store] || {}).xp || 0), 0);
const lvl = () => Math.floor(allXP() / 300) + 1;
function streak(days) { const set = new Set(days || []); let n = 0, d = dnum(today()); if (!set.has(today())) d--; while (set.has(dstr(d))) { n++; d--; } return n; }
const catOfWeek = W => CATS.find(C => C.weeks.includes(W.w));
function catMark(C, st, wd, sid) {
  const ws = WEEKS.filter(W => C.weeks.includes(W.w) && W.units[sid] && today() >= W.open);
  if (!ws.length) return {mark: null, avg: 0, part: false, n: 0};
  const vals = ws.map(W => subjWeek(W, sid, st, wd)), avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const rb = C.n === REV.cat && sid === REV.sid && revDone(st) ? REV.add : 0;
  return {avg, mark: Math.min(10, avg / 10 + rb), rb, n: ws.length, vals, part: ws.length < C.weeks.length};
}
const band = v => v == null ? 'na' : v >= 8 ? 'a' : v >= 6.5 ? 'b' : v >= 5 ? 'c' : 'd';
const markPill = v => `<span class="mark ${band(v)}">${v == null ? '—' : v.toFixed(1)}</span>`;
function refreshStats() {
  const cur = BC.P && BC.P.key, grp = Object.assign({}, R.grp || {}); let ch = false;
  PACK_KEYS.forEach(k => { if (R.subj[PACKS[k].store]) { activate(k); const st = subjStats(); const o = R.stats[k] || {}; if (st.w !== o.w || st.l !== o.l || st.a !== o.a || st.st !== o.st || JSON.stringify(st.rv) !== JSON.stringify(o.rv)) ch = true; R.stats[k] = st; } });
  if (cur) activate(cur);
  R.grp = grp;
  return ch;
}
function markDay() {
  if (!R.name) return; R.days = R.days || []; const t = today();
  const ch = refreshStats();
  if (!R.days.includes(t)) { R.days.push(t); R.days = R.days.slice(-120); save(); } else if (ch) save();
}
/* a work day = a day the student actually answered something (logging in alone does not count) */
function markWork() { const t = today(); R.wd = R.wd || []; if (!R.wd.includes(t)) { R.wd.push(t); R.wd = R.wd.slice(-120); } }
/* open a unit: all of its questions become available to the question engine */
function useUnit(pk) {
  if (!BC.P || BC.P.key !== pk) activate(pk);
  QBY = Object.assign({}, QALL);
}
const qDone = id => { const H = S.h[id]; return !!(H && H.f !== null && H.f !== undefined) || !!(QALL[id] && QALL[id].type === 'struct' && (S.ans[id] || {}).done); };
function brStat(b) { const ids = b.q.filter(id => QALL[id] && QALL[id].type !== 'struct'); let n = 0, f = 0; ids.forEach(id => { const v = ansF(id); if (v != null) { n++; f += v; } }); return {n, of: ids.length, sc: ids.length ? Math.round(f / ids.length * 100) : 0, done: n === ids.length}; }
const unitBrDone = pk => quizInfo(pk).done;

/* ---------- shell ---------- */
const NAV = [['home', 'Home', 'Trang chủ', 'home'], ['chal', 'Weekly challenges', 'Thử thách tuần', 'cal'], ['board', 'Leaderboard · CAT', 'Xếp hạng · Điểm TX', 'trophy'], ['prog', 'My progress', 'Tiến độ của tôi', 'chart'], ['rew', 'Rewards', 'Phần thưởng', 'gift'], ['guide', 'Roadmap', 'Lộ trình', 'book']];
function favSubj() { let b = 'bus', m = -1; SUBJ.forEach(s => { const v = WEEKS.reduce((a, W) => a + (W.units[s.id] ? ((R.subj[PACKS[W.units[s.id]].store] || {}).xp || 0) : 0), 0); if (v > m) { m = v; b = s.id; } }); return b; }
function shell(main, keep) {
  const el = document.getElementById('arena'), xp = allXP(), achN = PACK_KEYS.reduce((a, k) => a + Object.keys((R.subj[PACKS[k].store] || {}).ach || {}).length, 0);
  const navOn = ['unit', 'br', 'mock', 'utest'].includes(page) ? 'chal' : page;
  el.innerHTML = `<div class="layout">
  <header class="hud"><div class="me"><div class="ava">${mascot(favSubj(), 58)}</div><div><b>${esc(R.name || bi('Guest', 'Khách'))}</b><div class="lv"><span class="crown">Lv. ${lvl()}</span><span class="xp"><i style="width:${Math.round(xp % 300 / 3)}%"></i><em>${xp % 300}/300 XP</em></span></div></div></div>
  <div class="chips"><span class="hchip" title="${bi('Days in a row', 'Số ngày liên tiếp')}">${ICON.flame}${streak(R.days)} ${bi('days', 'ngày')}</span><span class="hchip" title="XP">${ICON.star}${xp}</span><span class="hchip" title="${bi('Badges', 'Huy hiệu')}">${ICON.gem}${achN}</span>
  <span class="lang2"><button data-al="en" class="${vi() ? '' : 'on'}">EN</button><button data-al="vi" class="${vi() ? 'on' : ''}">VI</button></span><span class="sync">${GAS ? (gas.status === 'err' ? bi('Not saved – check internet', 'Chưa lưu – kiểm tra mạng') : bi('Saved', 'Đã lưu')) : bi('Saved in this browser', 'Lưu trên trình duyệt')}</span>${GAS ? `<button class="sw" data-aout title="${bi('Switch student', 'Đổi học sinh')}">⇄</button>` : ''}</div></header>
  <nav class="side" aria-label="Menu">${NAV.map(([k, en, v, ic]) => `<button class="nav${k === navOn ? ' on' : ''}" data-an="${k}">${ICON[ic]}<span>${bi(en, v)}</span></button>`).join('')}<div class="sidebox" id="sidebd">${sideBoxHtml()}</div></nav>
  <div class="amain" id="amain">${main}</div></div>`;
  document.title = '9I1 IGCSE Learning Arena';
  if (!keep) scrollTo(0, 0);
  loadBoard().then(() => { const b = $a('#sidebd'); if (b) b.innerHTML = sideBoxHtml(); });
}
const ROUTES = {home: drawHome, chal: drawChal, board: drawBoard, prog: drawProg, rew: drawRew, guide: drawGuide, unit: drawUnit, br: drawBranch, read: drawRead, mock: drawMock, utest: drawUtest};
function draw(keep) { if (!R.name && GAS) return drawLogin(); (ROUTES[page] || drawHome)(keep); }

/* ---------- class board (shared by sidebar + leaderboard) ---------- */
async function loadBoard(force) {
  if (!GAS) { boardCache = []; return boardCache; }
  if (!force && boardCache && Date.now() - boardAt < 60000) return boardCache;
  try { boardCache = await gcall('getBoard') || []; boardAt = Date.now(); } catch (e) { boardCache = boardCache || []; }
  return boardCache;
}
function boardRows(W) {
  W = W || WEEKS[selW];
  let rows = (boardCache || []).filter(r => r.name === R.name || !/\(test\)/i.test(r.name)).map(r => r.name === R.name ? Object.assign({}, r, {stats: Object.assign({}, r.stats, R.stats), days: R.days || [], wd: R.wd || [], last: new Date().toISOString(), xp: Math.max(r.xp || 0, allXP())}) : r);
  if (R.name && !rows.some(r => r.name === R.name)) rows.push({name: R.name, stats: R.stats, days: R.days || [], wd: R.wd || [], last: new Date().toISOString(), xp: allXP()});
  return rows.map(r => { const st = r.stats || {};
    return Object.assign({}, r, {l: weekLearned(W, st), a: weekAgg(W, st, 'a'), stars: weekStars(W, st), str: streak(r.days), bonus: hasBonus(W, r.wd), wdn: wdIn(W, r.wd),
      cats: CATS.map(C => SUBJ.map(s => catMark(C, st, r.wd, s.id)))}); })
    .sort((a, b) => b.l - a.l || (b.a || 0) - (a.a || 0) || b.stars - a.stars);
}
function sideBoxHtml() {
  const W = WEEKS[selW], B = boardRows(W), me = B.find(r => r.name === R.name), C = catOfWeek(W);
  const top = B.slice(0, 5).map((r, i) => `<li class="${r.name === R.name ? 'mine' : ''}"><b>${i + 1}</b><span>${esc(r.name)}</span><em>${r.l}%</em></li>`).join('');
  const myCat = me && C ? `<div class="sc"><small>CAT ${C.n}</small>${SUBJ.map((s, j) => `<span title="${s.name}" style="--c:${s.col}">${s.name.slice(0, 3)} ${markPill(me.cats[C.n - 1][j].mark)}</span>`).join('')}</div>` : '';
  return `<h4>${ICON.trophy}${bi('Leaderboard', 'Xếp hạng')} · Week ${W.w}</h4><ol>${top || `<li><span>${bi('Loading…', 'Đang tải…')}</span></li>`}</ol>${me && B.indexOf(me) > 4 ? `<p class="me">#${B.indexOf(me) + 1} ${esc(me.name)} · ${me.l}%</p>` : ''}<h4>${bi('My CAT marks', 'Điểm TX của em')}</h4>${myCat}<button class="lnk" data-an="board">${bi('See all', 'Xem tất cả')} →</button>`;
}

/* ---------- login ---------- */
function drawLogin() {
  const el = document.getElementById('arena'), names = gas.roster || [];
  el.innerHTML = `<div style="max-width:1000px;margin:0 auto;padding:14px"><div class="banner"><span class="cls">${CLASS}</span><b>IGCSE Learning Arena</b></div><div class="scene">${SCENE}</div>
  <div class="card login"><h2>${bi('Welcome to Learning Arena', 'Chào mừng đến Learning Arena')}</h2><p>${bi('Choose your name to enter. Your progress saves automatically to the class tracking sheet.', 'Chọn tên của em để vào. Tiến độ tự động lưu vào bảng theo dõi của lớp.')}</p>
  <select id="anm"><option value="">${names.length ? bi('Choose your name…', 'Chọn tên của em…') : bi('Loading the class list…', 'Đang tải danh sách lớp…')}</option>${names.map(n => `<option>${esc(n)}</option>`).join('')}</select>
  <button class="btn" id="ago" disabled>${bi('Enter the arena', 'Vào đấu trường')}</button></div></div>`;
  const sel = $a('#anm'), b = $a('#ago');
  sel.onchange = () => b.disabled = !sel.value;
  b.onclick = () => { if (!sel.value) return; b.disabled = true; b.textContent = bi('Loading…', 'Đang tải…'); gasSwitch(sel.value).then(() => { markDay(); page = 'home'; draw(); }); };
}

/* ---------- home ---------- */
const bb = (en, v) => `<span class="bb">${vi() ? v : en}<span class="bb2">${vi() ? en : v}</span></span>`;   /* both languages */
function catNote() {
  return `<div class="cwbox rules"><b class="r">${bb('Weekly rules and marks', 'Quy định tuần và điểm')}</b><ul class="r">
   <li>${bb('Weeks 2 and 3 close at 23:59 on Tuesday 05/01/2027. After that you can only look back.', 'Tuần 2 và Tuần 3 đóng lúc 23:59 thứ Ba 05/01/2027. Sau khi đóng chỉ được xem lại.')}</li>
   <li>${bb('Each task (theory quiz, mock test, unit test) can be done up to 3 times – your best score counts.', 'Mỗi nhiệm vụ (quiz lý thuyết, mock test, unit test) làm tối đa 3 lần, lấy điểm cao nhất.')}</li>
   <li>${bb('Week score = average of the best scores of the 3 tasks.', 'Điểm tuần = trung bình điểm cao nhất của 3 nhiệm vụ.')}</li>
   <li>${bb('Bonus +10% (max 100%) if you do work on 7 different days in the week. Only logging in does not count.', 'Thưởng +10% (tối đa 100%) nếu em làm bài đủ 7 ngày khác nhau trong tuần. Chỉ đăng nhập mà không làm thì không tính.')}</li>
   <li>${bb('Coursework (CAT), marked out of 10: Column 1 = average of Week 2 and Week 3 (deadline 23:59 Tuesday 05/01/2027).', 'Điểm thường xuyên CAT, thang điểm 10: Cột 1 = trung bình Tuần 2 và Tuần 3 (hạn chót 23:59 thứ Ba 05/01/2027).')}</li>
   <li>${bb('Bonus: finish the optional “Midterm 3 review – 100 questions” (Week 3 · Science C2 · Optional revision) before the deadline to get +15% (+1.5 points) on Science CAT 1 (max 10).', 'Thưởng: làm hết bài tự chọn “Ôn Midterm 3 – 100 câu” (Tuần 3 · Science C2 · Ôn tập tự chọn) trước hạn chót được cộng 15% (+1,5 điểm) vào điểm thường xuyên CAT 1 môn Science (tối đa 10).')}</li></ul></div>`;
}
function weekRange(W) { return dmy(W.open) + ' – ' + dmy(W.close); }
function drawHome() {
  const W = WEEKS[selW], open = wOpen(W);
  const plates = SUBJ.map(s => { const [x, y] = PLATES[s.id]; return `<button class="plate" data-as="${s.id}" style="left:${x}%;top:${y}%;background:${s.col}"><b>${s.name}</b><small>IGCSE (${s.code}) · ${weekSubjPct(W, s.id)}%</small></button>`; }).join('');
  const isles = SUBJ.map(s => `<button class="isle" data-as="${s.id}" style="background:${s.col}">${mascot(s.id, 48)}<span><b>${s.name}</b><small>IGCSE ${s.code} · ${weekSubjPct(W, s.id)}%</small></span></button>`).join('');
  const nodes = WEEKS.map((X, i) => { const o = wOpen(X), p = weekPct(X), st = !o ? 'locked' : wClosed(X) ? 'done' : p >= 100 ? 'done' : X.mid ? 'mid' : 'open';
    return `<button class="node ${st}${i === selW ? ' cur' : ''}" data-aw="${i}">Week ${X.w}${!o ? ICON.lock : i === selW ? ICON.play : p >= 100 ? ICON.check : ''}<small>${ddmm(X.open)}</small>${X.mid ? '<em>MIDTERM</em>' : ''}</button>`; }).join('');
  const units = SUBJ.map(s => { const pk = W.units[s.id]; if (!pk || !PACKS[pk]) return ''; const P = PACKS[pk], p = weekSubjPct(W, s.id), sc = subjWeek(W, s.id, R.stats, R.wd);
    return `<button class="ubtn" data-au="${pk}" style="--c:${s.col}">${mascot(s.id, 40)}<span><b>${s.name} · ${esc(tx(P.c6.label))}</b><small>${esc(tx(P.c6.title))}</small><i class="abar"><i style="width:${p}%"></i></i><small>${bi('Learned', 'Đã học')} ${p}% · ${bi('Week score', 'Điểm tuần')} ${sc}%</small></span><em>${sc}%</em></button>`; }).join('');
  const wdn = wdIn(W, R.wd), closedNote = wClosed(W) ? `<p class="closed">🔒 ${bi('This week closed on ' + dmy(W.close) + ' at 23:59 – you can only look back now.', 'Tuần này đã đóng lúc 23:59 ngày ' + dmy(W.close) + ' – giờ em chỉ được xem lại.')}</p>` : '';
  const bonusNote = open && units ? `<p class="note">${bi('Work days this week', 'Số ngày làm bài tuần này')}: <b>${wdn}/${BONUS_DAYS}</b> ${hasBonus(W, R.wd) ? '· ✅ +10%' : bi('(7 days → +10%)', '(đủ 7 ngày → +10%)')}</p>` : '';
  const done = open && Object.keys(W.units).length && weekPct(W) >= 100, claimed = (R.chest || {})['w' + W.w];
  const body = !open ? `<p class="note">${ICON.lock} ${bi('This week opens on ' + dmy(W.open) + '.', 'Tuần này mở vào ' + dmy(W.open) + '.')}</p>` : !units ? `<p class="note">${bi('Midterm 3 revision content is coming soon – your teacher will open it here.', 'Nội dung ôn giữa kỳ 3 sẽ được cập nhật sớm – cô sẽ mở ở đây.')}</p>` : `${closedNote}<p class="note">${bi('Each unit has 3 tasks: 1 theory quiz · 2 mock test · 3 unit test.', 'Mỗi unit có 3 nhiệm vụ: 1 quiz lý thuyết · 2 mock test · 3 unit test.')}</p>${bonusNote}<div class="ulist">${units}</div>`;
  shell(`<div class="banner"><span class="cls">${CLASS}</span><b>IGCSE Learning Arena</b></div>
  <div class="scene">${SCENE}${plates}</div><div class="isles">${isles}</div>
  <div class="path">${nodes}</div>
  <div class="bottom"><div class="panel"><h3>Week ${W.w} ${bi('challenges', '– thử thách')}</h3><p class="wk">${W.term} · ${weekRange(W)}${selW === curWeekIdx() && open ? ' · ' + bi('this week', 'tuần này') : ''}</p>${body}${catNote()}</div>
  <div class="panel"><h3>${bi('Week chest', 'Rương tuần')}</h3><div class="reward">${CHEST}<div style="flex:1"><div class="meter"><i style="width:${weekPct(W)}%"></i><em>${weekPct(W)}% ${bi('done', 'hoàn thành')}</em></div>
   <p class="note">${claimed ? bi('Week chest opened!', 'Đã mở rương tuần!') : done ? bi('All units done – open the chest!', 'Xong hết các unit – mở rương thôi!') : bi('Finish every unit this week to open the chest.', 'Hoàn thành mọi unit trong tuần để mở rương.')}</p>${!claimed && done ? `<button class="btn" id="aclaim">${bi('Open chest', 'Mở rương')}</button>` : ''}</div></div>
   <div class="sidemob">${sideBoxHtml()}</div></div></div>`);
  const c = $a('#aclaim'); if (c) c.onclick = () => { R.chest = R.chest || {}; R.chest['w' + W.w] = Date.now(); save(); toast(bi('Well done! Week chest ' + W.w + ' opened.', 'Giỏi lắm! Đã mở rương tuần ' + W.w + '.')); drawHome(); };
  const cur = $a('.node.cur'); if (cur) cur.scrollIntoView({inline: 'center', block: 'nearest'});
}
function subjChooser(sid) {
  const W = WEEKS[selW];
  if (!wOpen(W)) { toast(bi('Week ' + W.w + ' opens on ' + dmy(W.open) + '.', 'Tuần ' + W.w + ' mở vào ' + dmy(W.open) + '.')); return; }
  const pk = W.units[sid]; if (pk && PACKS[pk]) openUnit(pk); else toast(bi('No unit this week yet.', 'Tuần này chưa có unit.'));
}
function openUnit(pk) {
  const W = weekOfPk(pk); if (W && !wOpen(W)) { toast(bi('Opens on ' + dmy(W.open) + '.', 'Mở vào ' + dmy(W.open) + '.')); return; }
  curPk = pk; page = 'unit'; useUnit(pk); save(); draw();
}

/* ---------- weekly challenges ---------- */
function drawChal() {
  const W = WEEKS[selW], open = wOpen(W);
  const tabs = WEEKS.map((X, i) => `<button class="tab${i === selW ? ' on' : ''}" data-aw2="${i}" style="${i === selW ? 'background:var(--navy)' : ''}">${wOpen(X) ? '' : '🔒 '}Week ${X.w}${X.mid ? ' · Midterm' : ''}</button>`).join('');
  const cur = BC.P && BC.P.key;
  const blocks = !open ? `<div class="card"><p class="note">${ICON.lock} ${bi('Opens on ' + dmy(W.open) + '.', 'Mở vào ' + dmy(W.open) + '.')}</p></div>` : SUBJ.map(s => { const pk = W.units[s.id]; if (!pk || !PACKS[pk]) return '';
    useUnit(pk); const P = PACKS[pk], p = weekSubjPct(W, s.id), T = taskList(pk);
    return `<div class="card" style="margin-bottom:12px;border-top:6px solid ${s.col}"><div class="row">${mascot(s.id, 52)}<h3>${s.name} · ${esc(tx(P.c6.label))}: ${esc(tx(P.c6.title))} <span class="note">IGCSE ${s.code}</span></h3></div>
     <div class="task" style="--c:${s.col}"><div><span class="asub">${bi('3 tasks · up to 3 tries each · best score counts', '3 nhiệm vụ · mỗi nhiệm vụ tối đa 3 lần · lấy điểm cao nhất')}</span><div class="mlist">${T.map(t => `<span class="${t.done ? 'ok' : ''}">${t.done ? '✓ ' : ''}${t.name} · ${Math.round(t.pct * 100)}% · ${bi('try', 'lần')} ${t.used}/${MAXT}</span>`).join('')}</div></div><button class="btn navy" data-au="${pk}">${wClosed(W) ? bi('Look back', 'Xem lại') : p >= 100 ? bi('Review', 'Xem lại') : p ? bi('Continue', 'Tiếp tục') : bi('Start', 'Bắt đầu')}</button><div class="abar"><i style="width:${p}%"></i></div></div><p class="note">${bi('Week score', 'Điểm tuần')}: <b>${subjWeek(W, s.id, R.stats, R.wd)}%</b></p></div>`; }).join('') || `<div class="card"><p class="note">${bi('Midterm 3 revision content is coming soon.', 'Nội dung ôn giữa kỳ 3 sẽ được cập nhật sớm.')}</p></div>`;
  if (cur && PACKS[cur]) activate(cur);
  shell(`<h2>Week ${W.w} ${bi('challenges', '– thử thách')}</h2><p class="note">${W.term} · ${weekRange(W)}</p><div class="tabs">${tabs}</div>${catNote()}${blocks}`);
}

/* ---------- unit page ---------- */
function unitHead(pk, sub) {
  const P = PACKS[pk], s = SUBJ.find(x => weekOfPk(pk) && weekOfPk(pk).units[x.id] === pk) || SUBJ[0], W = weekOfPk(pk);
  return `<div class="uhead" style="--c:${s.col}">${mascot(s.id, 64)}<div><span class="crumb"><a href="#" data-an="chal">Week ${W ? W.w : ''}</a> › ${s.name}</span><h2>${esc(tx(P.c6.label))}: ${esc(tx(P.c6.title))}</h2><span class="note">${esc(P.c6.pages || '')}${sub ? ' · ' + sub : ''}</span></div></div>${wClosed(W) ? `<p class="closed">🔒 ${bi('Week ' + W.w + ' closed on ' + dmy(W.close) + ' – review only, answers are no longer saved.', 'Tuần ' + W.w + ' đã đóng ngày ' + dmy(W.close) + ' – chỉ xem lại, không ghi điểm nữa.')}</p>` : ''}`;
}
function quizCard(pk) {
  const q = quizInfo(pk);
  return `<div class="card taskc"><p><b>${bi('Attempt', 'Lần làm')} ${Math.min(q.attempt, MAXT)}/${MAXT}</b> · ${bi('this attempt', 'lần này')}: ${q.ans}/${q.n} ${bi('answered', 'câu đã làm')}, ${Math.round(q.cur * 100)}% ${bi('correct', 'đúng')} · ${bi('best', 'cao nhất')}: <b>${Math.round(q.pct * 100)}%</b></p>
   ${q.canRedo && !pkClosed(pk) ? `<button class="btn ghost" data-aqr="1">↻ ${bi('Redo the whole quiz (attempt ' + (q.attempt + 1) + '/' + MAXT + ')', 'Làm lại cả quiz (lần ' + (q.attempt + 1) + '/' + MAXT + ')')}</button><p class="note">${bi('Your best attempt is kept.', 'Điểm lần cao nhất được giữ lại.')}</p>` : q.full && q.attempt >= MAXT ? `<p class="note">${bi('No tries left – your best score is kept.', 'Đã hết lượt làm lại – giữ điểm cao nhất.')}</p>` : `<p class="note">${bi('Answer every question in all branches to finish this attempt.', 'Trả lời hết câu hỏi ở mọi nhánh để hoàn thành lần làm này.')}</p>`}</div>`;
}
function drawUnit() {
  const pk = curPk; if (!pk || !UNITS[pk]) { page = 'chal'; return drawChal(); }
  useUnit(pk); const U = UNITS[pk], P = PACKS[pk], s = SUBJ.find(x => x.id === U.sid), allDone = unitBrDone(pk), m = mockInfo(pk), W = weekOfPk(pk);
  const obj = P.c6.objectives ? `<details class="card obj"><summary>${bi('Learning intentions', 'Mục tiêu bài học')}</summary><ul>${(P.c6.objectives[L()] || []).map(o => `<li>${o}</li>`).join('')}</ul></details>` : '';
  const cards = U.branches.map((b, i) => { const t = brStat(b);
    return `<button class="brcard ${t.done ? 'done' : t.n ? 'go' : ''}" data-ab="${i}" style="--c:${s.col}"><span class="no">${esc(b.no)}</span><span class="tt"><b>${esc(bi(b.en, b.vi))}</b><small>${bi('Theory + quiz', 'Lý thuyết + quiz')} · ${t.of} ${bi('questions', 'câu')}</small><i class="abar"><i style="width:${Math.round(t.n / t.of * 100)}%"></i></i></span><em>${t.done ? ICON.check : t.n + '/' + t.of}</em></button>`; }).join('');
  R.stats[pk] = subjStats(); const st = R.stats[pk];
  shell(`${unitHead(pk)}
  <div class="counts" style="margin:10px 0 12px"><div class="count" style="border-color:${s.col};color:${s.col}">Learned<b>${st.l || 0}%</b></div><div class="count" style="border-color:#e09a00;color:#a86b00">Accuracy<b>${st.a == null ? '—' : st.a + '%'}</b></div><div class="count" style="border-color:var(--navy);color:var(--navy)">${bi('Week score', 'Điểm tuần')}<b>${W ? subjWeek(W, U.sid, R.stats, R.wd) : 0}%</b></div><div class="count" style="border-color:#f5c443;color:#a86b00">⭐ ${bi('Stars', 'Sao')}<b>${st.st || 0}</b></div></div>
  ${obj}${readCard(s)}<h3 style="margin:14px 0 8px">${bi('Task 1 · Theory quiz', 'Nhiệm vụ 1 · Quiz lý thuyết')} <span class="note">(${(st.t || [0])[0]}%)</span></h3><p class="note">${bi('Read each branch, then answer its quiz. All branches together = 1 attempt.', 'Đọc từng nhánh rồi làm quiz. Tất cả các nhánh = 1 lần làm.')}</p>${quizCard(pk)}<div class="brlist">${cards}</div>
  <h3 style="margin:18px 0 8px">${bi('Task 2 · Mock test', 'Nhiệm vụ 2 · Mock test (tổng ôn)')} <span class="note">(${(st.t || [0, 0])[1]}%)</span></h3>
  <div class="card mockc ${allDone || isTest() ? '' : 'locked'}" style="border-top:6px solid ${s.col}"><p>${bi(U.sid === 'eng' ? '15 questions on vocabulary and grammar.' : '15 questions: exam-style (Cambridge paper format) + Coursebook/Workbook.', U.sid === 'eng' ? '15 câu từ vựng và ngữ pháp.' : '15 câu: dạng đề thi (theo format đề Cambridge) + Coursebook/Workbook.')}</p>
   ${allDone || isTest() ? `<div class="row"><button class="btn" data-am="p">${bi('Practice mode', 'Chế độ luyện tập')}</button><button class="btn navy" data-am="t">${bi('Test mode', 'Chế độ kiểm tra')}</button></div><p class="note">${bi('Practice: bilingual answers, explanations and hints after each question. Test: timed, results at the end, up to 3 tries (best score counts).', 'Luyện tập: đáp án, giải thích và gợi ý song ngữ sau mỗi câu. Kiểm tra: có giờ, xem kết quả cuối bài, tối đa 3 lần (lấy điểm cao nhất).')} · ${bi('Test tries', 'Lần kiểm tra')}: ${m.tries}/${MAXT} · ${bi('Best', 'Cao nhất')}: ${m.bestN}/${m.n}</p>` : `<p class="note">${ICON.lock} ${bi('Finish attempt 1 of the theory quiz to unlock the mock test.', 'Làm xong lần 1 của quiz lý thuyết để mở mock test.')}</p>`}</div>
  ${UTEST[pk] ? utCard(pk) : utCard2(pk)}`);
}
function readCard(s) {
  return `<div class="card readc" style="border-left:6px solid ${s.col}"><b>📖 ${curPk === REV.pk && revIds().length ? bi('Optional revision · bonus +15% Science CAT', 'Ôn tập tự chọn · thưởng +15% điểm TX Science') : bi('Optional revision · not scored', 'Ôn tập tự chọn · không tính điểm')}</b><p class="note">${bi('Read the whole unit before your test: the bilingual interactive book and the key knowledge (key terms, summary).', 'Đọc lại cả unit trước khi kiểm tra: sách tương tác song ngữ và kiến thức trọng tâm (thuật ngữ, tóm tắt).')}</p><div class="row"><button class="btn ghost" data-ard="book">📘 ${bi('Bilingual book', 'Sách song ngữ')}</button><button class="btn ghost" data-ard="kk">🔑 ${bi('Key knowledge', 'Kiến thức trọng tâm')}</button>${curPk === REV.pk && revIds().length ? `<button class="btn" data-ard="rv">📝 ${bi('Midterm 3 review · 100 questions', 'Ôn Midterm 3 · 100 câu')}</button>` : ''}</div>${curPk === REV.pk && revIds().length ? revBadge() : ''}</div>`;
}
function revBadge() { const r = revInfo(); return `<p class="note" style="margin-top:8px">⭐ ${bi(`Finish all ${r.n} review questions to get <b>+15% on Science CAT 1</b>. Progress: <b>${r.ans}/${r.n}</b>${r.done ? ' ✅' : ''}`, `Làm hết ${r.n} câu ôn tập được <b>+15% điểm thường xuyên Science (CAT 1)</b>. Tiến độ: <b>${r.ans}/${r.n}</b>${r.done ? ' ✅' : ''}`)}</p>`; }
function drawRead(keep) {
  const pk = curPk, U = UNITS[pk]; if (!U) { page = 'chal'; return drawChal(); }
  useUnit(pk); const s = SUBJ.find(x => x.id === U.sid), tab = TMP.readTab || 'book';
  const ids = [...new Set(U.branches.flatMap(b => b.subs))];
  const tabs = `<div class="tabs"><button class="tab${tab === 'book' ? ' on' : ''}" data-ard="book" style="${tab === 'book' ? 'background:' + s.col : ''}">📘 ${bi('Bilingual book', 'Sách song ngữ')}</button><button class="tab${tab === 'kk' ? ' on' : ''}" data-ard="kk" style="${tab === 'kk' ? 'background:' + s.col : ''}">🔑 ${bi('Key knowledge', 'Kiến thức trọng tâm')}</button>${pk === REV.pk && revIds().length ? `<button class="tab${tab === 'rv' ? ' on' : ''}" data-ard="rv" style="${tab === 'rv' ? 'background:' + s.col : ''}">📝 ${bi('Midterm 3 review', 'Ôn Midterm 3')}</button>` : ''}</div>`;
  let body;
  if (tab === 'book') body = ids.map(id => SUB[id]).filter(Boolean).map(x => `<section class="card theory"><h3>${x.no ? esc(x.no) + ' · ' : ''}${esc(tx(x))}</h3>${blocksHtml(x.blocks, true)}</section>`).join('') || `<p class="note">${bi('No reading for this unit yet.', 'Unit này chưa có bài đọc.')}</p>`;
  else if (tab === 'rv' && pk === REV.pk) body = revBody();
  else { let tt = ''; try { tt = BC.vocab && BC.vocab.length ? termTable() : ''; } catch (e) { tt = termCards(ids); } body = `<div class="card">${tt || termCards(ids)}</div>${summaryHtml()}`; }
  shell(`${unitHead(pk, bi('Optional revision', 'Ôn tập tự chọn'))}<p class="note">${tab === 'rv' ? bi('Optional: finish all questions before 23:59 Tue 05/01 to get +15% on Science CAT 1.', 'Tự chọn: làm hết các câu trước 23:59 thứ Ba 05/01 để được +15% điểm thường xuyên Science (CAT 1).') : bi('Reading only – nothing here changes your score.', 'Chỉ để đọc ôn – phần này không ảnh hưởng điểm.')}</p>${tabs}${body}<div class="row brnav"><button class="btn ghost" data-au="${pk}">${bi('Unit menu', 'Về unit')}</button><button class="btn" data-ab="0">${bi('Go to Task 1', 'Sang Nhiệm vụ 1')} →</button></div>`, keep);
  if (tab === 'rv' && pk === REV.pk) markDrafts(revIds().filter(id => revSec(id) === (TMP.rvSec || 'A')).map(id => 'rv:' + id));
}
const RV_SECS = [['A', 'Midterm paper (1–30)', 'Đề Midterm (1–30)'], ['B', 'C1 States of matter (31–65)', 'C1 Trạng thái chất (31–65)'], ['C', 'C2 Atoms, elements & compounds (66–100)', 'C2 Nguyên tử, nguyên tố, hợp chất (66–100)']];
const revSec = id => (QALL[id] || {}).sec || 'A';
function revBody() {
  const ids = revIds(); ids.forEach(id => { QBY[id] = QALL[id]; });
  const r = revInfo(), sec = TMP.rvSec || 'A', qs = ids.filter(id => revSec(id) === sec).map(id => QALL[id]);
  const secN = k => { const x = ids.filter(id => revSec(id) === k); return `${x.filter(id => ansF('rv:' + id) != null).length}/${x.length}`; };
  const t = {n: r.ans, of: r.n, sc: r.ans ? Math.round(r.cor / r.ans * 100) : 0, done: r.done};
  return `<div class="card" style="border-left:6px solid #f5b400"><b>⭐ ${bi('Bonus +15% on Science CAT 1', 'Thưởng +15% điểm thường xuyên Science (CAT 1)')}</b><p class="note">${bi('Answer all 100 questions (any score) before 23:59 Tuesday 05/01. Questions 1–30 are the Midterm 3 paper, reworded.', 'Trả lời hết 100 câu (không yêu cầu điểm) trước 23:59 thứ Ba 05/01. Câu 1–30 là đề Midterm 3 được viết lại.')}</p>${r.done ? `<p class="donechip">✅ ${bi('Done – bonus unlocked!', 'Hoàn thành – đã nhận thưởng!')}</p>` : ''}</div>
   <div class="qbar" id="qbar">${qbarHtml(t)}</div>
   <div class="tabs">${RV_SECS.map(([k, en, v]) => `<button class="tab${k === sec ? ' on' : ''}" data-arv="${k}" style="${k === sec ? 'background:#f5b400;color:#1c2540' : ''}">${bi(en, v)} · ${secN(k)}</button>`).join('')}</div>
   <div class="quiz">${qs.map(q => qCard(q, 'rv')).join('')}</div>
   <div class="row savebar"><button class="btn ghost" data-asave="1">💾 Save · Lưu bài</button>${RV_SECS.findIndex(x => x[0] === sec) < 2 ? `<button class="btn" data-arv="${RV_SECS[RV_SECS.findIndex(x => x[0] === sec) + 1][0]}">${bi('Next part', 'Phần tiếp')} →</button>` : ''}</div>`;
}
function utCard2(pk) {
  const u = utInfo(pk);
  return `<h3 style="margin:18px 0 8px">${bi('Task 3 · Unit test', 'Nhiệm vụ 3 · Unit test')} <span class="note">(${Math.round(u.pct * 100)}%)</span></h3><div class="card" style="border-top:6px solid #e0484f"><p>${bi('15 questions · 25 minutes · results at the end. Up to ' + MAXT + ' tries – your best score counts.', '15 câu · 25 phút · xem kết quả cuối bài. Tối đa ' + MAXT + ' lần – lấy điểm cao nhất.')}</p><div class="row"><button class="btn" data-autest="1">${u.tries ? bi('Open the unit test', 'Mở unit test') : bi('Start the unit test', 'Làm unit test')}</button><span class="note">${bi('Tries', 'Số lần')}: <b>${u.tries}/${MAXT}</b> · ${bi('Best', 'Cao nhất')}: <b>${u.bestN}/${u.n}</b></span></div></div>`;
}
function termCards(subs) {
  const vs = BC.vocab.filter(v => subs.includes(v.sub)); if (!vs.length) return '';
  return `<details class="card terms" open><summary>${bi('Key terms', 'Thuật ngữ chính')} (${vs.length})</summary><div class="tgrid">${vs.map(v => `<div class="term"><b>${esc(v.t)}</b>${v.ipa ? ` <span class="ipa">${esc(v.ipa)}</span>` : ''} ${sayBtn(v)}<div class="vimean">${esc(v.vi)}</div><p>${bi(esc(v.en), esc(v.vd))}</p><p class="fbo">${bi(esc(v.vd), esc(v.en))}</p>${v.ex ? `<p class="ex"><i>${esc(v.ex)}</i>${v.exv ? `<br><small>${esc(v.exv)}</small>` : ''}</p>` : ''}</div>`).join('')}</div></details>`;
}
function drawBranch(keep) {
  const pk = curPk, U = UNITS[pk]; if (!U) { page = 'chal'; return drawChal(); }
  useUnit(pk); const b = U.branches[curB], s = SUBJ.find(x => x.id === U.sid);
  const theory = b.subs.map(id => SUB[id]).filter(Boolean).map(x => `<section class="card theory"><h3>${x.no ? esc(x.no) + ' · ' : ''}${esc(tx(x))}</h3>${blocksHtml(x.blocks, true)}</section>`).join('');
  const t = brStat(b), qs = b.q.map(id => QBY[id]).filter(Boolean);
  const nav = `<div class="row brnav">${curB > 0 ? `<button class="btn ghost" data-ab="${curB - 1}">← ${esc(U.branches[curB - 1].no)}</button>` : ''}<button class="btn ghost" data-au="${pk}">${bi('Unit menu', 'Về unit')}</button>${curB < U.branches.length - 1 ? `<button class="btn" data-ab="${curB + 1}">${esc(U.branches[curB + 1].no)} →</button>` : `<button class="btn" data-au="${pk}">${bi('Mock test', 'Mock test')} →</button>`}</div>`;
  shell(`${unitHead(pk, esc(b.no) + ' ' + esc(bi(b.en, b.vi)))}<div class="tabs">${U.branches.map((x, i) => `<button class="tab${i === curB ? ' on' : ''}" data-ab="${i}" style="${i === curB ? 'background:' + s.col : ''}">${brStat(x).done ? '✓ ' : ''}${esc(x.no)}</button>`).join('')}</div>
   <h3 style="margin:10px 0">${bi('Theory', 'Lý thuyết')} · ${esc(b.no)}</h3>${theory}${termCards(b.subs)}
   <h3 style="margin:16px 0 6px" id="brquiz">${bi('Quiz', 'Quiz')} · ${esc(b.no)} <span class="note">(${qs.length} ${bi('questions – answer them all', 'câu – trả lời hết')})</span></h3>
   <div class="qbar" id="qbar">${qbarHtml(t)}</div><div class="quiz">${qs.map(q => qCard(q, '')).join('')}</div>
   <div class="row savebar"><button class="btn ghost" data-asave="1">💾 Save · Lưu bài</button></div>${nav}`, keep);
  markDrafts(qs.map(q => q.id));
}
/* typed answers that were never checked (page closed, app updated…) are marked as soon as the student comes back */
function markDrafts(keys) {
  if (pkClosed(curPk)) return; let n = 0;
  keys.forEach(key => { const id = key.includes(':') ? key.split(':')[1] : key, q = QBY[id], st = S.ans[key];
    if (!q || !st || st.c || !st.draft || !String(st.draft).trim() || st.val === st.draft || !['calc', 'fill'].includes(q.type)) return;
    const inp = document.querySelector(`#arena input[data-k="${CSS.escape(key)}"]`); if (!inp) return; inp.value = st.draft; checkInput(key); n++; });
  if (n) setTimeout(() => toast(bi(`✅ ${n} answer${n > 1 ? 's' : ''} you typed earlier ${n > 1 ? 'have' : 'has'} been marked.`, `✅ Đã chấm ${n} câu em làm trước đó.`)), 300);
}
const qbarHtml = t => `<span>${t.n}/${t.of} ${bi('answered', 'đã làm')}</span><span class="abar"><i style="width:${Math.round(t.n / t.of * 100)}%"></i></span><span>${bi('Correct 1st try', 'Đúng lần đầu')}: ${t.sc}%</span>${t.done ? `<span class="donechip">✓ ${bi('Branch complete', 'Hoàn thành nhánh')}</span>` : ''}`;

/* ---------- mock test ---------- */
const tk = U => testKind === 'ut' ? {st: 'uts', ids: (U.ut || []), title: 'Unit test', ut: true} : {st: 'mock', ids: U.mock, title: 'Mock test'};
function drawMock(keep) {
  const pk = curPk, U = UNITS[pk]; if (!U) { page = 'chal'; return drawChal(); }
  useUnit(pk); const K = tk(U), qs = K.ids.map(id => QBY[id]).filter(Boolean), s = SUBJ.find(x => x.id === U.sid), mk = (S[K.st] ||= {});
  if (K.ut) mockMode = 't';
  const tabs = K.ut ? '' : `<div class="tabs"><button class="tab${mockMode === 'p' ? ' on' : ''}" data-am="p" style="${mockMode === 'p' ? 'background:' + s.col : ''}">${bi('Practice mode', 'Luyện tập')}</button><button class="tab${mockMode === 't' ? ' on' : ''}" data-am="t" style="${mockMode === 't' ? 'background:var(--navy)' : ''}">${bi('Test mode', 'Kiểm tra')}</button></div>`;
  let body = '';
  if (mockMode === 'p') {
    const n = qs.filter(q => qDone(q.id)).length;
    setTimeout(() => markDrafts(qs.map(q => 'mk:' + q.id)), 0);
    body = `<p class="note">${bi('Answer at your own pace – each answer is checked straight away with a bilingual explanation and evidence. Stuck? Tap 💡 Hint for a bilingual clue.', 'Làm đến đâu kiểm tra đến đó – mỗi câu có đáp án, giải thích song ngữ và căn cứ ngay. Bí thì bấm 💡 Gợi ý (song ngữ).')} · ${n}/${qs.length}</p><div class="quiz">${qs.map(q => qCard(q, 'mk')).join('')}</div><div class="row savebar"><button class="btn ghost" data-asave="1">💾 Save · Lưu bài</button></div>`;
  } else if (mk.run) {
    body = `<div class="examcond"><b>⏱ EXAM CONDITIONS · ĐIỀU KIỆN THI</b>${bb('25 minutes. The timer only runs while this test is open on your screen: if you leave or close the page, it pauses and you continue later with the time left. Your answers are saved automatically. When the time is up, the test is submitted automatically.', '25 phút. Đồng hồ chỉ chạy khi bài đang mở trên màn hình: em thoát hoặc tắt trang thì đồng hồ tạm dừng, vào lại làm tiếp với thời gian còn lại. Bài tự lưu. Hết giờ bài tự nộp.')}</div>
     <div class="timer" id="atimer"></div><form id="tform" class="tform">${qs.map((q, i) => testItem(q, i, mk.run.ans)).join('')}<div class="row formbtns"><button class="btn ghost" type="button" data-asave="1">💾 Save · Lưu bài</button><button class="btn" type="submit">${bi('Submit', 'Nộp bài')}</button></div></form>`;
  } else if (mk.rev) {
    const r = mk.rev; const MOCK_MAX = MAXT;
    body = `<div class="card result"><h3>${bi('Result', 'Kết quả')}: ${r.ok}/${r.n} · ${Math.round(r.ok / r.n * 100)}%</h3><p class="note">${bi('Best (counts for CAT)', 'Cao nhất (tính điểm TX)')}: ${mk.best}% · ${bi('Tries', 'Số lần')}: ${mk.tries || 1}/${MOCK_MAX}</p>${(mk.tries || 0) < MOCK_MAX ? `<button class="btn" data-amt="start">${bi('Try again', 'Làm lại')} (${bi('try', 'lần')} ${(mk.tries || 0) + 1}/${MOCK_MAX})</button>` : `<p class="note">${bi('No tries left – your best score is kept.', 'Đã hết lượt – giữ điểm cao nhất.')}${K.ut ? '' : ' ' + bi('You can still use practice mode.', 'Em vẫn có thể ôn ở chế độ luyện tập.')}</p>`}</div>
     ${qs.map((q, i) => `<article class="q ${r.res[q.id] ? 'ok' : ''}"><div class="stem"><b>${i + 1}.</b> ${qt(q).q}</div><p class="yours">${bi('Your answer', 'Em trả lời')}: <b>${esc(r.give[q.id] || '—')}</b> ${r.res[q.id] ? '✅' : '❌'}</p>${fbFull(q, r.res[q.id], true)}</article>`).join('')}`;
  } else {
    const MOCK_MAX = MAXT;
    body = `<div class="card"><h3>${K.ut ? 'Unit test' : bi('Test mode', 'Chế độ kiểm tra')}</h3><p>${bi(qs.length + ' questions · 25 minutes · no answers until you submit. Up to ' + MOCK_MAX + ' tries – your best score counts towards your CAT mark.', qs.length + ' câu · 25 phút · không hiện đáp án cho đến khi nộp. Được làm tối đa ' + MOCK_MAX + ' lần – lấy điểm cao nhất tính vào điểm TX.')}</p>${(mk.tries || 0) < MOCK_MAX ? `<button class="btn navy" data-amt="start">${bi('Start the test', 'Bắt đầu kiểm tra')} (${bi('try', 'lần')} ${(mk.tries || 0) + 1}/${MOCK_MAX})</button>` : `<p class="note">${bi('No tries left.', 'Đã hết lượt kiểm tra.')}</p>`}${mk.best != null ? `<p class="note">${bi('Best', 'Cao nhất')}: ${mk.bestN}/${qs.length} (${mk.best}%)</p>` : ''}</div>`;
  }
  shell(`${unitHead(pk, K.title)}${tabs}${body}<div class="row brnav"><button class="btn ghost" data-au="${pk}">${bi('Unit menu', 'Về unit')}</button></div>`, keep);
  if (mockMode === 't' && mk.run) runTimer();
}
function testItem(q, i, saved) {
  saved = saved || {}; const Q = qt(q), name = 'tq-' + q.id, sv = saved[name];
  let body = '';
  if (q.type === 'mcq' || q.type === 'tf') body = Q.o.map((o, j) => `<label class="topt"><input type="radio" name="${name}" value="${j}" ${String(sv) === String(j) ? 'checked' : ''}> <span class="k">${String.fromCharCode(65 + j)}</span><span>${o}</span></label>`).join('');
  else if (q.type === 'multi') body = Q.o.map((o, j) => `<label class="topt"><input type="checkbox" name="${name}" value="${j}" ${[].concat(sv || []).map(String).includes(String(j)) ? 'checked' : ''}> <span>${o}</span></label>`).join('');
  else body = `<span class="tinrow"><input class="tin" name="${name}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" aria-label="${bi('Answer', 'Đáp án')}" value="${esc(saved[name] || '')}">${q.type === 'calc' ? `<button type="button" class="pmbtn" data-pmfor="${name}" title="± dấu âm · negative sign">±</button>` : ''}</span>${q.unit ? ' ' + esc(q.unit) : ''}`;
  return `<fieldset class="q"><legend><b>${i + 1}.</b> ${Q.q}</legend>${body}</fieldset>`;
}
const TEST_MS = 25 * 60000;
function runTimer() {
  clearInterval(timerT);
  const K = tk(UNITS[curPk] || {}), mk = S[K.st] || {}, run = mk.run; if (!run) return;
  if (run.left == null) run.left = run.end ? Math.max(run.end - Date.now(), 10 * 60000) : TEST_MS;   /* older attempts: keep at least 10 min */
  delete run.end;
  let last = Date.now(), k = 0;
  const tick = () => { const el = $a('#atimer'), now = Date.now();
    if (!S[K.st] || S[K.st].run !== run || !el || page !== 'mock') { clearInterval(timerT); save(); return; }
    if (!document.hidden) run.left = Math.max(0, run.left - Math.min(5000, Math.max(0, now - last)));   /* time only runs while the test is on screen */
    last = now; if (++k % 10 === 0) save();
    const m = Math.floor(run.left / 60000), s = Math.floor(run.left % 60000 / 1000);
    el.textContent = '⏱ ' + m + ':' + String(s).padStart(2, '0'); el.classList.toggle('low', run.left < 120000);
    if (!run.left) { clearInterval(timerT); toast(bi('Time is up – your test has been submitted.', 'Hết giờ – bài đã được nộp.')); submitTest(); } };
  tick(); timerT = setInterval(tick, 1000);
}
/* test answers are saved every time a student picks or types an answer */
function saveTestForm() {
  const f = $a('#tform'); if (!f || !curPk) return; const K = tk(UNITS[curPk]), run = (S[K.st] || {}).run; if (!run) return;
  const ans = {}; f.querySelectorAll('input').forEach(x => { if (x.type === 'radio') { if (x.checked) ans[x.name] = x.value; } else if (x.type === 'checkbox') { if (x.checked) (ans[x.name] ||= []).push(x.value); } else if (x.value.trim()) ans[x.name] = x.value; });
  run.ans = ans; save();
}
document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#tform')) saveTestForm(); });
let tfT = null;
document.addEventListener('input', e => { if (e.target.closest && e.target.closest('#tform')) { clearTimeout(tfT); tfT = setTimeout(saveTestForm, 400); } });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pmfor]'); if (!b) return; e.preventDefault(); const inp = document.querySelector(`#tform input[name="${b.dataset.pmfor}"]`); if (!inp) return; const v = inp.value.trim(); inp.value = /^[-−–]/.test(v) ? v.replace(/^[-−–]\s*/, '') : '-' + v; inp.focus(); saveTestForm(); });
function submitTest() {
  const U = UNITS[curPk], f = $a('#tform'); if (!U) return; const K = tk(U), mk = S[K.st] || {}; if (!mk.run) return;
  const res = {}, give = {}; let ok = 0;
  K.ids.forEach(id => { const q = QBY[id]; if (!q) return; const name = 'tq-' + id, Q = qt(q); let good = false, g = '';
    if (q.type === 'mcq' || q.type === 'tf') { const c = f && f.querySelector(`input[name="${name}"]:checked`); if (c) { g = String.fromCharCode(65 + +c.value) + '. ' + Q.o[+c.value].replace(/<[^>]+>/g, ''); good = +c.value === q.ans; } }
    else if (q.type === 'multi') { const c = f ? [...f.querySelectorAll(`input[name="${name}"]:checked`)].map(x => +x.value) : []; g = c.map(j => String.fromCharCode(65 + j)).join(', '); good = c.length === q.ans.length && q.ans.every(j => c.includes(j)); }
    else { const v = ((f && f.querySelector(`input[name="${name}"]`)) || {}).value || ''; g = v.trim(); if (g) good = CHK.ansOK(q, g); }
    res[id] = good; give[id] = g; if (good) ok++;
    const key = 'mk:' + id, st = S.ans[key] || {};
    if (!K.ut && !st.c && g) recordSingle(q, key, good);
  });
  const n = K.ids.filter(id => QBY[id]).length, p = Math.round(ok / n * 100);
  markWork(); pend((K.ut ? 'unit test ' : 'mock test ') + ok + '/' + n);
  S[K.st] = {rev: {ok, n, res, give, at: Date.now()}, last: p, best: Math.max(p, mk.best || 0), bestN: Math.max(ok, mk.bestN || 0), tries: (mk.tries || 0) + 1};
  clearInterval(timerT); checkMissions(); save(); R.stats[curPk] = subjStats(); save();
  toast(bi('Submitted: ', 'Đã nộp: ') + ok + '/' + n);
  drawMock();
}


/* ---------- ESL unit tests (Teacher's Resource papers in the class Drive folder; answers are marked here) ---------- */
const DRV = id => 'https://drive.google.com/file/d/' + id + '/view';
const DRP = id => 'https://drive.google.com/file/d/' + id + '/preview';
const UT_MAX = 3, UT_MINW = 20; /* up to 3 tries, best score counts; writing = full 15 marks if the student writes at least 20 words */
const UTEST = {
  english9: {paper: '1WVJEF1ttDm7No-O9Dowzx1IBcMd3yFlc', audio: '1vWjtkPoC34YlsAb0Eoff4HrFP9swlZjO', total: 39,
    parts: [{k: 'r', en: 'Reading exercise · questions 1–6', vi: 'Đọc · câu 1–6', type: 'abc', opts: 'ABC', key: 'BCAACB'},
            {k: 'l', en: 'Listening exercise · questions 1–8 (play the audio twice)', vi: 'Nghe · câu 1–8 (nghe 2 lần)', type: 'abc', opts: 'ABC', key: 'CABBCCBC'}],
    writing: {en: 'Writing exercise (15 marks): the article about what different generations can learn from each other – 120–160 words.', vi: 'Viết (15 điểm): bài báo về những điều các thế hệ có thể học hỏi lẫn nhau – 120–160 từ.'}},
  english10: {paper: '1UoqgdMjkYaPRMlk5qdOe9Am_xbv_CtxJ', audio: '1Y5E6GqhSYBEx1qzlhR046-6sPu12SZWp', total: 38,
    parts: [{k: 'r', en: 'Reading exercise · notes on note-taking with a laptop', vi: 'Đọc · ghi chú về việc ghi bài bằng laptop', type: 'notes',
              heads: [{en: 'Advantages (4)', vi: 'Ưu điểm (4)', n: 4, pts: [['easy to read', 'notes are easy to read (better than bad handwriting)', ['easy to read', 'easier to read', 'easy read', 'neat', 'legible', 'readable', 'clear to read', 'handwriting']], ['environment', 'no paper – better for the environment', ['environment', 'no paper', 'save paper', 'less paper', 'paperless', 'eco', 'trees']], ['order', 'easy to move notes around / change the order', ['order', 'rearrange', 'move notes', 'move the notes', 'organis', 'organiz', 'reorgani', 'move them around']], ['online', 'notes can be saved online', ['online', 'cloud', 'back up', 'backup', 'internet']]]},
                      {en: 'Disadvantages (3)', vi: 'Nhược điểm (3)', n: 3, pts: [['remember', 'people remember less information', ['remember', 'memory', 'memoris', 'memoriz', 'forget']], ['distract', 'easy to get distracted (internet, social media)', ['distract', 'social media', 'lose focus', 'concentrat']], ['battery', 'the battery might run out', ['battery', 'charge', 'power']], ['broken', 'an expensive laptop might get broken (or stolen) in lessons', ['broken', 'break', 'stolen', 'steal', 'damage', 'expensive', 'lost', 'lose the laptop']]]}]},
            {k: 'l', en: 'Listening exercise · speakers 1–6 (letters A–H, two are extra)', vi: 'Nghe · người nói 1–6 (chữ A–H, thừa 2 chữ)', type: 'abc', opts: 'ABCDEFGH', key: 'DBGAHC'}],
    writing: {en: 'Writing exercise (15 marks): an email to a friend about a university open day – 120–160 words.', vi: 'Viết (15 điểm): email cho bạn về ngày hội tư vấn của trường đại học – 120–160 từ.'}}
};
function utCard(pk) {
  const T = UTEST[pk]; if (!T) return '';
  const r = S.utest || {}, tries = r.tries || 0;
  return `<h3 style="margin:18px 0 8px">${bi('Task 3 · Unit test (Cambridge Teacher’s Resource)', 'Nhiệm vụ 3 · Unit test (đề Cambridge Teacher’s Resource)')}</h3><div class="card" style="border-top:6px solid #e0484f"><p>${bi('Reading + listening are marked here; the writing task gets full marks when you write at least ' + UT_MINW + ' words. Up to ' + UT_MAX + ' tries – your best score counts towards your CAT mark.', 'Đọc + nghe được chấm ngay; phần viết được trọn điểm nếu em viết từ ' + UT_MINW + ' từ trở lên. Được làm tối đa ' + UT_MAX + ' lần – lấy điểm cao nhất tính vào điểm TX.')}</p><div class="row"><button class="btn" data-aut="1">${r.done ? bi('See my result', 'Xem kết quả') : tries ? bi('Continue try ' + (tries + 1), 'Tiếp tục lần ' + (tries + 1)) : bi('Start the unit test', 'Làm unit test')}</button>${tries ? `<span class="note">${bi('Tries', 'Số lần')}: <b>${tries}/${UT_MAX}</b> · ${bi('Best', 'Cao nhất')}: <b>${r.best || 0}/${r.of || utMax(T)}</b></span>` : ''}</div></div>`;
}
const utMax = T => T.parts.reduce((a, P) => a + (P.type === 'abc' ? P.key.length : P.heads.reduce((x, H) => x + H.n, 0)), 0) + 15;
function drawUtest(keep) {
  const pk = curPk, T = UTEST[pk]; if (!T) { page = 'unit'; return drawUnit(); }
  useUnit(pk); if (utRemark()) setTimeout(() => toast(bi('✅ Your earlier unit test has been marked again automatically.', '✅ Đã chấm lại bài unit test em làm trước đó.')), 300);
  const r = (S.utest ||= {}), a = r.a || {}, done = !!r.done;
  const wc = s => (String(s || '').trim().match(/\S+/g) || []).length;
  const parts = T.parts.map(P => {
    let body = '';
    if (P.type === 'abc') body = [...P.key].map((k, i) => { const v = a[P.k + i], ok = v === k;
      return `<div class="utq"><b>${i + 1}</b>${[...P.opts].map(o => `<label class="uto ${done && o === k ? 'right' : ''} ${done && v === o && !ok ? 'wrong' : ''}"><input type="radio" name="ut-${P.k}${i}" value="${o}" ${v === o ? 'checked' : ''} ${done ? 'disabled' : ''}>${o}</label>`).join('')}${done ? (ok ? ' ✅' : ' ❌') : ''}</div>`; }).join('');
    else body = P.heads.map((H, h) => `<div class="uth"><b>${bi(H.en, H.vi)}</b>${Array.from({length: H.n}, (_, i) => { const id = P.k + h + '_' + i, v = a[id] || '';
      return `<div class="utn"><input class="tin" name="ut-${id}" value="${esc(v)}" ${done ? 'disabled' : ''} placeholder="${bi('short note', 'ghi chú ngắn')}">${done ? ((r.self || {})[id] ? ' ✅' : ' ⚠️') : ''}</div>`; }).join('')}
      ${done ? `<div class="fb ok"><b>${bi('Mark scheme – accept any of these', 'Đáp án – chấp nhận các ý sau')}:</b><ul>${H.pts.map(p => `<li>${esc(p[1])}</li>`).join('')}</ul><p class="note">${bi('Marked automatically: ✅ = your note matches a point of the mark scheme (each point counts once). Compare your notes with the points above.', 'Chấm tự động: ✅ = ghi chú khớp một ý trong đáp án (mỗi ý tính một lần). Em đối chiếu với các ý ở trên.')}</p></div>` : ''}</div>`).join('');
    return `<div class="card utp"><h4>${bi(P.en, P.vi)}</h4>${body}</div>`; }).join('');
  const tries = r.tries || 0;
  const sc = done ? `<div class="card result"><h3>${bi('This try', 'Lần này')}: ${r.sc}/${r.of}</h3><p class="note">${bi('Reading + listening', 'Đọc + nghe')}: ${r.sc - r.wsc}/${r.of - 15} · ${bi('Writing', 'Viết')}: ${r.wsc}/15${r.wsc ? '' : ' (' + bi('at least ' + UT_MINW + ' words needed', 'cần viết từ ' + UT_MINW + ' từ') + ')'}<br>${bi('Tries', 'Số lần')}: <b>${tries}/${UT_MAX}</b> · ${bi('Best score (counts for CAT)', 'Điểm cao nhất (tính điểm TX)')}: <b>${r.best}/${r.of}</b></p></div>` : tries ? `<div class="card"><p class="note">${bi('Try', 'Lần')} ${tries + 1}/${UT_MAX} · ${bi('Best so far', 'Cao nhất hiện tại')}: ${r.best || 0}/${utMax(T)}</p></div>` : '';
  shell(`${unitHead(pk, 'Unit test')}${sc}
   <div class="card"><div class="row"><a class="btn navy" href="${DRV(T.paper)}" target="_blank" rel="noopener">📄 ${bi('Open the test paper', 'Mở đề')}</a><a class="btn ghost" href="${DRV(T.audio)}" target="_blank" rel="noopener">🎧 ${bi('Open the audio', 'Mở file nghe')}</a></div>
   <iframe class="utaudio" src="${DRP(T.audio)}" title="Listening audio" allow="autoplay"></iframe><p class="note">${bi('Read the paper in the new tab and choose your answers here.', 'Đọc đề ở tab mới và chọn đáp án ở đây.')}</p></div>
   <form id="utform">${parts}
   <div class="card utp"><h4>${bi('Writing', 'Viết')}</h4><p>${bi(T.writing.en, T.writing.vi)}</p><textarea name="ut-w" rows="9" ${done ? 'disabled' : ''} placeholder="${bi('Write here…', 'Viết ở đây…')}">${esc(a.w || '')}</textarea><p class="note" id="utwc">${wc(a.w)} ${bi('words', 'từ')}</p>${done && r.wchk ? `<div class="fb ${r.wsc >= 15 ? 'ok' : 'no'}"><b>${bi('Writing checklist', 'Bảng tiêu chí bài viết')}:</b><ul class="wchk">${r.wchk.map(c => `<li>${c[0] ? '✅' : '⚠️'} ${esc(vi() ? c[2] : c[1])}<span class="fbo">${esc(vi() ? c[1] : c[2])}</span></li>`).join('')}</ul><p class="note">${r.wsc >= 15 ? bi('You did the writing task, so you get the full 15 marks. Use the ⚠️ points to improve.', 'Em đã làm bài viết nên được trọn 15 điểm. Xem các mục ⚠️ để viết tốt hơn.') : bi('Your writing is too short or repeats the same words, so it gets a low mark. Write a real answer of 120–160 words.', 'Bài viết quá ngắn hoặc lặp chữ cho đủ độ dài nên điểm thấp. Em hãy viết bài thật, 120–160 từ.')}</p></div>` : ''}</div>
   ${done ? '' : `<div class="row formbtns"><button class="btn ghost" type="button" data-asave="1">💾 Save · Lưu bài</button><button class="btn" type="submit">${bi('Submit the unit test', 'Nộp unit test')}</button></div>`}</form>
   <div class="row brnav"><button class="btn ghost" data-au="${pk}">${bi('Unit menu', 'Về unit')}</button>${done ? (tries < UT_MAX ? `<button class="btn ghost" data-aut="redo">${bi('Try again', 'Làm lại')} (${bi('try', 'lần')} ${tries + 1}/${UT_MAX})</button>` : `<span class="note">${bi('No tries left – your best score is kept.', 'Đã hết lượt làm lại – giữ điểm cao nhất.')}</span>`) : ''}</div>`, keep);
  const ta = $a('textarea[name="ut-w"]'); if (ta) ta.oninput = () => { const e = $a('#utwc'); if (e) e.textContent = wc(ta.value) + ' ' + bi('words', 'từ'); (S.utest.a ||= {}).w = ta.value; clearTimeout(drawUtest.t); drawUtest.t = setTimeout(save, 800); };
}
/* reading notes are marked automatically against the mark-scheme points (each point once) */
function noteMarks(T, a) {
  const self = {}; T.parts.forEach(P => { if (P.type !== 'notes') return; P.heads.forEach((H, h) => { const used = new Set();
    for (let i = 0; i < H.n; i++) { const id = P.k + h + '_' + i, v = ' ' + String(a[id] || '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ') + ' ';
      if (v.trim().split(' ').length < 1 || !v.trim()) continue;
      const j = H.pts.findIndex((p, k) => !used.has(k) && (p[2] || [p[0]]).some(alt => v.includes(alt) || v.includes(' ' + alt)));
      if (j >= 0) { used.add(j); self[id] = true; } } }); });
  return self;
}
/* writing: checklist feedback; a real attempt (20+ words, not repeated filler) gets the full 15 marks */
function writeMark(T, text) {
  const v = String(text || ''), n = CHK.words(v), all = v.toLowerCase().match(/[a-z']+/g) || [], uniq = all.length ? new Set(all).size / all.length : 0;
  const lw = CHK.localWrite({words: '120 160', task: T.writing.en, t: T.writing.en}, v);
  const real = n >= UT_MINW && uniq >= 0.35;
  return {wsc: real ? 15 : Math.min(14, Math.round((lw.score || 0) * 1.5)), wchk: lw.chk.concat([[uniq >= 0.35 || !n, 'Not repeating the same words to reach the length', 'Không lặp chữ cho đủ độ dài']])};
}
function utScore(T, r) {
  let sc = 0, of = 0;
  r.self = noteMarks(T, r.a || {});
  T.parts.forEach(P => { if (P.type === 'abc') { of += P.key.length; [...P.key].forEach((k, i) => { if ((r.a || {})[P.k + i] === k) sc++; }); }
    else P.heads.forEach((H, h) => { of += H.n; for (let i = 0; i < H.n; i++) if (r.self[P.k + h + '_' + i]) sc++; }); });
  const W = writeMark(T, (r.a || {}).w); r.wchk = W.wchk; r.auto = 2;
  return {sc: sc + W.wsc, of: of + 15, wsc: W.wsc, best: Math.max(r.prevBest || 0, r.best || 0, sc + W.wsc)};
}
/* when a student opens the unit test again, anything submitted before this marking existed is marked now */
function utRemark() {
  const T = UTEST[curPk], r = S.utest; if (!T || !r || !r.done || r.auto === 2) return 0;
  Object.assign(r, utScore(T, r)); save(); return 1;
}
function submitUtest() {
  const T = UTEST[curPk], f = $a('#utform'); if (!T || !f) return;
  const a = {}; new FormData(f).forEach((v, k) => { a[k.replace(/^ut-/, '')] = String(v).trim(); });
  if (pkClosed(curPk)) { closedToast(); return; }
  const o = S.utest || {}; if ((o.tries || 0) >= UT_MAX) return; markWork();
  const r = S.utest = {a, done: Date.now(), self: {}, tries: (o.tries || 0) + 1, prevBest: o.best || 0};
  Object.assign(r, utScore(T, r)); pend('unit test ' + r.sc + '/' + r.of); save(); R.stats[curPk] = subjStats(); save(); toast(bi('Unit test submitted', 'Đã nộp unit test')); scrollTo(0, 0); drawUtest();
}
document.addEventListener('submit', e => { if (e.target.id === 'utform') { e.preventDefault(); submitUtest(); } }, true);
function saveUtForm() { const f = $a('#utform'); if (!f || !S.utest || S.utest.done) return; const a = (S.utest.a ||= {}); new FormData(f).forEach((v, k) => { a[k.replace(/^ut-/, '')] = String(v); }); save(); }
let utT = null;
document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#utform')) saveUtForm(); });
document.addEventListener('input', e => { if (e.target.closest && e.target.closest('#utform')) { clearTimeout(utT); utT = setTimeout(saveUtForm, 500); } });

/* ---------- leaderboard + CAT ---------- */
function subChips(r, W, k, warn) {
  return `<span class="schips">${SUBJ.filter(x => W.units[x.id]).map(x => { let v = statOf(r.stats, W.units[x.id])[k]; if (v == null && k === 'l') v = 0; const bad = v != null && v < warn;
    return `<span class="schip${bad ? ' warn' : ''}" style="--c:${x.col}" title="${x.name}">${x.name.slice(0, 3)} ${v == null ? '—' : v + '%'}</span>`; }).join('')}</span>`;
}
const totCell = (v, warn) => `<b class="tot${v != null && v < warn ? ' warn' : ''}">${v == null ? '—' : v + '%'}</b>`;
async function drawBoard() {
  shell(`<h2>${bi('Leaderboard', 'Bảng xếp hạng')}</h2><p class="note">${bi('Loading…', 'Đang tải…')}</p>`);
  try { R.stats[BC.P.key] = subjStats(); if (R.name && GAS) await gasPush(); await loadBoard(true); } catch (e) {}
  if (page !== 'board') return;
  const W = WEEKS[selW], B = boardRows(W), me = B.find(r => r.name === R.name), C = catOfWeek(W);
  const tabs = `<div class="tabs">${WEEKS.map((X, i) => `<button class="tab${i === selW ? ' on' : ''}" data-abw="${i}" style="${i === selW ? 'background:var(--navy)' : ''}">${wOpen(X) ? '' : '🔒 '}Week ${X.w}</button>`).join('')}</div>`;
  const head = me ? `<div class="counts" style="margin:10px 0 14px"><div class="count" style="border-color:var(--navy);color:var(--navy)">${bi('Rank', 'Hạng')} · Week ${W.w}<b>#${B.indexOf(me) + 1} / ${B.length}</b></div><div class="count" style="border-color:#2fa45a;color:#1f7a40">Learned<b>${me.l}%</b></div><div class="count" style="border-color:#e09a00;color:#a86b00">Accuracy<b>${me.a == null ? '—' : me.a + '%'}</b></div><div class="count" style="border-color:#f5c443;color:#a86b00">⭐ ${bi('Stars', 'Sao')}<b>${me.stars}</b></div></div>` : '';
  const warn = B.some(r => r.l < LRN_WARN || (r.a != null && r.a < ACC_WARN));
  const table = !wOpen(W) ? `<div class="card"><p class="note">${ICON.lock} ${bi('Week ' + W.w + ' opens on ' + dmy(W.open) + '.', 'Tuần ' + W.w + ' mở vào ' + dmy(W.open) + '.')}</p></div>` : !Object.keys(W.units).length ? `<div class="card"><p class="note">${bi('No units this week yet.', 'Tuần này chưa có unit.')}</p></div>` :
   `<div class="card scroll"><table class="lb"><thead><tr><th>#</th><th>${bi('Student', 'Học sinh')}</th><th>Learned · Week ${W.w}</th><th>Accuracy</th><th>⭐</th><th>${bi('Work days', 'Ngày làm bài')}</th></tr></thead><tbody>${B.map((r, i) =>
    `<tr class="${r.name === R.name ? 'mine' : ''}"><td><b>${i + 1}</b></td><td><span class="who">${mascot(SUBJ[[...r.name].reduce((a, c) => a + c.charCodeAt(0), 0) % 4].id, 34)}${esc(r.name)}</span></td><td class="subc">${totCell(r.l, LRN_WARN)}${subChips(r, W, 'l', LRN_WARN)}</td><td class="subc">${totCell(r.a, ACC_WARN)}${subChips(r, W, 'a', ACC_WARN)}</td><td><b>${r.stars}</b></td><td>${r.wdn}/${BONUS_DAYS}${r.bonus ? ' ✅' : ''}</td></tr>`).join('')}</tbody></table>
   <p class="note">${bb('Ranked by Learned (% of the week’s 3 tasks done), then Accuracy (% of answered questions correct), then stars.', 'Xếp hạng theo Learned (% đã làm của 3 nhiệm vụ trong tuần), bằng nhau xét Accuracy (% câu đúng trên số câu đã làm), rồi tới số sao.')}</p>
   ${warn ? `<p class="warnnote">⚠️ ${bb('Red labels: Learned below 50% or Accuracy below 60% – please catch up and revise this week’s units.', 'Nhãn đỏ: Learned dưới 50% hoặc Accuracy dưới 60% – em cần làm bù và ôn lại các unit của tuần này.')}</p>` : ''}</div>`;
  const cat = C ? `<div class="card scroll" style="margin-top:14px;border-top:6px solid #d62828"><h2 style="color:#d62828">CAT ${C.n} · ${C.weeks.map(w => 'Week ' + w).join(' + ')} <span class="note">(${ddmm(C.from)} – ${ddmm(C.to)})</span></h2>
   <table class="lb"><thead><tr><th>${bi('Student', 'Học sinh')}</th>${SUBJ.map(s => `<th style="color:${s.col}">${s.name}</th>`).join('')}</tr></thead><tbody>${B.slice().sort((a, b) => a.name.localeCompare(b.name)).map(r =>
     `<tr class="${r.name === R.name ? 'mine' : ''}"><td><b>${esc(r.name)}</b></td>${r.cats[C.n - 1].map(m => `<td>${markPill(m.mark)}${m.mark != null ? `<span class="asub">${m.vals.map(v => v + '%').join(' + ')}${m.part ? ' · ' + bi('so far', 'tạm tính') : ''}</span>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  shell(`<h2>${bi('Leaderboard', 'Bảng xếp hạng')}</h2>${tabs}${head}${table}<h2 style="margin-top:18px">${bi('Coursework (CAT) marks', 'Điểm thường xuyên (CAT)')}</h2>${catNote()}${cat}
   <p class="note"><span class="mark a">8–10</span> <span class="mark b">6.5–7.9</span> <span class="mark c">5–6.4</span> <span class="mark d">${bi('below 5', 'dưới 5')}</span></p>`);
}

/* ---------- my progress ---------- */
function drawProg() {
  const cards = SUBJ.map(s => {
    const rows = WEEKS.filter(W => W.units[s.id] && wOpen(W)).map(W => { const pk = W.units[s.id], P = PACKS[pk], st = R.stats[pk] || {}, p = st.l || 0, t = st.t || [0, 0, 0];
      const weak = (st.weak || []).map(id => { const x = (P.subs || []).find(y => y.id === id); return x ? (x.no ? x.no + ' ' : '') + tx(x) : ''; }).filter(Boolean);
      return `<div class="topic"><b>Week ${W.w} · ${esc(tx(P.c6.label))} · ${esc(tx(P.c6.title))}${wClosed(W) ? ' 🔒' : ''}</b><em>${subjWeek(W, s.id, R.stats, R.wd)}%</em><div class="abar"><i style="width:${p}%;background:${s.col}"></i></div><span class="note">Learned ${p}% · Accuracy ${st.a == null ? '—' : st.a + '%'} · Quiz ${t[0]}% · Mock ${t[1]}% · Unit test ${t[2]}%${hasBonus(W, R.wd) ? ' · +10%' : ''}${weak.length ? ' · <b style="color:#d9434b">' + bi('Needs work: ', 'Cần ôn: ') + esc(weak.join('; ')) + '</b>' : ''}</span> <button class="btn ghost" style="min-height:36px;padding:4px 12px" data-au="${pk}">${bi('Open', 'Mở')}</button></div>`; }).join('');
    const cm = CATS.map(C => `<span title="CAT ${C.n}">CAT ${C.n} ${markPill(catMark(C, R.stats, R.wd, s.id).mark)}</span>`).join(' ');
    return `<div class="card" style="border-top:6px solid ${s.col}"><div class="row">${mascot(s.id, 48)}<h3>${s.name}</h3><span style="margin-left:auto">${cm}</span></div>${rows || `<p class="note">${bi('No unit open yet.', 'Chưa có unit nào mở.')}</p>`}</div>`; }).join('');
  const W = WEEKS[curWeekIdx()];
  shell(`<h2>${bi('My progress', 'Tiến độ của tôi')}</h2>${catNote()}<div class="counts" style="margin:10px 0 12px"><div class="count" style="border-color:var(--navy);color:var(--navy)">${bi('Work days', 'Ngày làm bài')} · Week ${W.w}<b>${wdIn(W, R.wd)}/${BONUS_DAYS}</b></div><div class="count" style="border-color:#f07a1a;color:#c25400">${bi('Day streak', 'Chuỗi ngày')}<b>${streak(R.days)}</b></div><div class="count" style="border-color:#2fa45a;color:#1f7a40">${bi('Bonus', 'Thưởng')}<b>${hasBonus(W, R.wd) ? '+10%' : '—'}</b></div><div class="count" style="border-color:#e09a00;color:#a86b00">XP<b>${allXP()}</b></div></div><div class="acts">${cards}</div>`);
}

/* ---------- rewards ---------- */
const ACHN = {vocab: ['Word Master', 'Bậc thầy từ vựng'], perfect: ['Perfect Score', 'Điểm tuyệt đối'], master: ['Chapter Master', 'Làm chủ chương'], analyst: ['Analyst', 'Nhà phân tích'], decision: ['Decision Maker', 'Người ra quyết định'], case: ['Case Solver', 'Giải tình huống']};
function drawRew() {
  const ch = WEEKS.filter(W => (R.chest || {})['w' + W.w]);
  const list = []; WEEKS.forEach(W => SUBJ.forEach(s => { const pk = W.units[s.id]; if (!pk) return; const P = PACKS[pk], a = (R.subj[P.store] || {}).ach || {}; (P.ach || []).forEach(k => list.push({k, ok: !!a[k], n: (ACHN[k] || [k, k])[vi() ? 1 : 0], d: tx(P.c6.label) + ' · ' + s.name, c: s.col})); }));
  shell(`<h2>${bi('Rewards', 'Phần thưởng')}</h2><div class="card" style="margin:10px 0 14px"><div class="reward">${CHEST}<div><h3>${bi('Week chests opened', 'Rương tuần đã mở')}: ${ch.length}</h3><p class="note">${ch.length ? ch.map(W => 'Week ' + W.w).join(', ') : bi('Finish every unit in a week to open its chest.', 'Hoàn thành mọi unit trong tuần để mở rương.')}</p></div></div></div>
  <h3 style="margin-bottom:8px">${bi('Badges', 'Huy hiệu')}</h3><div class="badges">${list.map(x => `<div class="badge${x.ok ? '' : ' off'}">${badgeSvg(x.c)}<b>${esc(x.n)}</b><p class="note">${esc(x.d)}</p></div>`).join('')}</div>`);
}

/* ---------- roadmap ---------- */
function drawGuide() {
  const rows = WEEKS.map((W, i) => `<tr${i === curWeekIdx() ? ' style="background:#fff4cc"' : ''}><td><b>Week ${W.w}</b><br><span class="note">${bi('opens', 'mở')} ${dmy(W.open)}</span><br><span class="note">${W.term}</span></td>${SUBJ.map(s => { const pk = W.units[s.id]; return `<td>${pk && PACKS[pk] ? `<button class="btn ghost" style="min-height:34px;padding:4px 10px;margin:2px 0;font-size:13px" data-au="${pk}">${wOpen(W) ? '' : '🔒 '}${esc(tx(PACKS[pk].c6.label))}: ${esc(tx(PACKS[pk].c6.title))}</button>` : `<span class="note">${W.mid ? bi('Midterm revision – coming soon', 'Ôn giữa kỳ – sắp cập nhật') : ''}</span>`}</td>`; }).join('')}</tr>`).join('');
  shell(`<h2>${bi('Roadmap to Midterm 3', 'Lộ trình đến giữa kỳ 3')}</h2><p class="note">${bi('Each week opens on its date. Midterm 3: Week 4 (from 04/01/2027).', 'Mỗi tuần mở đúng ngày. Giữa kỳ 3: Tuần 4 (từ 04/01/2027).')}</p>${catNote()}
  <div class="card scroll"><table><thead><tr><th>${bi('Week', 'Tuần')}</th>${SUBJ.map(s => `<th style="color:${s.col}">${s.name}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`);
}

/* ---------- on + events (the arena is the only interface) ---------- */
function on(p) {
  page = p || page || 'home';
  const el = document.getElementById('arena'); el.hidden = false; document.body.classList.add('arena-on');
  if (location.hash !== '#arena') history.replaceState(null, '', '#arena');
  markDay(); draw();
}
function off() {}
const isOn = () => document.body.classList.contains('arena-on');
function afterAnswer() {
  if (page === 'read' && TMP.readTab === 'rv') { const r = revInfo(), q = $a('#qbar'); if (q) q.innerHTML = qbarHtml({n: r.ans, of: r.n, sc: r.ans ? Math.round(r.cor / r.ans * 100) : 0, done: r.done});
    if (r.done && !TMP.rvDone) { TMP.rvDone = 1; toast(bi('🎉 Review complete – +15% on Science CAT 1!', '🎉 Hoàn thành ôn tập – được +15% điểm thường xuyên Science!')); } }
  if (page === 'br') { const b = UNITS[curPk].branches[curB], t = brStat(b), q = $a('#qbar'); if (q) q.innerHTML = qbarHtml(t); if (t.done && !(TMP.brDone || {})[curPk + curB]) { (TMP.brDone ||= {})[curPk + curB] = 1; toast(bi('Branch ' + b.no + ' complete!', 'Hoàn thành nhánh ' + b.no + '!')); R.stats[curPk] = subjStats(); save(); } }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-arena],[data-an],[data-as],[data-aw],[data-aw2],[data-au],[data-ab],[data-am],[data-amt],[data-al],[data-aout],[data-aut],[data-autest],[data-aqr],[data-abw],[data-asave],[data-ard],[data-arv]'); if (!b) return;
  if (b.dataset.arena !== undefined) { e.preventDefault(); e.stopPropagation(); on('home'); return; }
  if (!b.closest('#arena')) return;
  e.preventDefault();
  if (b.dataset.an) { page = b.dataset.an; draw(); }
  else if (b.dataset.as) subjChooser(b.dataset.as);
  else if (b.dataset.aw) { const i = +b.dataset.aw; selW = i; if (!wOpen(WEEKS[i])) toast(bi('Week ' + WEEKS[i].w + ' opens on ' + dmy(WEEKS[i].open) + '.', 'Tuần ' + WEEKS[i].w + ' mở vào ' + dmy(WEEKS[i].open) + '.')); drawHome(); }
  else if (b.dataset.aw2) { selW = +b.dataset.aw2; drawChal(); }
  else if (b.dataset.abw) { selW = +b.dataset.abw; drawBoard(); }
  else if (b.dataset.au) openUnit(b.dataset.au);
  else if (b.dataset.ard) { TMP.readTab = b.dataset.ard; page = 'read'; draw(); window.scrollTo(0, 0); }
  else if (b.dataset.arv) { TMP.readTab = 'rv'; TMP.rvSec = b.dataset.arv; page = 'read'; draw(); window.scrollTo(0, 0); }
  else if (b.dataset.ab) { curB = +b.dataset.ab; page = 'br'; draw(); }
  else if (b.dataset.am) { testKind = 'mk'; const U = UNITS[curPk]; if (!(unitBrDone(curPk) || isTest())) { toast(bi('Finish all the theory quizzes first.', 'Hãy làm xong các quiz lý thuyết trước.')); return; } mockMode = b.dataset.am; page = 'mock'; draw(); }
  else if (b.dataset.amt === 'start') { const K = tk(UNITS[curPk]); if (pkClosed(curPk)) { closedToast(); return; } if (((S[K.st] || {}).tries || 0) >= MAXT) return; S[K.st] = Object.assign(S[K.st] || {}, {run: {left: TEST_MS, ans: {}}, rev: null}); save(); drawMock(); }
  else if (b.dataset.autest) { testKind = 'ut'; mockMode = 't'; page = 'mock'; draw(); }
  else if (b.dataset.aqr) { if (pkClosed(curPk)) { closedToast(); return; } const q = quizInfo(curPk); if (!q.canRedo) return; S.qz = {tries: q.arch + 1, best: Math.max((S.qz || {}).best || 0, q.cur)}; quizIds(curPk).forEach(id => { delete S.ans[id]; }); save(); toast(bi('Attempt ' + (q.attempt + 1) + ' started – your best score is kept.', 'Bắt đầu lần ' + (q.attempt + 1) + ' – điểm cao nhất vẫn được giữ.')); drawUnit(); }
  else if (b.dataset.al) { R.lang = b.dataset.al; save(); draw(true); }
  else if (b.dataset.asave) { saveTestForm(); saveUtForm(); save(); if (GAS && R.name) gasPush(); toast(bi('✅ Saved – you can come back and continue any time.', '✅ Đã lưu bài – em có thể quay lại làm tiếp bất cứ lúc nào.')); }
  else if (b.dataset.aut) { if (b.dataset.aut === 'redo') { const o = S.utest || {}; if ((o.tries || 0) >= UT_MAX) return; S.utest = {a: o.a, tries: o.tries, best: o.best, of: o.of}; } page = 'utest'; save(); draw(); }
  else if (b.dataset.aout !== undefined) { gasPush(); R.name = ''; drawLogin(); }
}, true);
document.addEventListener('submit', e => { if (e.target.id === 'tform') { e.preventDefault(); const f = e.target, U = UNITS[curPk]; const blank = tk(U).ids.filter(id => QBY[id] && !f.querySelector(`[name="tq-${id}"]:checked`) && !(f.querySelector(`input.tin[name="tq-${id}"]`) || {}).value).length; if (blank && !confirmBlank(blank)) return; submitTest(); } }, true);
function confirmBlank(n) { const k = 'blank' + n; if (TMP[k]) { TMP[k] = 0; return true; } TMP[k] = 1; toast(bi(n + ' question(s) not answered – press Submit again to finish.', 'Còn ' + n + ' câu chưa làm – bấm Nộp bài lần nữa để nộp.')); return false; }

function closedToast() { toast(bi('This week is closed – review only.', 'Tuần này đã đóng – chỉ được xem lại.')); }
const ANS_ACTS = new Set(['opt', 'mopt', 'mcheck', 'inp', 'inpchk', 'msel', 'chip', 'bkt', 'self', 'done', 'struct']);
document.addEventListener('click', e => { const b = e.target.closest('#arena [data-act]'); if (!b || !curPk || !['br', 'mock'].includes(page)) return; if (ANS_ACTS.has(b.dataset.act) && pkClosed(curPk)) { e.preventDefault(); e.stopPropagation(); closedToast(); } }, true);
document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#arena') && e.target.dataset && e.target.dataset.act && curPk && pkClosed(curPk)) { e.stopPropagation(); closedToast(); draw(true); } }, true);
/* answers inside the arena update the card in place */
const _refreshCard = refreshCard;
refreshCard = function (key) {
  if (!isOn()) return _refreshCard(key);
  const id = key.includes(':') ? key.split(':')[1] : key, ctx = key.includes(':') ? key.split(':')[0] : '', el = document.getElementById('q-' + key.replace(':', '-'));
  if (el && QBY[id]) el.outerHTML = qCard(QBY[id], ctx);
  markWork(); checkMissions(); save(); afterAnswer();
};
/* the old city / chapter screens are retired: every route leads to the arena */
const _render = render;
render = function () { if (isOn()) { draw(true); return; } _render.apply(this, arguments); };
rerenderKeep = function () { if (isOn()) draw(true); };
go = function () { on(page === 'login' ? 'home' : page); };
const _nameModal = nameModal;
nameModal = function (then) { if (GAS) { R.name = ''; document.getElementById('arena').hidden = false; document.body.classList.add('arena-on'); drawLogin(); return; } return _nameModal(then); };
const _gasSwitch = gasSwitch;
gasSwitch = async function (name, then) { const r = await _gasSwitch(name, then); markDay(); if (isOn()) { if (curPk) useUnit(curPk); draw(); } return r; };
window.__uts = unitTaskStats;
/* for the parent report: the 3 tasks of every unit, recomputed from a student's saved work */
window.__report = () => { const cur = BC.P && BC.P.key, out = {}; WEEKS.forEach(W => Object.entries(W.units).forEach(([sid, pk]) => { if (!R.subj[PACKS[pk].store]) { out[pk] = {w: W.w, sid, tasks: [0, 0, 0].map((_, i) => ({done: false, pct: 0})), score: 0}; return; } useUnit(pk); const T = taskList(pk); out[pk] = {w: W.w, sid, tasks: T.map(t => ({done: !!t.done, pct: Math.round(t.pct * 100)})), score: Math.round(T.reduce((a, t) => a + t.pct, 0) / 3 * 100)}; R.stats[pk] = subjStats(); out[pk].week = subjWeek(W, sid, R.stats, R.wd); out[pk].bonus = hasBonus(W, R.wd); })); if (cur) activate(cur); return {units: out, wd: R.wd || [], cat: CATS.map(C => ({n: C.n, weeks: C.weeks, subj: Object.fromEntries(SUBJ.map(x => [x.id, catMark(C, R.stats, R.wd, x.id)]))}))}; };
/* leaving the page: save everything now */
const flushAll = () => { try { saveTestForm(); saveUtForm(); save(); if (GAS && R.name) gasPush(); } catch (e) {} };
document.addEventListener('visibilitychange', () => { if (document.hidden) flushAll(); else checkVersion(); });
window.addEventListener('pagehide', flushAll);
/* a new version on the server: offer to update (answers are saved first) */
const BUILD = '1798898278';
let verShown = false;
async function checkVersion() {
  if (verShown || BUILD.startsWith('__')) return;
  try { const r = await fetch('version.json?t=' + Date.now(), {cache: 'no-store'}); if (!r.ok) return; const j = await r.json();
    if (j && j.build && String(j.build) !== BUILD) { verShown = true; const d = document.createElement('div'); d.className = 'newver';
      d.innerHTML = '<b>✨ Có bản cập nhật mới · New version</b><button class="btn">Update · Cập nhật</button>';
      d.querySelector('button').onclick = async () => { d.querySelector('button').textContent = '…'; flushAll(); try { if (GAS && R.name) await gasPush(); } catch (e) {} location.reload(); };
      document.body.appendChild(d); } } catch (e) {}
}
setInterval(checkVersion, 3 * 60000); setTimeout(checkVersion, 20000);
window.ARENA = {on, off, draw, q: id => QBY[id], R: () => R, S: () => S, uts: pk => unitTaskStats(pk)};
on('home');
})();

/* ===== ARENA END ===== */
}
