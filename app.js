(() => {
  'use strict';

  const PORTFOLIO_DATA = {
    profile: {
      num: '01 • HỒ SƠ CẦU THỦ',
      title: 'Thông Tin Cá Nhân',
      fullName: 'Trần Duy Đông',
      university: 'Trường Đại học Ngoại thương',
      program: 'K64 khoa Quản trị Kinh doanh, hệ CLC',
      quote:
        'Kết hợp tư duy quản trị kinh doanh tại Ngoại thương cùng tinh thần kỷ luật, đồng đội và nhiệt huyết từ sân cỏ cũng như các hoạt động tình nguyện xã hội.',
    },
    personal: {
      num: '02 • PHONG CÁCH & CHỈ SỐ',
      title: 'Cá Nhân',
      hobbies: [
        'Chơi các môn thể thao đối kháng: đá bóng, pickleball, boxing,...',
        'Làm Tình nguyện',
        'Ăn uống',
        'Đọc sách',
      ],
      strengths: [
        'Tinh thần trách nhiệm',
        'Sự ham học hỏi',
        'Vui tính, hòa đồng với mọi người',
        'Tinh thần tương thân tương ái, biết quý trọng yêu thương người khác',
        'Có khả năng đưa ra các ý kiến mang tính phản biện',
        'Sức khỏe',
      ],
      improvements: [
        'Đôi khi rụt rè trong việc đưa ra ý kiến',
        'Trầm tính',
        'Thiếu kinh nghiệm',
      ],
    },
    education: {
      num: '03 • HỌC VIỆN & ĐÀO TẠO',
      title: 'Học Vấn & Ngoại Ngữ',
      timeline: [
        {
          kicker: 'Giai đoạn 01 • Phổ thông',
          school: 'TH, THCS & THPT Archimedes Đông Anh',
          desc: 'Môi trường giúp tôi phát triển tư duy học tập, tính chủ động và khám phá những sở thích cá nhân.',
        },
        {
          kicker: 'Giai đoạn 02 • Đại học',
          school: 'Foreign Trade University – FTU',
          desc: 'Môi trường học tập lành mạnh, được thúc đẩy bởi tinh thần ham học hỏi, chủ động, sáng tạo, năng động của các sinh viên và nguồn kiến thức phong phú đa dạng đến từ đội ngũ giảng viên có kinh nghiệm và chuyên môn.',
        },
        {
          kicker: 'Định hướng phát triển',
          school: 'Mục tiêu tích lũy & rèn luyện',
          desc: 'Từng bước tích lũy kiến thức chuyên môn, phát triển kỹ năng làm việc nhóm, giao tiếp và tổ chức thông qua học tập cũng như hoạt động ngoại khóa.',
        },
      ],
      languageNote:
        'Trình độ Ngoại ngữ ở mức ổn có thể giao tiếp căn bản và ứng dụng trong hoạt động học tập.',
      languages: [
        {
          name: 'Tiếng Anh',
          level: 'IELTS 7.0',
          percent: 78,
          note: 'Giao tiếp và ứng dụng tốt trong học tập chuyên ngành hệ CLC.',
        },
        {
          name: 'Tiếng Trung',
          level: 'HSK 3',
          percent: 52,
          note: 'Đang tiếp tục nâng cao trình độ.',
        },
      ],
    },
    experience: {
      num: '04 • SỰ NGHIỆP & CỐNG HIẾN',
      title: 'Kinh Nghiệm & Hoạt Động',
      organizations: [
        {
          slotId: 'org-archimedes-fc',
          tag: 'Tổ chức 01',
          title: 'Chủ tịch CLB bóng đá trường TH, THCS & THPT Archimedes Đông Anh',
          desc: 'Điều hành, kết nối thành viên và tổ chức các hoạt động tập luyện, giao lưu bóng đá học đường.',
        },
        {
          slotId: 'org-ftu-btxh',
          tag: 'Tổ chức 02',
          title: 'Thành viên Ban Tình nguyện - Xã hội của Đoàn TNCS Hồ Chí Minh trường ĐH Ngoại thương',
          desc: 'Tham gia tổ chức và đồng hành cùng các chiến dịch tình nguyện vì cộng đồng của sinh viên FTU.',
        },
      ],
      programs: [
        {
          slotId: 'prog-tet-dong-day-2026',
          tag: 'Tình nguyện mùa đông',
          title: 'Chương trình tình nguyện mùa đông Tết Đong Đầy 2026',
          desc: 'Mang hơi ấm, sự sẻ chia và các phần quà ý nghĩa trong chiến dịch mùa đông 2026.',
        },
        {
          slotId: 'prog-mua-he-xanh-2026',
          tag: 'Chiến dịch hè',
          title: 'Chiến dịch tình nguyện hè Mùa Hè Xanh 2026',
          desc: 'Góp sức trẻ trong các hoạt động cộng đồng và trải nghiệm thực tế mùa hè 2026.',
        },
        {
          slotId: 'prog-thu-cua-nang-2026',
          tag: 'Tân sinh viên',
          title: 'Chương trình tình nguyện dành cho tân sinh viên Thư của Nắng 2026',
          desc: 'Đồng hành, kết nối và truyền cảm hứng cho các bạn tân sinh viên.',
        },
        {
          slotId: 'prog-noi-bo',
          tag: 'Hoạt động nội bộ',
          title: 'Một số các chương trình nội bộ của ban',
          desc: 'Các hoạt động gắn kết thành viên, rèn luyện kỹ năng làm việc nhóm và tổ chức trong Ban Tình nguyện - Xã hội.',
        },
      ],
    },
  };

  const PHOTO_SLOTS = [
    {
      id: 'avatar',
      label: 'Ảnh cá nhân — Trần Duy Đông',
      fallbackFile: 'images/avatar.jpg',
      portrait: true,
    },
    {
      id: 'org-archimedes-fc',
      label: 'CLB Bóng đá Archimedes Đông Anh',
      fallbackFile: 'images/org-archimedes-fc.jpg',
    },
    {
      id: 'org-ftu-btxh',
      label: 'Ban Tình nguyện - Xã hội (Đoàn TN FTU)',
      fallbackFile: 'images/org-ftu-btxh.jpg',
    },
    {
      id: 'prog-tet-dong-day-2026',
      label: 'Tết Đong Đầy 2026',
      fallbackFile: 'images/prog-tet-dong-day-2026.jpg',
    },
    {
      id: 'prog-mua-he-xanh-2026',
      label: 'Mùa Hè Xanh 2026',
      fallbackFile: 'images/prog-mua-he-xanh-2026.jpg',
    },
    {
      id: 'prog-thu-cua-nang-2026',
      label: 'Thư của Nắng 2026',
      fallbackFile: 'images/prog-thu-cua-nang-2026.jpg',
    },
    {
      id: 'prog-noi-bo',
      label: 'Các chương trình nội bộ của ban',
      fallbackFile: 'images/prog-noi-bo.jpg',
    },
  ];

  const state = {
    activeTab: 'all',
    uploadedPhotos: {},
    fallbackAvailable: {},
    extraAlbum: [],
    pendingUploadSlotId: null,
  };

  // IndexedDB Storage
  const DB_NAME = 'TranDuyDongPortfolioDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'media';

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGet(key) {
    try {
      const db = await openDatabase();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return undefined;
    }
  }

  async function dbSet(key, value) {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Ignore
    }
  }

  async function dbDelete(key) {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Ignore
    }
  }

  // DOM Elements
  const avatarSlotMount = document.getElementById('avatar-slot-mount');
  const sectionsStack = document.getElementById('sections-stack');
  const exportPhotosBtn = document.getElementById('export-photos-btn');
  const importPhotosBtn = document.getElementById('import-photos-btn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const singlePhotoInput = document.getElementById('single-photo-input');
  const extraPhotoInput = document.getElementById('extra-photo-input');
  const importJsonInput = document.getElementById('import-json-input');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSlotMeta(slotId) {
    return PHOTO_SLOTS.find((s) => s.id === slotId);
  }

  function getSlotImageSrc(slotId) {
    if (state.uploadedPhotos[slotId]) {
      return state.uploadedPhotos[slotId];
    }
    if (state.fallbackAvailable[slotId]) {
      const meta = getSlotMeta(slotId);
      return meta ? meta.fallbackFile : null;
    }
    return null;
  }

  function probeFallbackImages() {
    PHOTO_SLOTS.forEach((slot) => {
      const img = new Image();
      img.onload = () => {
        state.fallbackAvailable[slot.id] = true;
        renderAll();
      };
      img.onerror = () => {
        state.fallbackAvailable[slot.id] = false;
      };
      img.src = slot.fallbackFile;
    });
  }

  async function loadStoredPhotos() {
    for (const slot of PHOTO_SLOTS) {
      const dataUrl = await dbGet(`slot:${slot.id}`);
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:')) {
        state.uploadedPhotos[slot.id] = dataUrl;
      }
    }
    const extra = await dbGet('extra_album');
    if (Array.isArray(extra)) {
      state.extraAlbum = extra;
    }
  }

  function processImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Vui lòng chọn file hình ảnh hợp lệ.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không thể đọc file ảnh.'));
      reader.onload = () => {
        const rawUrl = reader.result;
        const img = new Image();
        img.onload = () => {
          const MAX_DIM = 1600;
          let { width, height } = img;
          if (width > MAX_DIM || height > MAX_DIM) {
            const ratio = Math.min(MAX_DIM / width, MAX_DIM / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          try {
            resolve(canvas.toDataURL(mime, 0.88));
          } catch {
            resolve(rawUrl);
          }
        };
        img.onerror = () => resolve(rawUrl);
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async function saveSlotPhoto(slotId, file) {
    try {
      const dataUrl = await processImageFile(file);
      state.uploadedPhotos[slotId] = dataUrl;
      await dbSet(`slot:${slotId}`, dataUrl);
      renderAll();
      showToast('Đã lưu ảnh thành công!');
    } catch (err) {
      showToast(err.message || 'Lỗi khi tải ảnh lên.');
    }
  }

  async function removeSlotPhoto(slotId) {
    delete state.uploadedPhotos[slotId];
    await dbDelete(`slot:${slotId}`);
    renderAll();
    showToast('Đã xóa ảnh khỏi khung.');
  }

  async function addExtraAlbumFiles(files) {
    const validFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (!validFiles.length) {
      showToast('Vui lòng chọn ít nhất một file ảnh.');
      return;
    }
    for (const file of validFiles) {
      const dataUrl = await processImageFile(file);
      const cleanName = file.name.replace(/\.[^.]+$/, '');
      state.extraAlbum.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        dataUrl,
        caption: cleanName || 'Khoảnh khắc hoạt động',
      });
    }
    await dbSet('extra_album', state.extraAlbum);
    renderAll();
    showToast(`Đã thêm ${validFiles.length} ảnh vào album hoạt động!`);
  }

  async function removeExtraPhoto(id) {
    state.extraAlbum = state.extraAlbum.filter((item) => item.id !== id);
    await dbSet('extra_album', state.extraAlbum);
    renderAll();
    showToast('Đã xóa ảnh khỏi album.');
  }

  function renderPhotoSlotHTML(slotId, options = {}) {
    const meta = getSlotMeta(slotId);
    const src = getSlotImageSrc(slotId);
    const isPortrait = options.portrait || (meta && meta.portrait);
    const label = options.label || (meta ? meta.label : 'Thêm ảnh');
    const fallbackHint = meta ? meta.fallbackFile : '';

    return `
      <div
        class="photo-slot ${isPortrait ? 'photo-slot--portrait' : ''} ${src ? 'has-image' : ''}"
        data-drop-slot="${escapeHtml(slotId)}"
      >
        ${
          src
            ? `
              <img
                src="${escapeHtml(src)}"
                alt="${escapeHtml(label)}"
                class="photo-preview"
                data-lightbox-src="${escapeHtml(src)}"
                data-lightbox-caption="${escapeHtml(label)}"
              />
              <div class="photo-actions">
                <button type="button" class="btn-photo-overlay" data-upload-slot="${escapeHtml(slotId)}">Đổi ảnh</button>
                ${
                  state.uploadedPhotos[slotId]
                    ? `<button type="button" class="btn-photo-overlay btn-photo-overlay--danger" data-delete-slot="${escapeHtml(slotId)}">Xóa</button>`
                    : ''
                }
              </div>
            `
            : `
              <div class="photo-placeholder">
                <div class="photo-placeholder-icon">📷</div>
                <div class="photo-placeholder-title">${escapeHtml(label)}</div>
                <div class="photo-placeholder-hint">
                  Kéo thả ảnh vào đây hoặc chọn từ máy${fallbackHint ? `<br/>(hoặc đặt file <code>${escapeHtml(fallbackHint)}</code>)` : ''}
                </div>
                <button type="button" class="btn-upload" data-upload-slot="${escapeHtml(slotId)}">
                  + Tải ảnh lên
                </button>
              </div>
            `
        }
      </div>
    `;
  }

  function renderProfileSectionHTML() {
    const p = PORTFOLIO_DATA.profile;
    return `
      <section class="editorial-section ${state.activeTab !== 'all' && state.activeTab !== 'profile' ? 'is-hidden' : ''}" id="section-profile">
        <div class="section-header">
          <div>
            <span class="section-num">${escapeHtml(p.num)}</span>
            <h2 class="section-title">${escapeHtml(p.title)}</h2>
          </div>
        </div>
        <div class="bio-grid">
          <div class="bio-card">
            <div class="bio-label">Họ và tên</div>
            <div class="bio-value">${escapeHtml(p.fullName)}</div>
          </div>
          <div class="bio-card">
            <div class="bio-label">Trường đại học</div>
            <div class="bio-value">${escapeHtml(p.university)}</div>
          </div>
          <div class="bio-card">
            <div class="bio-label">Khóa • Khoa • Hệ</div>
            <div class="bio-value">${escapeHtml(p.program)}</div>
          </div>
        </div>
        <blockquote class="bio-quote">${escapeHtml(p.quote)}</blockquote>
      </section>
    `;
  }

  function renderPersonalSectionHTML() {
    const t = PORTFOLIO_DATA.personal;
    return `
      <section class="editorial-section ${state.activeTab !== 'all' && state.activeTab !== 'personal' ? 'is-hidden' : ''}" id="section-personal">
        <div class="section-header">
          <div>
            <span class="section-num">${escapeHtml(t.num)}</span>
            <h2 class="section-title">${escapeHtml(t.title)}</h2>
          </div>
        </div>
        <div class="traits-grid">
          <div class="trait-card trait-card--hobbies">
            <h3 class="trait-heading">⚽ Sở thích</h3>
            <ul class="trait-list">
              ${t.hobbies
                .map(
                  (item) => `
                  <li class="trait-item">
                    <span class="trait-dot" aria-hidden="true"></span>
                    <span>${escapeHtml(item)}</span>
                  </li>
                `
                )
                .join('')}
            </ul>
          </div>

          <div class="trait-card trait-card--strengths">
            <h3 class="trait-heading">💪 Điểm mạnh</h3>
            <ul class="trait-list">
              ${t.strengths
                .map(
                  (item) => `
                  <li class="trait-item">
                    <span class="trait-dot" aria-hidden="true"></span>
                    <span>${escapeHtml(item)}</span>
                  </li>
                `
                )
                .join('')}
            </ul>
          </div>

          <div class="trait-card trait-card--improve">
            <h3 class="trait-heading">🎯 Điểm cần cải thiện</h3>
            <ul class="trait-list">
              ${t.improvements
                .map(
                  (item) => `
                  <li class="trait-item">
                    <span class="trait-dot" aria-hidden="true"></span>
                    <span>${escapeHtml(item)}</span>
                  </li>
                `
                )
                .join('')}
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function renderEducationSectionHTML() {
    const e = PORTFOLIO_DATA.education;
    return `
      <section class="editorial-section ${state.activeTab !== 'all' && state.activeTab !== 'education' ? 'is-hidden' : ''}" id="section-education">
        <div class="section-header">
          <div>
            <span class="section-num">${escapeHtml(e.num)}</span>
            <h2 class="section-title">${escapeHtml(e.title)}</h2>
          </div>
        </div>
        <div class="edu-grid">
          <div class="timeline-stack">
            ${e.timeline
              .map(
                (item) => `
                <article class="timeline-item">
                  <div class="timeline-kicker">${escapeHtml(item.kicker)}</div>
                  <h3 class="timeline-title">${escapeHtml(item.school)}</h3>
                  <p class="timeline-desc">${escapeHtml(item.desc)}</p>
                </article>
              `
              )
              .join('')}
          </div>

          <aside class="lang-column">
            <div>
              <h3 class="subblock-title" style="margin-bottom:6px;">🌐 Ngoại ngữ</h3>
              <p class="timeline-desc">${escapeHtml(e.languageNote)}</p>
            </div>
            ${e.languages
              .map(
                (lang) => `
                <div class="lang-box">
                  <div class="lang-top">
                    <span class="lang-name">${escapeHtml(lang.name)}</span>
                    <span class="lang-level">${escapeHtml(lang.level)}</span>
                  </div>
                  <div class="lang-meter">
                    <div class="lang-meter-fill" style="width:${lang.percent}%"></div>
                  </div>
                  <div class="lang-sub">${escapeHtml(lang.note)}</div>
                </div>
              `
              )
              .join('')}
          </aside>
        </div>
      </section>
    `;
  }

  function renderExperienceSectionHTML() {
    const ex = PORTFOLIO_DATA.experience;
    return `
      <section class="editorial-section ${state.activeTab !== 'all' && state.activeTab !== 'experience' ? 'is-hidden' : ''}" id="section-experience">
        <div class="section-header">
          <div>
            <span class="section-num">${escapeHtml(ex.num)}</span>
            <h2 class="section-title">${escapeHtml(ex.title)}</h2>
          </div>
        </div>

        <div>
          <h3 class="subblock-title">🏛️ Tổ chức tham gia</h3>
          <div class="media-cards-grid">
            ${ex.organizations
              .map(
                (org) => `
                <article class="entity-card">
                  <span class="entity-tag">${escapeHtml(org.tag)}</span>
                  <h4 class="entity-name">${escapeHtml(org.title)}</h4>
                  <p class="entity-desc">${escapeHtml(org.desc)}</p>
                  ${renderPhotoSlotHTML(org.slotId, { label: org.title })}
                </article>
              `
              )
              .join('')}
          </div>
        </div>

        <div>
          <h3 class="subblock-title">🤝 Các chương trình tham gia</h3>
          <div class="media-cards-grid">
            ${ex.programs
              .map(
                (prog) => `
                <article class="entity-card">
                  <span class="entity-tag">${escapeHtml(prog.tag)}</span>
                  <h4 class="entity-name">${escapeHtml(prog.title)}</h4>
                  <p class="entity-desc">${escapeHtml(prog.desc)}</p>
                  ${renderPhotoSlotHTML(prog.slotId, { label: prog.title })}
                </article>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="album-panel">
          <div class="album-head">
            <div>
              <h3 class="subblock-title" style="margin-bottom:4px;">📸 Khoảnh khắc bổ sung</h3>
              <p class="timeline-desc">Thêm nhiều ảnh kỷ niệm từ các trận bóng đá, chuyến tình nguyện hoặc chương trình nội bộ.</p>
            </div>
            <button type="button" class="btn-upload" id="add-extra-album-btn">
              + Thêm nhiều ảnh
            </button>
          </div>
          ${
            state.extraAlbum.length
              ? `
                <div class="album-grid">
                  ${state.extraAlbum
                    .map(
                      (item) => `
                      <div class="album-item">
                        <img
                          src="${escapeHtml(item.dataUrl)}"
                          alt="${escapeHtml(item.caption)}"
                          data-lightbox-src="${escapeHtml(item.dataUrl)}"
                          data-lightbox-caption="${escapeHtml(item.caption)}"
                        />
                        <button
                          type="button"
                          class="album-remove"
                          title="Xóa ảnh"
                          data-remove-extra="${escapeHtml(item.id)}"
                        >✕</button>
                        <div class="album-caption" title="${escapeHtml(item.caption)}">${escapeHtml(item.caption)}</div>
                      </div>
                    `
                    )
                    .join('')}
                </div>
              `
              : `<p class="timeline-desc">Chưa có ảnh bổ sung nào. Bấm "+ Thêm nhiều ảnh" để tải lên hàng loạt.</p>`
          }
        </div>
      </section>
    `;
  }

  function renderAll() {
    avatarSlotMount.innerHTML = renderPhotoSlotHTML('avatar', {
      portrait: true,
      label: 'Ảnh cá nhân — Trần Duy Đông',
    });

    sectionsStack.innerHTML = [
      renderProfileSectionHTML(),
      renderPersonalSectionHTML(),
      renderEducationSectionHTML(),
      renderExperienceSectionHTML(),
    ].join('');

    bindMediaEvents(document);
  }

  function bindMediaEvents(root) {
    root.querySelectorAll('[data-upload-slot]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.pendingUploadSlotId = btn.getAttribute('data-upload-slot');
        singlePhotoInput.value = '';
        singlePhotoInput.click();
      });
    });

    root.querySelectorAll('[data-delete-slot]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeSlotPhoto(btn.getAttribute('data-delete-slot'));
      });
    });

    root.querySelectorAll('[data-lightbox-src]').forEach((img) => {
      img.addEventListener('click', () => {
        openLightbox(
          img.getAttribute('data-lightbox-src'),
          img.getAttribute('data-lightbox-caption')
        );
      });
    });

    root.querySelectorAll('[data-drop-slot]').forEach((slotEl) => {
      slotEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        slotEl.classList.add('is-dragover');
      });
      slotEl.addEventListener('dragleave', () => {
        slotEl.classList.remove('is-dragover');
      });
      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        slotEl.classList.remove('is-dragover');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        const slotId = slotEl.getAttribute('data-drop-slot');
        if (file && slotId) {
          saveSlotPhoto(slotId, file);
        }
      });
    });

    const addExtraBtn = root.querySelector('#add-extra-album-btn');
    if (addExtraBtn) {
      addExtraBtn.addEventListener('click', () => {
        extraPhotoInput.value = '';
        extraPhotoInput.click();
      });
    }

    root.querySelectorAll('[data-remove-extra]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeExtraPhoto(btn.getAttribute('data-remove-extra'));
      });
    });
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightboxImg.src = '';
  }

  function exportPhotosBackup() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      uploadedPhotos: state.uploadedPhotos,
      extraAlbum: state.extraAlbum,
    };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tran-duy-dong-portfolio-photos.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file sao lưu ảnh!');
  }

  async function importPhotosBackup(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (parsed.uploadedPhotos && typeof parsed.uploadedPhotos === 'object') {
        for (const [slotId, dataUrl] of Object.entries(parsed.uploadedPhotos)) {
          if (typeof dataUrl === 'string' && dataUrl.startsWith('data:')) {
            state.uploadedPhotos[slotId] = dataUrl;
            await dbSet(`slot:${slotId}`, dataUrl);
          }
        }
      }
      if (Array.isArray(parsed.extraAlbum)) {
        state.extraAlbum = parsed.extraAlbum;
        await dbSet('extra_album', state.extraAlbum);
      }
      renderAll();
      showToast('Đã khôi phục dữ liệu ảnh thành công!');
    } catch {
      showToast('File sao lưu không hợp lệ.');
    }
  }

  function setupStaticEvents() {
    document.querySelectorAll('[data-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        state.activeTab = tabBtn.getAttribute('data-tab');
        document.querySelectorAll('[data-tab]').forEach((btn) => {
          btn.classList.toggle('is-active', btn === tabBtn);
        });
        renderAll();
      });
    });

    exportPhotosBtn.addEventListener('click', exportPhotosBackup);
    importPhotosBtn.addEventListener('click', () => {
      importJsonInput.value = '';
      importJsonInput.click();
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });

    singlePhotoInput.addEventListener('change', () => {
      const file = singlePhotoInput.files && singlePhotoInput.files[0];
      if (file && state.pendingUploadSlotId) {
        saveSlotPhoto(state.pendingUploadSlotId, file);
      }
      state.pendingUploadSlotId = null;
    });

    extraPhotoInput.addEventListener('change', () => {
      if (extraPhotoInput.files && extraPhotoInput.files.length) {
        addExtraAlbumFiles(extraPhotoInput.files);
      }
    });

    importJsonInput.addEventListener('change', () => {
      const file = importJsonInput.files && importJsonInput.files[0];
      if (file) {
        importPhotosBackup(file);
      }
    });
  }

  async function init() {
    setupStaticEvents();
    await loadStoredPhotos();
    renderAll();
    probeFallbackImages();
  }

  init();
})();
