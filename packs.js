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
    {n:1, kind:'academy', icon:'book', anchor:'p1', en:'Business Academy', vi:'Học viện Kinh doanh', d:{en:'Read the Coursebook content and pass a quick check after each section.', vi:'Đọc nội dung Coursebook và làm bài kiểm tra nhanh sau mỗi phần.'}},
    {n:2, kind:'vocab', icon:'cards', anchor:'p2-vocab', en:'Business Vocabulary', vi:'Từ vựng Kinh doanh', d:{en:'Flashcards, Vocabulary Market and the definition challenge.', vi:'Thẻ từ vựng, Chợ từ vựng và thử thách định nghĩa.'}},
    {n:3, kind:'graded', icon:'bulb', anchor:'p3-c', en:'Knowledge Challenge', vi:'Thử thách Kiến thức', d:{en:'Spot the difference between easily confused ideas; Business Sorting.', vi:'Phân biệt các khái niệm dễ nhầm; trò Phân loại.'}},
    {n:4, kind:'graded', icon:'clip', anchor:'p3-a', en:'Business Practice', vi:'Luyện tập Kinh doanh', d:{en:'Coursebook and Workbook exercises with answers.', vi:'Bài tập Coursebook và Workbook kèm đáp án.'}},
    {n:5, kind:'case', icon:'case', anchor:'p3-case', en:'Case Study Challenge', vi:'Thử thách Tình huống', d:{en:'CEO Decision game and case-study analysis.', vi:'Trò chơi Quyết định CEO và phân tích tình huống.'}},
    {n:6, kind:'boss', icon:'trophy', anchor:'p3-d', en:'Boss Challenge', vi:'Thử thách Trùm cuối', d:{en:'Mixed Chapter 6 test in Cambridge style.', vi:'Bài kiểm tra tổng hợp Chương 6 theo phong cách Cambridge.'}},
    {n:7, kind:'mastery', icon:'medal', anchor:'p3-weak', en:'Business Mastery', vi:'Làm chủ Kinh doanh', d:{en:'Personal revision built from your mistakes.', vi:'Ôn tập cá nhân từ những câu bạn làm sai.'}}
  ],
  parts: [
    {id:'p3-a', part:'A', m:4, en:'Part A – Coursebook Exercises', vi:'Phần A – Bài tập Coursebook'},
    {id:'p3-b', part:'B', m:4, en:'Part B – Workbook Exercises', vi:'Phần B – Bài tập Workbook', nostat:true},
    {id:'p3-c', part:'C', m:3, flat:true, en:'Part C – Cambridge-style Practice (written for this app)', vi:'Phần C – Luyện tập kiểu Cambridge (biên soạn bổ sung)'}
  ],
  ach: ['vocab','analyst','decision','case','perfect','master']
};
