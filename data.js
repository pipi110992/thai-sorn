// ข้อมูลบทเรียนและคำศัพท์สำหรับแอป "Thai Sorn (ไทยสอนอ่าน)" ป.1 - ป.3
// โครงสร้าง segments: type = 'c' (พยัญชนะต้น), 'v' (สระ), 'f' (ตัวสะกด), 'tone' (วรรณยุกต์)

const HERO_CLASSES = [
  {
    id: 'tank',
    name: 'อัศวินโล่ราชสีห์',
    role: 'สายดุดัน (แท้ง)',
    desc: 'เกราะหนักทนทาน พลังชีวิตสูง รับดาเมจบอสได้สบาย',
    standee: 'assets/char_tank.png',
    head: 'assets/head_tank.png',
    quote: 'วันนี้อ่านคำไหนดี? โล่ราชสีห์พร้อมปกป้องเสมอ!',
    accent: '#F59E0B',
    baseStats: { hp: 160, atk: 65, def: 110, mag: 35 }
  },
  {
    id: 'sword',
    name: 'นักดาบเวหาสีคราม',
    role: 'สายบาลานซ์ (นักดาบ)',
    desc: 'โจมตีรวดเร็ว สมดุลทั้งรุกและรับ เก็บ EXP ได้ไว',
    standee: 'assets/char_sword.png',
    head: 'assets/head_sword.png',
    quote: 'มาฝึกสะกดคำกัน! ดาบเวหาพร้อมลุยทุกด่านแล้ว!',
    accent: '#38BDF8',
    baseStats: { hp: 125, atk: 95, def: 80, mag: 55 }
  },
  {
    id: 'mage',
    name: 'จอมเวทคริสตัลน้อย',
    role: 'สายพลังเวท (นักเวทหญิง)',
    desc: 'พลังเวทมหาศาล ตอบถูกต่อเนื่องได้โบนัส EXP และดาเมจเวทแรง',
    standee: 'assets/char_mage.png',
    head: 'assets/head_mage.png',
    quote: 'คัมภีร์ภาษาไทยสนุกมากเลย มาอ่านออกเสียงด้วยกันนะ!',
    accent: '#E879F9',
    baseStats: { hp: 95, atk: 50, def: 55, mag: 135 }
  }
];

const RPG_BOSSES = [
  {
    id: 'slime',
    name: 'ราชาสไลม์มรกต',
    title: 'เจ้าแห่งป่าคำศัพท์',
    image: 'assets/boss_slime.png',
    baseHp: 150,
    baseAtk: 24
  },
  {
    id: 'golem',
    name: 'โกเลมศิลาอักษร',
    title: 'ผู้พิทักษ์แท่นหินโบราณ',
    image: 'assets/boss_golem.png',
    baseHp: 220,
    baseAtk: 30
  }
];

// อุปกรณ์สวมใส่ 12 ชิ้น (ใช้ภาพ PNG วาดมือพื้นหลังใสทั้งหมด 100% ไม่ใช้อีโมจิ)
const RPG_ITEMS = [
  { id: 'w_wood', name: 'ดาบไม้ฝึกหัด', slot: 'weapon', rarity: 'common', price: 0, stats: { atk: 10 }, img: 'assets/it_w_wood.png' },
  { id: 'w_axe', name: 'ขวานศึกเหล็กกล้า', slot: 'weapon', rarity: 'rare', price: 60, stats: { atk: 26, hp: 15 }, img: 'assets/it_w_axe.png' },
  { id: 'w_staff', name: 'คทาคริสตัลชมพู', slot: 'weapon', rarity: 'epic', price: 120, stats: { mag: 38, atk: 10 }, img: 'assets/it_w_staff.png' },
  { id: 'w_blade', name: 'ดาบปีกสวรรค์สีคราม', slot: 'weapon', rarity: 'legend', price: 220, stats: { atk: 48, mag: 25 }, img: 'assets/it_w_blade.png' },

  { id: 'a_tunic', name: 'เสื้อนักผจญภัย', slot: 'armor', rarity: 'common', price: 0, stats: { def: 10, hp: 15 }, img: 'assets/it_a_tunic.png' },
  { id: 'a_iron', name: 'เกราะเงินอัศวินทอง', slot: 'armor', rarity: 'rare', price: 75, stats: { def: 28, hp: 35 }, img: 'assets/it_a_iron.png' },
  { id: 'a_robe', name: 'ชุดคลุมมหาจอมเวท', slot: 'armor', rarity: 'epic', price: 140, stats: { mag: 30, def: 20, hp: 25 }, img: 'assets/it_a_robe.png' },

  { id: 's_buckler', name: 'โล่ไม้ขอบเหล็ก', slot: 'shield', rarity: 'common', price: 45, stats: { def: 16, hp: 15 }, img: 'assets/it_s_buckler.png' },
  { id: 's_tower', name: 'โล่ราชสีห์ทองคำ', slot: 'shield', rarity: 'epic', price: 150, stats: { def: 42, hp: 45 }, img: 'assets/it_s_tower.png' },

  { id: 'h_cap', name: 'หมวกขนนกนักปราชญ์', slot: 'hat', rarity: 'rare', price: 80, stats: { mag: 18, hp: 20 }, img: 'assets/it_h_cap.png' },
  { id: 'h_wiz', name: 'หมวกแม่มดดาวทอง', slot: 'hat', rarity: 'epic', price: 135, stats: { mag: 34, def: 12 }, img: 'assets/it_h_wiz.png' },
  { id: 'h_crown', name: 'มงกุฎราชันย์ทับทิม', slot: 'hat', rarity: 'legend', price: 260, stats: { hp: 55, atk: 28, def: 28, mag: 40 }, img: 'assets/it_h_crown.png' }
];

