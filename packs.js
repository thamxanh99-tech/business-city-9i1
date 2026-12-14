/* Subject packs. Each pack has the same shape; app.js activates one at a time.
   To add a subject: create a file that sets window.PACKS.<key> = {...} and load it before app.js. */
window.PACKS = window.PACKS || {};
PACKS.business = {
  key: 'business', theme: 'city', order: 1, icon: 'case', slogan: 'Learn Business. Build Your Future.',
  brand: {name: 'Business City', sub: 'Cambridge IGCSE Business Studies'},
  subject: {en: 'Business Studies', vi: 'Kinh doanh'},
  c6: Object.assign({label: {en: 'Chapter 6', vi: 'Chương 6'}}, BC.c6),
  mapNote: {en: 'Chapter names are taken from the Coursebook contents (27 chapters). Chapters 1–5 are closed; Chapter 7 onwards is coming soon.', vi: 'Tên chương lấy từ mục lục Coursebook (27 chương). Chương 1–5 đã đóng, Chương 7 trở đi sắp mở.'},
  sectionWord: {en: 'Section', vi: 'Phần'},
  chapters: BC.chapters, sections: BC.sections, vocab: BC.vocab, subs: BC.subs, methods: BC.methods,
  concepts: BC.concepts, confusions: BC.confusions, examSkills: BC.examSkills, mistakes: BC.mistakes,
  acts: BC.acts, Q: BC.Q, ceo: BC.ceo, store: 'business', cloudDoc: 'c6',
  missions: [
    {n:1, kind:'academy', icon:'book', anchor:'p1', en:'Business Academy', vi:'Học viện Kinh doanh', d:{en:'Read and pass a quick check.', vi:'Đọc bài và làm bài kiểm tra nhanh.'}},
    {n:2, kind:'vocab', icon:'cards', anchor:'p2-vocab', en:'Business Vocabulary', vi:'Từ vựng Kinh doanh', d:{en:'Flashcards and word games.', vi:'Thẻ từ và trò chơi từ vựng.'}},
    {n:3, kind:'graded', icon:'clip', anchor:'p3-a', en:'Coursebook Practice', vi:'Luyện tập Coursebook', d:{en:'14 Coursebook questions.', vi:'14 câu Coursebook.'}},
    {n:4, kind:'graded', icon:'bulb', anchor:'p3-b', en:'Knowledge Challenge', vi:'Thử thách Kiến thức', d:{en:'16 Workbook and challenge questions.', vi:'16 câu Workbook và thử thách.'}},
    {n:5, kind:'mastery', icon:'medal', anchor:'p3-weak', en:'Business Mastery', vi:'Làm chủ Kinh doanh', d:{en:'Revise your mistakes.', vi:'Ôn lại câu làm sai.'}}
  ],
  parts: [
    {id:'p3-a', part:'A', m:3, en:'Part A – Coursebook (14)', vi:'Phần A – Coursebook (14 câu)'},
    {id:'p3-b', part:'B', m:4, en:'Part B – Workbook (5)', vi:'Phần B – Workbook (5 câu)'},
    {id:'p3-c', part:'C', m:4, flat:true, nostat:true, en:'Part C – Challenge (11)', vi:'Phần C – Thử thách (11 câu)'}
  ],
  practice: [
    {part:'A', m:3, ids:['cb-ex-avg','cb-6.1-1','cb-6.2','cb-6.3-1','cb-6.3-2','cb-ty1-1','cb-6.4-a','cb-6.4-b','cb-6.4-c','cb-6.5-1','cb-6.5-2','cb-6.6-1','cb-ty2-2','cb-eq1-b']},
    {part:'B', m:4, ids:['wb-6.1','wb-6.3','wb-6.4-a','wb-6.5','wb-arb-b']},
    {part:'C', m:4, ids:['kc-sort-1','kc-sort-2','kc-6','kc-7','kc-8','kc-9','kc-12','boss-2','boss-7','boss-8','boss-14']}
  ],
  ach: ['vocab','perfect','master']
};
