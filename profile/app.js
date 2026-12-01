(() => {
  'use strict';

  const USERS_KEY = 'studentPortfolioUsers_v1';
  const SESSION_KEY = 'studentPortfolioSession_v1';
  const LANG_KEY = 'studentPortfolioLanguage_v1';

  const messages = {
    th: {
      auth_title: 'เข้าสู่ระบบ | Student Portfolio', members_title: 'เลือกสมาชิก | Student Portfolio',
      auth_eyebrow: 'PERSONAL PROFILE • 2026', auth_headline: 'พื้นที่แสดงตัวตน<br><span>เริ่มต้นที่นี่</span>',
      auth_intro: 'เข้าสู่ระบบเพื่อเลือกชม Portfolio ของสมาชิกทั้ง 3 คน แต่ละคนมีเรื่องราว ทักษะ และเส้นทางการศึกษาในสไตล์ที่แตกต่างกัน',
      feature_profiles: '3 PERSONAL PORTFOLIOS', feature_themes: '3 UNIQUE THEMES', feature_language: 'THAI / ENGLISH',
      login_tab: 'เข้าสู่ระบบ', register_tab: 'สมัครสมาชิก', welcome_back: 'WELCOME BACK', login_heading: 'เข้าสู่ระบบ',
      username_label: 'Username', password_label: 'Password', username_placeholder: 'กรอก Username', password_placeholder: 'กรอก Password',
      login_button: 'เข้าสู่ระบบ ↗', no_account: 'ยังไม่มีบัญชี?', register_now: 'สมัครสมาชิก', join_us: 'JOIN THE COLLECTION',
      register_heading: 'สร้างบัญชีใหม่', register_username_placeholder: 'อย่างน้อย 3 ตัวอักษร', register_password_placeholder: 'อย่างน้อย 6 ตัวอักษร',
      fullname_label: 'ชื่อ - สกุล', fullname_placeholder: 'กรอกชื่อและนามสกุล', age_label: 'อายุ', age_placeholder: 'อายุ',
      phone_label: 'เบอร์โทร', phone_placeholder: 'เบอร์โทรศัพท์', email_label: 'อีเมล', email_placeholder: 'name@example.com',
      confirm_register: 'ยืนยันการสมัคร ↗', cancel: 'ยกเลิก', storage_note: 'บัญชีตัวอย่างจะถูกเก็บไว้ในเบราว์เซอร์ของเครื่องนี้เท่านั้น',
      login_error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', register_success: 'สมัครสมาชิกสำเร็จ! กำลังเข้าสู่ระบบ...', username_taken: 'Username นี้ถูกใช้งานแล้ว',
      form_error: 'กรุณาตรวจสอบข้อมูลที่กรอกให้ครบถ้วน', password_short: 'Password ต้องมีอย่างน้อย 6 ตัวอักษร', username_invalid: 'Username ต้องมีอย่างน้อย 3 ตัว และใช้ A-Z, 0-9, จุด, ขีดกลาง หรือขีดล่างเท่านั้น',
      age_invalid: 'กรุณากรอกอายุระหว่าง 1–120 ปี', phone_invalid: 'กรุณากรอกเบอร์โทรให้ถูกต้อง', crypto_error: 'ไม่สามารถใช้ระบบเข้ารหัสได้ กรุณาเปิดเว็บไซต์ผ่าน VS Code Live Server หรือ localhost',
      nav_home: 'หน้าแรก', nav_members: 'สมาชิก', logout: 'ออกจากระบบ', nav_all_members: '← สมาชิกทั้งหมด', nav_about: 'เกี่ยวกับฉัน', nav_skills: 'ทักษะ', nav_education: 'การศึกษา',
      home_eyebrow: 'PERSONAL PROFILE • 2026', home_title: 'สามคน<br><span>หม่ำเท่งโหน่ง</span>',
      home_intro: 'เลือกชื่อสมาชิกเพื่อเข้าสู่หน้า Portfolio ของแต่ละคน แต่ละหน้ามีธีมเฉพาะตัว พร้อมส่วนเกี่ยวกับฉัน ทักษะ และประวัติการศึกษา',
      choose_below: 'เลือกโปรไฟล์ด้านล่าง', meet_members: 'MEET THE MEMBERS', choose_portfolio: 'เลือก Portfolio', click_to_view: 'คลิกเพื่อดู',
      space_desc: 'คลิกเพื่อดู Portfolio · SPACE THEME', hell_desc: 'คลิกเพื่อดู Portfolio · INFERNO THEME', sweet_desc: 'คลิกเพื่อดู Portfolio · SOFT PASTEL',
      student_no: 'เลขที่', student_id: 'รหัส', footer_collection: 'STUDENT PORTFOLIO COLLECTION',
      hero_description: '', about_title: 'เกี่ยวกับฉัน', skills_title: 'ทักษะ', education_title: 'ประวัติการศึกษา',
      education_note: 'แสดงภาพสถานศึกษา 3 ช่วงเวลา สามารถเปลี่ยนรูป ชื่อสถานศึกษา และปีที่ศึกษาในโค้ดได้',
      middle_school: 'มัธยมต้น', high_school: 'มัธยมปลาย', current_school: 'ปัจจุบัน', view_education: 'ดูประวัติการศึกษา', back_members: '← กลับไปเลือกสมาชิก',
      kananek_hero: 'ยินดีต้อนรับสู่พื้นที่ของผม — พื้นที่สำหรับแนะนำตัว แบ่งปันทักษะ และบันทึกเส้นทางการศึกษาในแบบของตัวเอง',
      thitipol_hero: 'ยินดีต้อนรับสู่พื้นที่แนะนำตัว ทักษะ และเส้นทางการศึกษาของผมในธีมที่เต็มไปด้วยพลังและความมุ่งมั่น',
      punnasa_hero: 'มุมเล็ก ๆ ที่เต็มไปด้วยความอบอุ่น ใช้แนะนำตัว ทักษะ และเส้นทางการศึกษาของฉัน',
      kananek_about: '[ในวันเจิดจ้า ในคืนมืดมิด ไม่มีความชั่วใดพ้นสายตาข้า ผู้ใดเทิดทูนพลังแห่งความชั่ว จงระวังพลังข้า แสงแห่งกรีนแลนเทิร์น]',
      kananek_skill_1: '[เบียวเข้าเส้น]', kananek_skill_2: '[ดูซีรีส์/อนิเมะจนจบในวันเดียวไม่ว่าจะตอนเยอะแค่ไหน]', kananek_skill_3: '[Modify โค้ดต่างๆหรือเกม]', kananek_skill_4: '[เคยทำYoutubeแล้วช่องบิน]',
      thitipol_about: '[ชอบทารุณกระสอบทราย วิ่งเล่นยามเย็น ปล่อยแมวกัดมือ และ เป็นอดีตเบต้า เทสเตอร์]',
      thitipol_skill_1: '[นอนตรงเวลา]', thitipol_skill_2: '[คิกบอกซิง]', thitipol_skill_3: '[ทารุณกระสอบทราย]',
      punnasa_about: '[ความสนใจ ไม่มี งานอดิเรก ไม่มี]', punnasa_skill_1: '[วาดรูป]', punnasa_skill_2: '[กราฟฟิกดีไซน์]', punnasa_skill_3: '[อ้วน]', punnasa_skill_4: '[นอน]'
    },
    en: {
      auth_title: 'Login | Student Portfolio', members_title: 'Choose a Member | Student Portfolio',
      auth_eyebrow: 'PERSONAL PROFILE • 2026', auth_headline: 'A place to express<br><span>your story starts here</span>',
      auth_intro: 'Log in to explore the portfolios of all three members. Each profile has its own story, skills, and educational journey.',
      feature_profiles: '3 PERSONAL PORTFOLIOS', feature_themes: '3 UNIQUE THEMES', feature_language: 'THAI / ENGLISH',
      login_tab: 'Login', register_tab: 'Register', welcome_back: 'WELCOME BACK', login_heading: 'Sign in to your account',
      username_label: 'Username', password_label: 'Password', username_placeholder: 'Enter your username', password_placeholder: 'Enter your password',
      login_button: 'Login ↗', no_account: 'Don’t have an account?', register_now: 'Register now', join_us: 'JOIN THE COLLECTION',
      register_heading: 'Create a new account', register_username_placeholder: 'At least 3 characters', register_password_placeholder: 'At least 6 characters',
      fullname_label: 'Full name', fullname_placeholder: 'Enter your first and last name', age_label: 'Age', age_placeholder: 'Age',
      phone_label: 'Phone number', phone_placeholder: 'Phone number', email_label: 'Email', email_placeholder: 'name@example.com',
      confirm_register: 'Create account ↗', cancel: 'Cancel', storage_note: 'Demo accounts are stored only in this browser on this device.',
      login_error: 'Incorrect username or password', register_success: 'Registration successful! Signing you in...', username_taken: 'This username is already taken',
      form_error: 'Please check that all fields are completed correctly', password_short: 'Password must contain at least 6 characters', username_invalid: 'Username must be at least 3 characters and use only A-Z, 0-9, dot, hyphen, or underscore',
      age_invalid: 'Please enter an age between 1 and 120', phone_invalid: 'Please enter a valid phone number', crypto_error: 'Secure password processing is unavailable. Please open this site using VS Code Live Server or localhost.',
      nav_home: 'Home', nav_members: 'Members', logout: 'Log out', nav_all_members: '← All members', nav_about: 'About me', nav_skills: 'Skills', nav_education: 'Education',
      home_eyebrow: 'PERSONAL PROFILE • 2026', home_title: 'THREE<br><span>UNIQUE STORIES</span>',
      home_intro: 'Choose a member to explore their portfolio. Each profile has a unique theme, an about section, skills, and an education journey.',
      choose_below: 'Choose a profile below', meet_members: 'MEET THE MEMBERS', choose_portfolio: 'Choose a Portfolio', click_to_view: 'CLICK TO VIEW',
      space_desc: 'View portfolio · SPACE THEME', hell_desc: 'View portfolio · INFERNO THEME', sweet_desc: 'View portfolio · SOFT PASTEL',
      student_no: 'No.', student_id: 'ID', footer_collection: 'STUDENT PORTFOLIO COLLECTION',
      hero_description: '', about_title: 'About me', skills_title: 'Skills', education_title: 'Education',
      education_note: 'Three stages of education. You can change each photo, school name, and year in the HTML.',
      middle_school: 'Middle school', high_school: 'High school', current_school: 'Current', view_education: 'View education', back_members: '← Back to members',
      kananek_hero: 'Welcome to my space — a place to introduce myself, share my skills, and document my educational journey in my own way.',
      thitipol_hero: 'Welcome to my space for an introduction, skills, and education journey, set in a theme full of energy and determination.',
      punnasa_hero: 'A little cozy corner to introduce myself, share my skills, and tell my educational story.',
      kananek_about: '[In brightest day, in darkest night, no evil shall escape my sight. Let those who worship evil beware my power — Green Lantern’s light.]',
      kananek_skill_1: '[Full-on anime-style imagination]', kananek_skill_2: '[Can finish a whole series or anime in one day, no matter how many episodes]', kananek_skill_3: '[Modify code or games]', kananek_skill_4: '[Previously ran a YouTube channel]',
      thitipol_about: '[I enjoy training with a punching bag, going for evening runs, letting cats nibble my hand, and I am a former beta tester.]',
      thitipol_skill_1: '[Keeping a regular sleep schedule]', thitipol_skill_2: '[Kickboxing]', thitipol_skill_3: '[Punching-bag training]',
      punnasa_about: '[No specific interests or hobbies listed yet.]', punnasa_skill_1: '[Drawing]', punnasa_skill_2: '[Graphic design]', punnasa_skill_3: '[Being cuddly]', punnasa_skill_4: '[Sleeping]'
    }
  };

  const lang = () => localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'th';
  const t = (key) => (messages[lang()] && messages[lang()][key]) || key;

  function applyLanguage() {
    const current = lang();
    document.documentElement.lang = current;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (messages[current][key] !== undefined) el.textContent = messages[current][key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (messages[current][key] !== undefined) el.innerHTML = messages[current][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (messages[current][key] !== undefined) el.placeholder = messages[current][key];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      if (messages[current][key] !== undefined) el.alt = messages[current][key];
    });
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.setLang === current);
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === current));
    });
    const titleKey = document.body.dataset.titleKey;
    if (titleKey && messages[current][titleKey]) document.title = messages[current][titleKey];
    updateNavUser();
  }

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
    catch { return []; }
  }
  function setUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
  function hex(bytes) { return Array.from(new Uint8Array(bytes)).map(b => b.toString(16).padStart(2, '0')).join(''); }
  function fromHex(value) { return new Uint8Array((value.match(/.{1,2}/g) || []).map(x => parseInt(x, 16))); }
  function randomSalt() {
    if (!window.crypto || !crypto.getRandomValues) throw new Error('crypto');
    const value = new Uint8Array(16); crypto.getRandomValues(value); return hex(value);
  }
  async function hashPassword(password, saltHex) {
    if (!window.crypto || !crypto.subtle) throw new Error('crypto');
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt:fromHex(saltHex), iterations:120000, hash:'SHA-256'}, key, 256);
    return hex(bits);
  }
  function setSession(user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({username:user.username, fullName:user.fullName, signedInAt:Date.now()}));
  }
  function getSession() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); }
    catch { return null; }
  }
  function updateNavUser() {
    const el = document.getElementById('navUser');
    const session = getSession();
    if (el && session) el.textContent = `${lang() === 'th' ? 'ผู้ใช้' : 'Signed in'}: ${session.fullName || session.username}`;
  }
  function showMessage(key, type='error') {
    const box = document.getElementById('authMessage');
    if (!box) return;
    box.hidden = false; box.className = `auth-message ${type}`; box.textContent = t(key);
  }
  function clearMessage() {
    const box = document.getElementById('authMessage');
    if (box) { box.hidden = true; box.textContent = ''; box.className = 'auth-message'; }
  }
  function showPanel(which) {
    const login = document.getElementById('loginPanel');
    const register = document.getElementById('registerPanel');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    if (!login || !register) return;
    const isLogin = which === 'login';
    login.hidden = !isLogin; register.hidden = isLogin;
    loginTab.classList.toggle('active', isLogin); registerTab.classList.toggle('active', !isLogin);
    loginTab.setAttribute('aria-selected', String(isLogin)); registerTab.setAttribute('aria-selected', String(!isLogin));
    clearMessage();
  }

  document.querySelectorAll('[data-set-lang]').forEach(btn => btn.addEventListener('click', () => {
    localStorage.setItem(LANG_KEY, btn.dataset.setLang); applyLanguage();
  }));
  document.querySelectorAll('[data-logout]').forEach(link => link.addEventListener('click', () => sessionStorage.removeItem(SESSION_KEY)));

  const page = document.body.dataset.page;
  const session = getSession();
  if (document.body.dataset.protected === 'true' && !session) {
    window.location.replace('index.html');
    return;
  }
  if (page === 'auth' && session) {
    window.location.replace('members.html');
    return;
  }
  applyLanguage();

  if (page === 'auth') {
    document.getElementById('loginTab').addEventListener('click', () => showPanel('login'));
    document.getElementById('registerTab').addEventListener('click', () => showPanel('register'));
    document.querySelector('[data-open-register]').addEventListener('click', () => showPanel('register'));
    document.getElementById('cancelRegister').addEventListener('click', () => {
      document.getElementById('registerPanel').reset(); showPanel('login');
    });

    document.getElementById('registerPanel').addEventListener('submit', async (event) => {
      event.preventDefault(); clearMessage();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const field = (name) => form.elements.namedItem(name).value;
      const username = field('username').trim();
      const normalized = username.toLowerCase();
      const password = field('password');
      const fullName = field('fullName').trim();
      const age = Number(field('age'));
      const phone = field('phone').trim();
      const email = field('email').trim();
      if (!/^[A-Za-z0-9._-]{3,30}$/.test(username)) return showMessage('username_invalid');
      if (password.length < 6) return showMessage('password_short');
      if (!Number.isInteger(age) || age < 1 || age > 120) return showMessage('age_invalid');
      if (!/^[0-9+() -]{9,15}$/.test(phone)) return showMessage('phone_invalid');
      if (getUsers().some(user => user.username.toLowerCase() === normalized)) return showMessage('username_taken');
      try {
        const salt = randomSalt();
        const passwordHash = await hashPassword(password, salt);
        const user = {username, fullName, age, phone, email, salt, passwordHash, createdAt:new Date().toISOString()};
        const users = getUsers(); users.push(user); setUsers(users); setSession(user);
        showMessage('register_success', 'success');
        setTimeout(() => window.location.assign('members.html'), 650);
      } catch {
        showMessage('crypto_error');
      }
    });

    document.getElementById('loginPanel').addEventListener('submit', async (event) => {
      event.preventDefault(); clearMessage();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const username = form.elements.namedItem('username').value.trim();
      const password = form.elements.namedItem('password').value;
      const user = getUsers().find(item => item.username.toLowerCase() === username.toLowerCase());
      if (!user) return showMessage('login_error');
      try {
        const candidate = await hashPassword(password, user.salt);
        if (candidate !== user.passwordHash) return showMessage('login_error');
        setSession(user); window.location.assign('members.html');
      } catch {
        showMessage('crypto_error');
      }
    });
  }
})();