const THAI_ALPHABET = [
  { char: 'ก', name: 'ก ไก่', sound: 'กอ', read: 'กอ-ไก่', group: 'กลาง' },
  { char: 'ข', name: 'ข ไข่', sound: 'ขอ', read: 'ขอ-ไข่', group: 'สูง' },
  { char: 'ฃ', name: 'ฃ ขวด', sound: 'ขอ', read: 'ขอ-ขวด', group: 'สูง' },
  { char: 'ค', name: 'ค ควาย', sound: 'คอ', read: 'คอ-ควาย', group: 'ต่ำ' },
  { char: 'ฅ', name: 'ฅ คน', sound: 'คอ', read: 'คอ-คน', group: 'ต่ำ' },
  { char: 'ฆ', name: 'ฆ ระฆัง', sound: 'คอ', read: 'คอ-ระ-ฆัง', group: 'ต่ำ' },
  { char: 'ง', name: 'ง งู', sound: 'งอ', read: 'งอ-งู', group: 'ต่ำ' },
  { char: 'จ', name: 'จ จาน', sound: 'จอ', read: 'จอ-จาน', group: 'กลาง' },
  { char: 'ฉ', name: 'ฉ ฉิ่ง', sound: 'ฉอ', read: 'ฉอ-ฉิ่ง', group: 'สูง' },
  { char: 'ช', name: 'ช ช้าง', sound: 'ชอ', read: 'ชอ-ช้าง', group: 'ต่ำ' },
  { char: 'ซ', name: 'ซ โซ่', sound: 'ซอ', read: 'ซอ-โซ่', group: 'ต่ำ' },
  { char: 'ฌ', name: 'ฌ เฌอ', sound: 'ชอ', read: 'ชอ-เชอ', group: 'ต่ำ' },
  { char: 'ญ', name: 'ญ หญิง', sound: 'ยอ', read: 'ยอ-หญิง', group: 'ต่ำ' },
  { char: 'ฎ', name: 'ฎ ชฎา', sound: 'ดอ', read: 'ดอ-ชะ-ดา', group: 'กลาง' },
  { char: 'ฏ', name: 'ฏ ปฏัก', sound: 'ตอ', read: 'ตอ-ปะ-ตัก', group: 'กลาง' },
  { char: 'ฐ', name: 'ฐ ฐาน', sound: 'ถอ', read: 'ถอ-ฐาน', group: 'สูง' },
  { char: 'ฑ', name: 'ฑ มณโฑ', sound: 'ทอ', read: 'ทอ-มน-โท', group: 'ต่ำ' },
  { char: 'ฒ', name: 'ฒ ผู้เฒ่า', sound: 'ทอ', read: 'ทอ-ผู้-เฒ่า', group: 'ต่ำ' },
  { char: 'ณ', name: 'ณ เณร', sound: 'นอ', read: 'นอ-เนน', group: 'ต่ำ' },
  { char: 'ด', name: 'ด เด็ก', sound: 'ดอ', read: 'ดอ-เด็ก', group: 'กลาง' },
  { char: 'ต', name: 'ต เต่า', sound: 'ตอ', read: 'ตอ-เต่า', group: 'กลาง' },
  { char: 'ถ', name: 'ถ ถุง', sound: 'ถอ', read: 'ถอ-ถุง', group: 'สูง' },
  { char: 'ท', name: 'ท ทหาร', sound: 'ทอ', read: 'ทอ-ทะ-หาน', group: 'ต่ำ' },
  { char: 'ธ', name: 'ธ ธง', sound: 'ทอ', read: 'ทอ-ธง', group: 'ต่ำ' },
  { char: 'น', name: 'น หนู', sound: 'นอ', read: 'นอ-หนู', group: 'ต่ำ' },
  { char: 'บ', name: 'บ ใบไม้', sound: 'บอ', read: 'บอ-ใบ-ไม้', group: 'กลาง' },
  { char: 'ป', name: 'ป ปลา', sound: 'ปอ', read: 'ปอ-ปลา', group: 'กลาง' },
  { char: 'ผ', name: 'ผ ผึ้ง', sound: 'ผอ', read: 'ผอ-ผึ้ง', group: 'สูง' },
  { char: 'ฝ', name: 'ฝ ฝา', sound: 'ฝอ', read: 'ฝอ-ฝา', group: 'สูง' },
  { char: 'พ', name: 'พ พาน', sound: 'พอ', read: 'พอ-พาน', group: 'ต่ำ' },
  { char: 'ฟ', name: 'ฟ ฟัน', sound: 'ฟอ', read: 'ฟอ-ฟัน', group: 'ต่ำ' },
  { char: 'ภ', name: 'ภ สำเภา', sound: 'พอ', read: 'พอ-สำ-เภา', group: 'ต่ำ' },
  { char: 'ม', name: 'ม ม้า', sound: 'มอ', read: 'มอ-ม้า', group: 'ต่ำ' },
  { char: 'ย', name: 'ย ยักษ์', sound: 'ยอ', read: 'ยอ-ยัก', group: 'ต่ำ' },
  { char: 'ร', name: 'ร เรือ', sound: 'รอ', read: 'รอ-เรือ', group: 'ต่ำ' },
  { char: 'ล', name: 'ล ลิง', sound: 'ลอ', read: 'ลอ-ลิง', group: 'ต่ำ' },
  { char: 'ว', name: 'ว แหวน', sound: 'วอ', read: 'วอ-แหวน', group: 'ต่ำ' },
  { char: 'ศ', name: 'ศ ศาลา', sound: 'สอ', read: 'สอ-สา-ลา', group: 'สูง' },
  { char: 'ษ', name: 'ษ ฤๅษี', sound: 'สอ', read: 'สอ-รือ-สี', group: 'สูง' },
  { char: 'ส', name: 'ส เสือ', sound: 'สอ', read: 'สอ-เสือ', group: 'สูง' },
  { char: 'ห', name: 'ห หีบ', sound: 'หอ', read: 'หอ-หีบ', group: 'สูง' },
  { char: 'ฬ', name: 'ฬ จุฬา', sound: 'ลอ', read: 'ลอ-จุ-ฬา', group: 'ต่ำ' },
  { char: 'อ', name: 'อ อ่าง', sound: 'ออ', read: 'ออ-อ่าง', group: 'กลาง' },
  { char: 'ฮ', name: 'ฮ นกฮูก', sound: 'ฮอ', read: 'ฮอ-นก-ฮูก', group: 'ต่ำ' }
];

const LESSON_CATEGORIES = [
  {
    id: 'alphabet',
    title: 'ก–ฮ และสระพื้นฐาน',
    subtitle: 'ชี้ฟังเสียงพยัญชนะ 44 ตัว และฝึกคำพื้นฐาน',
    badge: 'พื้นฐาน',
    color: '#2563EB',
    bgSoft: '#DBEAFE',
    borderDark: '#1D4ED8',
    hasAlphabetBoard: true,
    words: [
      {
        id: 'a1', word: 'กา', reading: 'กา', hint: 'นกตัวสีดำ ร้อง กา กา',
        syllables: [{ text: 'กา', speak: 'กา', parts: [{ t: 'ก', type: 'c', speak: 'กอ' }, { t: 'า', type: 'v', speak: 'อา' }] }]
      },
      {
        id: 'a2', word: 'ตา', reading: 'ตา', hint: 'อวัยวะใช้มองดูสิ่งต่างๆ',
        syllables: [{ text: 'ตา', speak: 'ตา', parts: [{ t: 'ต', type: 'c', speak: 'ตอ' }, { t: 'า', type: 'v', speak: 'อา' }] }]
      },
      {
        id: 'a3', word: 'ปู', reading: 'ปู', hint: 'สัตว์น้ำมีก้าม เดินข้างๆ',
        syllables: [{ text: 'ปู', speak: 'ปู', parts: [{ t: 'ป', type: 'c', speak: 'ปอ' }, { t: 'ู', type: 'v', speak: 'อู' }] }]
      },
      {
        id: 'a4', word: 'หู', reading: 'หู', hint: 'อวัยวะใช้ฟังเสียง',
        syllables: [{ text: 'หู', speak: 'หู', parts: [{ t: 'ห', type: 'c', speak: 'หอ' }, { t: 'ู', type: 'v', speak: 'อู' }] }]
      },
      {
        id: 'a5', word: 'ใบ', reading: 'ใบ', hint: 'ใบไม้สีเขียวบนต้นไม้',
        syllables: [{ text: 'ใบ', speak: 'ใบ', parts: [{ t: 'ใ', type: 'v', speak: 'ไอ' }, { t: 'บ', type: 'c', speak: 'บอ' }] }]
      },
      {
        id: 'a6', word: 'โต', reading: 'โต', hint: 'มีขนาดใหญ่ขึ้น',
        syllables: [{ text: 'โต', speak: 'โต', parts: [{ t: 'โ', type: 'v', speak: 'โอ' }, { t: 'ต', type: 'c', speak: 'ตอ' }] }]
      },
      {
        id: 'a7', word: 'ม้า', reading: 'ม้า', hint: 'สัตว์สี่เท้า วิ่งเร็วมาก',
        syllables: [{ text: 'ม้า', speak: 'ม้า', parts: [{ t: 'ม', type: 'c', speak: 'มอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }]
      },
      {
        id: 'a8', word: 'ไก่', reading: 'ไก่', hint: 'สัตว์ปีก ขันตอนเช้า',
        syllables: [{ text: 'ไก่', speak: 'ไก่', parts: [{ t: 'ไ', type: 'v', speak: 'ไอ' }, { t: 'ก', type: 'c', speak: 'กอ' }, { t: '่', type: 'tone', speak: 'ไม้เอก' }] }]
      }
    ]
  },
  {
    id: 'two_syllable',
    title: 'คำ 2 พยางค์น่ารู้',
    subtitle: 'ฝึกแบ่งพยางค์และสะกดคำที่ใช้บ่อยในชีวิตประจำวัน',
    badge: 'ป.1–ป.2',
    color: '#16A34A',
    bgSoft: '#DCFCE7',
    borderDark: '#15803D',
    words: [
      {
        id: 't1', word: 'มะลิ', reading: 'มะ-ลิ', hint: 'ดอกไม้สีขาว กลิ่นหอม',
        syllables: [
          { text: 'มะ', speak: 'มะ', parts: [{ t: 'ม', type: 'c', speak: 'มอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ลิ', speak: 'ลิ', parts: [{ t: 'ล', type: 'c', speak: 'ลอ' }, { t: 'ิ', type: 'v', speak: 'อิ' }] }
        ]
      },
      {
        id: 't2', word: 'ดินสอ', reading: 'ดิน-สอ', hint: 'อุปกรณ์ใช้เขียนและวาดรูป',
        syllables: [
          { text: 'ดิน', speak: 'ดิน', parts: [{ t: 'ด', type: 'c', speak: 'ดอ' }, { t: 'ิ', type: 'v', speak: 'อิ' }, { t: 'น', type: 'f', speak: 'นอ' }] },
          { text: 'สอ', speak: 'สอ', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'อ', type: 'v', speak: 'ออ' }] }
        ]
      },
      {
        id: 't3', word: 'กระเป๋า', reading: 'กระ-เป๋า', hint: 'ใช้ใส่สมุดและหนังสือไปโรงเรียน',
        syllables: [
          { text: 'กระ', speak: 'กระ', parts: [{ t: 'กร', type: 'c', speak: 'กอ-รอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'เป๋า', speak: 'เป๋า', parts: [{ t: 'ป', type: 'c', speak: 'ปอ' }, { t: 'เ-า', type: 'v', speak: 'เอา' }, { t: '๋', type: 'tone', speak: 'ไม้จัตวา' }] }
        ]
      },
      {
        id: 't4', word: 'กระดาน', reading: 'กระ-ดาน', hint: 'แผ่นใหญ่หน้าห้องเรียนที่คุณครูเขียน',
        syllables: [
          { text: 'กระ', speak: 'กระ', parts: [{ t: 'กร', type: 'c', speak: 'กอ-รอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ดาน', speak: 'ดาน', parts: [{ t: 'ด', type: 'c', speak: 'ดอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'น', type: 'f', speak: 'นอ' }] }
        ]
      },
      {
        id: 't5', word: 'ผีเสื้อ', reading: 'ผี-เสื้อ', hint: 'แมลงปีกสวยหลากสี ชอบตอมดอกไม้',
        syllables: [
          { text: 'ผี', speak: 'ผี', parts: [{ t: 'ผ', type: 'c', speak: 'ผอ' }, { t: 'ี', type: 'v', speak: 'อี' }] },
          { text: 'เสื้อ', speak: 'เสื้อ', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'เ-ือ', type: 'v', speak: 'เอือ' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }
        ]
      },
      {
        id: 't6', word: 'หนังสือ', reading: 'หนัง-สือ', hint: 'มีตัวอักษรและภาพ ให้เราเปิดอ่าน',
        syllables: [
          { text: 'หนัง', speak: 'หนัง', parts: [{ t: 'หน', type: 'c', speak: 'หอ-นอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ง', type: 'f', speak: 'งอ' }] },
          { text: 'สือ', speak: 'สือ', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'ื-อ', type: 'v', speak: 'อือ' }] }
        ]
      },
      {
        id: 't7', word: 'โรงเรียน', reading: 'โรง-เรียน', hint: 'สถานที่ที่เรามาเรียนหนังสือกับเพื่อนๆ',
        syllables: [
          { text: 'โรง', speak: 'โรง', parts: [{ t: 'โ', type: 'v', speak: 'โอ' }, { t: 'ร', type: 'c', speak: 'รอ' }, { t: 'ง', type: 'f', speak: 'งอ' }] },
          { text: 'เรียน', speak: 'เรียน', parts: [{ t: 'ร', type: 'c', speak: 'รอ' }, { t: 'เ-ีย', type: 'v', speak: 'เอีย' }, { t: 'น', type: 'f', speak: 'นอ' }] }
        ]
      },
      {
        id: 't8', word: 'แตงโม', reading: 'แตง-โม', hint: 'ผลไม้เปลือกเขียว เนื้อสีแดงหวานฉ่ำ',
        syllables: [
          { text: 'แตง', speak: 'แตง', parts: [{ t: 'แ', type: 'v', speak: 'แอ' }, { t: 'ต', type: 'c', speak: 'ตอ' }, { t: 'ง', type: 'f', speak: 'งอ' }] },
          { text: 'โม', speak: 'โม', parts: [{ t: 'โ', type: 'v', speak: 'โอ' }, { t: 'ม', type: 'c', speak: 'มอ' }] }
        ]
      }
    ]
  },
  {
    id: 'matra',
    title: 'มาตราตัวสะกด 8 แม่',
    subtitle: 'แม่กก กด กบ กง กน กม เกย เกอว แยกสีตัวสะกดชัดเจน',
    badge: 'ป.2',
    color: '#D97706',
    bgSoft: '#FEF3C7',
    borderDark: '#B45309',
    words: [
      {
        id: 'm1', word: 'นก', reading: 'นก', hint: 'แม่กก (ก สะกด) — สัตว์มีปีก บินบนท้องฟ้า',
        syllables: [{ text: 'นก', speak: 'นก', parts: [{ t: 'น', type: 'c', speak: 'นอ' }, { t: 'โ-ะ', type: 'v', speak: 'โอะ' }, { t: 'ก', type: 'f', speak: 'กอ' }] }]
      },
      {
        id: 'm2', word: 'เป็ด', reading: 'เป็ด', hint: 'แม่กด (ด สะกด) — สัตว์ปีก ว่ายน้ำเก่ง ร้อง ก้าบๆ',
        syllables: [{ text: 'เป็ด', speak: 'เป็ด', parts: [{ t: 'ป', type: 'c', speak: 'ปอ' }, { t: 'เ-็', type: 'v', speak: 'เอะ' }, { t: 'ด', type: 'f', speak: 'ดอ' }] }]
      },
      {
        id: 'm3', word: 'กบ', reading: 'กบ', hint: 'แม่กบ (บ สะกด) — สัตว์ครึ่งบกครึ่งน้ำ กระโดดเก่ง',
        syllables: [{ text: 'กบ', speak: 'กบ', parts: [{ t: 'ก', type: 'c', speak: 'กอ' }, { t: 'โ-ะ', type: 'v', speak: 'โอะ' }, { t: 'บ', type: 'f', speak: 'บอ' }] }]
      },
      {
        id: 'm4', word: 'ช้าง', reading: 'ช้าง', hint: 'แม่กง (ง สะกด) — สัตว์บกตัวใหญ่ มีงวงและงา',
        syllables: [{ text: 'ช้าง', speak: 'ช้าง', parts: [{ t: 'ช', type: 'c', speak: 'ชอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ง', type: 'f', speak: 'งอ' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }]
      },
      {
        id: 'm5', word: 'บ้าน', reading: 'บ้าน', hint: 'แม่กน (น สะกด) — ที่อยู่อาศัยของครอบครัว',
        syllables: [{ text: 'บ้าน', speak: 'บ้าน', parts: [{ t: 'บ', type: 'c', speak: 'บอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'น', type: 'f', speak: 'นอ' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }]
      },
      {
        id: 'm6', word: 'ส้ม', reading: 'ส้ม', hint: 'แม่กม (ม สะกด) — ผลไม้ทรงกลม รสเปรี้ยวอมหวาน',
        syllables: [{ text: 'ส้ม', speak: 'ส้ม', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'โ-ะ', type: 'v', speak: 'โอะ' }, { t: 'ม', type: 'f', speak: 'มอ' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }]
      },
      {
        id: 'm7', word: 'กล้วย', reading: 'กล้วย', hint: 'แม่เกย (ย สะกด) — ผลไม้สีเหลืองเป็นหวี',
        syllables: [{ text: 'กล้วย', speak: 'กล้วย', parts: [{ t: 'กล', type: 'c', speak: 'กอ-ลอ' }, { t: 'ัว', type: 'v', speak: 'อัว' }, { t: 'ย', type: 'f', speak: 'ยอ' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }]
      },
      {
        id: 'm8', word: 'แมว', reading: 'แมว', hint: 'แม่เกอว (ว สะกด) — สัตว์เลี้ยงขี้อ้อน ร้อง เหมียวๆ',
        syllables: [{ text: 'แมว', speak: 'แมว', parts: [{ t: 'แ', type: 'v', speak: 'แอ' }, { t: 'ม', type: 'c', speak: 'มอ' }, { t: 'ว', type: 'f', speak: 'วอ' }] }]
      }
    ]
  },
  {
    id: 'cluster',
    title: 'คำควบกล้ำ',
    subtitle: 'ฝึกออกเสียงควบ ร ล ว ทั้งควบแท้และควบไม่แท้',
    badge: 'ป.2–ป.3',
    color: '#E11D48',
    bgSoft: '#FFE4E6',
    borderDark: '#BE123C',
    words: [
      {
        id: 'c1', word: 'ปลา', reading: 'ปลา', hint: 'ควบแท้ (ปล) — สัตว์น้ำ หายใจด้วยเหงือก',
        syllables: [{ text: 'ปลา', speak: 'ปลา', parts: [{ t: 'ปล', type: 'c', speak: 'ปอ-ลอ' }, { t: 'า', type: 'v', speak: 'อา' }] }]
      },
      {
        id: 'c2', word: 'ครู', reading: 'ครู', hint: 'ควบแท้ (คร) — ผู้สอนหนังสือให้ความรู้แก่เด็กๆ',
        syllables: [{ text: 'ครู', speak: 'ครู', parts: [{ t: 'คร', type: 'c', speak: 'คอ-รอ' }, { t: 'ู', type: 'v', speak: 'อู' }] }]
      },
      {
        id: 'c3', word: 'กลอง', reading: 'กลอง', hint: 'ควบแท้ (กล) — เครื่องดนตรีใช้ตีให้จังหวะ',
        syllables: [{ text: 'กลอง', speak: 'กลอง', parts: [{ t: 'กล', type: 'c', speak: 'กอ-ลอ' }, { t: 'อ', type: 'v', speak: 'ออ' }, { t: 'ง', type: 'f', speak: 'งอ' }] }]
      },
      {
        id: 'c4', word: 'ขวาน', reading: 'ขวาน', hint: 'ควบแท้ (ขว) — เครื่องมือใช้ผ่าฟืน',
        syllables: [{ text: 'ขวาน', speak: 'ขวาน', parts: [{ t: 'ขว', type: 'c', speak: 'ขอ-วอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'น', type: 'f', speak: 'นอ' }] }]
      },
      {
        id: 'c5', word: 'แปรง', reading: 'แปรง', hint: 'ควบแท้ (ปร) — แปรงสีฟันใช้ทำความสะอาดฟัน',
        syllables: [{ text: 'แปรง', speak: 'แปรง', parts: [{ t: 'แ', type: 'v', speak: 'แอ' }, { t: 'ปร', type: 'c', speak: 'ปอ-รอ' }, { t: 'ง', type: 'f', speak: 'งอ' }] }]
      },
      {
        id: 'c6', word: 'ทราย', reading: 'ซาย', hint: 'ควบไม่แท้ (ทร ออกเสียง ซ) — เม็ดละเอียดที่ชายทะเล',
        syllables: [{ text: 'ทราย', speak: 'ซาย', parts: [{ t: 'ทร', type: 'c', speak: 'ซอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ย', type: 'f', speak: 'ยอ' }] }]
      },
      {
        id: 'c7', word: 'จริง', reading: 'จิง', hint: 'ควบไม่แท้ (จร ออกเสียง จ) — ถูกต้อง แท้จริง ไม่โกหก',
        syllables: [{ text: 'จริง', speak: 'จิง', parts: [{ t: 'จร', type: 'c', speak: 'จอ' }, { t: 'ิ', type: 'v', speak: 'อิ' }, { t: 'ง', type: 'f', speak: 'งอ' }] }]
      },
      {
        id: 'c8', word: 'สร้าง', reading: 'ส้าง', hint: 'ควบไม่แท้ (สร ออกเสียง ส) — ทำให้เกิดขึ้น เช่น สร้างบ้าน',
        syllables: [{ text: 'สร้าง', speak: 'ส้าง', parts: [{ t: 'สร', type: 'c', speak: 'สอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ง', type: 'f', speak: 'งอ' }, { t: '้', type: 'tone', speak: 'ไม้โท' }] }]
      }
    ]
  },
  {
    id: 'p5_matra',
    title: 'ตัวสะกดไม่ตรงมาตรา & ร หัน',
    subtitle: 'คำ 2–3 พยางค์ระดับ ป.4–ป.5 (รร, แม่กน/กด/กบ/กก ไม่ตรงรูป)',
    badge: 'ป.4–ป.5',
    color: '#7C3AED',
    bgSoft: '#EDE9FE',
    borderDark: '#5B21B6',
    words: [
      {
        id: 'p1', word: 'บรรยาย', reading: 'บัน-ยาย', hint: 'ร หัน (รร) ไม่มีตัวสะกด อ่านออกเสียงเป็น อะ + น สะกด',
        syllables: [
          { text: 'บรร', speak: 'บัน', parts: [{ t: 'บ', type: 'c', speak: 'บอ' }, { t: 'รร', type: 'v', speak: 'ร หัน ออกเสียง อัน' }] },
          { text: 'ยาย', speak: 'ยาย', parts: [{ t: 'ย', type: 'c', speak: 'ยอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ย', type: 'f', speak: 'ยอ' }] }
        ]
      },
      {
        id: 'p2', word: 'ภูมิใจ', reading: 'พูม-ใจ', hint: 'มิ ไม่ออกเสียงสระอิ อ่านเป็นแม่กม (ม สะกด)',
        syllables: [
          { text: 'ภูมิ', speak: 'พูม', parts: [{ t: 'ภ', type: 'c', speak: 'พอ' }, { t: 'ู', type: 'v', speak: 'อู' }, { t: 'ม', type: 'f', speak: 'มอ' }] },
          { text: 'ใจ', speak: 'ใจ', parts: [{ t: 'ใ', type: 'v', speak: 'ไอ' }, { t: 'จ', type: 'c', speak: 'จอ' }] }
        ]
      },
      {
        id: 'p3', word: 'ประโยชน์', reading: 'ประ-โยด', hint: 'จ สะกดแม่กด และ น์ เป็นตัวการันต์ไม่ออกเสียง',
        syllables: [
          { text: 'ประ', speak: 'ประ', parts: [{ t: 'ปร', type: 'c', speak: 'ปอ-รอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'โยชน์', speak: 'โยด', parts: [{ t: 'โ', type: 'v', speak: 'โอ' }, { t: 'ย', type: 'c', speak: 'ยอ' }, { t: 'จ', type: 'f', speak: 'ดอ' }] }
        ]
      },
      {
        id: 'p4', word: 'สัปดาห์', reading: 'สับ-ดา', hint: 'ป สะกดแม่กบ และ ห์ เป็นตัวการันต์ — ระยะเวลา 7 วัน',
        syllables: [
          { text: 'สัป', speak: 'สับ', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ป', type: 'f', speak: 'บอ' }] },
          { text: 'ดาห์', speak: 'ดา', parts: [{ t: 'ด', type: 'c', speak: 'ดอ' }, { t: 'า', type: 'v', speak: 'อา' }] }
        ]
      },
      {
        id: 'p5', word: 'สามัคคี', reading: 'สา-มัก-คี', hint: 'ค สะกดแม่กก — ความพร้อมเพรียงปรองดองกัน',
        syllables: [
          { text: 'สา', speak: 'สา', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'า', type: 'v', speak: 'อา' }] },
          { text: 'มัค', speak: 'มัก', parts: [{ t: 'ม', type: 'c', speak: 'มอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ค', type: 'f', speak: 'กอ' }] },
          { text: 'คี', speak: 'คี', parts: [{ t: 'ค', type: 'c', speak: 'คอ' }, { t: 'ี', type: 'v', speak: 'อี' }] }
        ]
      },
      {
        id: 'p6', word: 'กตัญญู', reading: 'กะ-ตัน-ยู', hint: 'ญ สะกดแม่กน — รู้บุญคุณผู้มีพระคุณ',
        syllables: [
          { text: 'ก', speak: 'กะ', parts: [{ t: 'ก', type: 'c', speak: 'กอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ตัญ', speak: 'ตัน', parts: [{ t: 'ต', type: 'c', speak: 'ตอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ญ', type: 'f', speak: 'นอ' }] },
          { text: 'ญู', speak: 'ยู', parts: [{ t: 'ญ', type: 'c', speak: 'ยอ' }, { t: 'ู', type: 'v', speak: 'อู' }] }
        ]
      },
      {
        id: 'p7', word: 'ธรรมชาติ', reading: 'ทำ-มะ-ชาด', hint: 'รร + ม สะกดแม่กม และ ติ สะกดแม่กด ไม่ออกเสียงสระอิ',
        syllables: [
          { text: 'ธรร', speak: 'ทำ', parts: [{ t: 'ธ', type: 'c', speak: 'ทอ' }, { t: 'รร', type: 'v', speak: 'ร หัน' }, { t: 'ม', type: 'f', speak: 'มอ' }] },
          { text: 'มะ', speak: 'มะ', parts: [{ t: 'ม', type: 'c', speak: 'มอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ชาติ', speak: 'ชาด', parts: [{ t: 'ช', type: 'c', speak: 'ชอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ต', type: 'f', speak: 'ดอ' }] }
        ]
      },
      {
        id: 'p8', word: 'เศรษฐกิจ', reading: 'เสด-ถะ-กิด', hint: 'ศร ควบไม่แท้ (ออกเสียง ส) + ฐ/จ สะกดแม่กด',
        syllables: [
          { text: 'เศรษ', speak: 'เสด', parts: [{ t: 'ศร', type: 'c', speak: 'สอ' }, { t: 'เ', type: 'v', speak: 'เอ' }, { t: 'ษ', type: 'f', speak: 'ดอ' }] },
          { text: 'ฐะ', speak: 'ถะ', parts: [{ t: 'ฐ', type: 'c', speak: 'ถอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'กิจ', speak: 'กิด', parts: [{ t: 'ก', type: 'c', speak: 'กอ' }, { t: 'ิ', type: 'v', speak: 'อิ' }, { t: 'จ', type: 'f', speak: 'ดอ' }] }
        ]
      }
    ]
  },
  {
    id: 'p5_hard',
    title: 'คำยากระดับ ป.5 (การันต์ & อักษรนำ)',
    subtitle: 'ฝึกอ่านคำประสม คำมีตัวการันต์ และคำที่มักอ่านผิดในชั้น ป.5',
    badge: 'ป.5',
    color: '#0F766E',
    bgSoft: '#CCFBF1',
    borderDark: '#115E59',
    words: [
      {
        id: 'h1', word: 'ประวัติ', reading: 'ประ-หวัด', hint: 'อักษรนำพยางค์หลัง (ห นำ ว) และ ติ สะกดแม่กด',
        syllables: [
          { text: 'ประ', speak: 'ประ', parts: [{ t: 'ปร', type: 'c', speak: 'ปอ-รอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'วัติ', speak: 'หวัด', parts: [{ t: 'หว', type: 'c', speak: 'หอ-วอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ต', type: 'f', speak: 'ดอ' }] }
        ]
      },
      {
        id: 'h2', word: 'อนุญาต', reading: 'อะ-นุ-ยาด', hint: 'ต สะกดแม่กด (คำนี้ไม่มีสระอิบน ต เต่า) — ยินยอมให้ทำได้',
        syllables: [
          { text: 'อะ', speak: 'อะ', parts: [{ t: 'อ', type: 'c', speak: 'ออ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'นุ', speak: 'นุ', parts: [{ t: 'น', type: 'c', speak: 'นอ' }, { t: 'ุ', type: 'v', speak: 'อุ' }] },
          { text: 'ญาต', speak: 'ยาด', parts: [{ t: 'ญ', type: 'c', speak: 'ยอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ต', type: 'f', speak: 'ดอ' }] }
        ]
      },
      {
        id: 'h3', word: 'ปรารถนา', reading: 'ปราด-ถะ-หนา', hint: 'ร เป็นตัวสะกดแม่กน/กด + พยางค์หลังออกเสียง ห นำ น (หนา)',
        syllables: [
          { text: 'ปรารถ', speak: 'ปราด', parts: [{ t: 'ปร', type: 'c', speak: 'ปอ-รอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'ถ', type: 'f', speak: 'ดอ' }] },
          { text: 'ถะ', speak: 'ถะ', parts: [{ t: 'ถ', type: 'c', speak: 'ถอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'นา', speak: 'หนา', parts: [{ t: 'หน', type: 'c', speak: 'หอ-นอ' }, { t: 'า', type: 'v', speak: 'อา' }] }
        ]
      },
      {
        id: 'h4', word: 'มัธยัสถ์', reading: 'มัด-ทะ-ยัด', hint: 'ธ และ ส สะกดแม่กด + ถ์ การันต์ — รู้จักประหยัดอดออม',
        syllables: [
          { text: 'มัธ', speak: 'มัด', parts: [{ t: 'ม', type: 'c', speak: 'มอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ธ', type: 'f', speak: 'ดอ' }] },
          { text: 'ทะ', speak: 'ทะ', parts: [{ t: 'ท', type: 'c', speak: 'ทอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ยัสถ์', speak: 'ยัด', parts: [{ t: 'ย', type: 'c', speak: 'ยอ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ส', type: 'f', speak: 'ดอ' }] }
        ]
      },
      {
        id: 'h5', word: 'อุทยาน', reading: 'อุด-ทะ-ยาน', hint: 'ท สะกดแม่กดและออกเสียงเชื่อม ทะ — สวนป่าขนาดใหญ่',
        syllables: [
          { text: 'อุท', speak: 'อุด', parts: [{ t: 'อ', type: 'c', speak: 'ออ' }, { t: 'ุ', type: 'v', speak: 'อุ' }, { t: 'ท', type: 'f', speak: 'ดอ' }] },
          { text: 'ทะ', speak: 'ทะ', parts: [{ t: 'ท', type: 'c', speak: 'ทอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ยาน', speak: 'ยาน', parts: [{ t: 'ย', type: 'c', speak: 'ยอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'น', type: 'f', speak: 'นอ' }] }
        ]
      },
      {
        id: 'h6', word: 'ภาพยนตร์', reading: 'พาบ-พะ-ยน', hint: 'พ สะกดแม่กบ + ตร์ การันต์ไม่ออกเสียง — หนังที่ฉายบนจอ',
        syllables: [
          { text: 'ภาพ', speak: 'พาบ', parts: [{ t: 'ภ', type: 'c', speak: 'พอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'พ', type: 'f', speak: 'บอ' }] },
          { text: 'พะ', speak: 'พะ', parts: [{ t: 'พ', type: 'c', speak: 'พอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ยนตร์', speak: 'ยน', parts: [{ t: 'ย', type: 'c', speak: 'ยอ' }, { t: 'โ-ะ', type: 'v', speak: 'โอะ' }, { t: 'น', type: 'f', speak: 'นอ' }] }
        ]
      },
      {
        id: 'h7', word: 'อัศจรรย์', reading: 'อัด-สะ-จัน', hint: 'ศ สะกดแม่กด + รร (ร หัน) + ย์ การันต์ — น่าทึ่ง แปลกประหลาดใจ',
        syllables: [
          { text: 'อัศ', speak: 'อัด', parts: [{ t: 'อ', type: 'c', speak: 'ออ' }, { t: 'ั', type: 'v', speak: 'อะ' }, { t: 'ศ', type: 'f', speak: 'ดอ' }] },
          { text: 'สะ', speak: 'สะ', parts: [{ t: 'ส', type: 'c', speak: 'สอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'จรรย์', speak: 'จัน', parts: [{ t: 'จ', type: 'c', speak: 'จอ' }, { t: 'รร', type: 'v', speak: 'ร หัน' }] }
        ]
      },
      {
        id: 'h8', word: 'มิตรภาพ', reading: 'มิด-ตระ-พาบ', hint: 'ตร ควบกล้ำเชื่อมเสียง ตระ + พ สะกดแม่กบ — ความเป็นเพื่อนที่ดีต่อกัน',
        syllables: [
          { text: 'มิต', speak: 'มิด', parts: [{ t: 'ม', type: 'c', speak: 'มอ' }, { t: 'ิ', type: 'v', speak: 'อิ' }, { t: 'ต', type: 'f', speak: 'ดอ' }] },
          { text: 'ตระ', speak: 'ตระ', parts: [{ t: 'ตร', type: 'c', speak: 'ตอ-รอ' }, { t: 'ะ', type: 'v', speak: 'อะ' }] },
          { text: 'ภาพ', speak: 'พาบ', parts: [{ t: 'ภ', type: 'c', speak: 'พอ' }, { t: 'า', type: 'v', speak: 'อา' }, { t: 'พ', type: 'f', speak: 'บอ' }] }
        ]
      }
    ]
  }
];
