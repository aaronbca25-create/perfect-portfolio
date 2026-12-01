/* =========================================================
   TALENT UTILIZER (TU) — INTERACTIVE ENGINE
   ========================================================= */

(() => {
  const STORAGE_KEY = 'tu_portal_state_v1';

  const FIGURATIVE_DEVICES = {
    metaphor: {
      label: 'Metaphor • Direct Comparison',
      quote: '"Consistency is the quiet architect of every towering dream."',
      note: 'Blends two distinct ideas directly without "like" or "as" to forge immediate emotional resonance.'
    },
    simile: {
      label: 'Simile • Vivid Bridge',
      quote: '"Success is like a seed — hidden in soil long before it greets the sun."',
      note: 'Uses "like" or "as" to illuminate unfamiliar emotions with crystal-clear imagery.'
    },
    imagery: {
      label: 'Imagery • Sensory Painting',
      quote: '"Lanterns trembled in the amber dusk as ink met crisp parchment."',
      note: 'Appeals to sight, sound, touch, taste, and scent so the reader steps inside the scene.'
    },
    personification: {
      label: 'Personification • Living World',
      quote: '"Doubt knocked softly at the door, yet persistence refused to turn the latch."',
      note: 'Grants human intention and breath to abstract feelings, objects, or forces of nature.'
    },
    alliteration: {
      label: 'Alliteration • Musical Rhythm',
      quote: '"Bold believers build bridges beyond barren boundaries."',
      note: 'Repeats crisp initial consonant sounds to give prose and poetry unforgettable cadence.'
    }
  };

  const WRITING_SPARKS = [
    'Write a 60-word scene where silence speaks louder than applause — include 1 metaphor.',
    'Describe an ordinary walk to a library as if it were an expedition across uncharted peaks.',
    'Capture the moment someone removes their "mask" and chooses authenticity over fear.',
    'Use 3 sensory details (sound, light, texture) to depict a seed breaking through dark soil.',
    'Craft a 4-line poem comparing persistence to an ocean tide that never forgets the shore.'
  ];

  const DEFAULT_STORIES = [
    {
      id: 'story-ethan',
      title: 'The Boy Who Never Quit',
      author: 'TU Featured Classic',
      genre: 'Motivational',
      rank: '#1 Top Pick',
      readTime: '3 min read',
      likes: 42,
      externalUrl: 'Motivational story.html',
      excerpt: 'In a small village lived Ethan, who walked kilometers to a library every day despite laughter and scarcity—proving persistence outlasts every obstacle.',
      paragraphs: [
        'In a small village lived a boy named Ethan. He dreamed of becoming an engineer and building machines that could help people. However, Ethan came from a poor family and had very few resources.',
        'Every day after school, he would walk several kilometers to a local library. He spent hours reading books about science, technology, and innovation. Many people laughed at him and said his dreams were too big for someone from a small village.',
        'Despite the criticism, Ethan continued learning. Whenever he failed a test, he studied harder. Whenever he made a mistake, he treated it as a lesson instead of a defeat.',
        'Years later, Ethan earned a scholarship to a prestigious university. After graduation, he created innovative machines that helped farmers increase their productivity and improve their livelihoods.',
        'When asked about the secret of his success, Ethan smiled and said, "I was not the smartest person in the room. I simply refused to quit."'
      ],
      moral: '"Success is not achieved by never failing. It is achieved by never giving up." — Your circumstances do not define your future.'
    },
    {
      id: 'story-maya',
      title: 'The Seed of Greatness',
      author: 'TU Featured Classic',
      genre: 'Motivational',
      rank: '#2 Top Pick',
      readTime: '3 min read',
      likes: 37,
      externalUrl: 'Motivational Story2.html',
      excerpt: 'Discouraged by critics who told her art was impractical, young Maya planted a single seed—and learned that real growth happens long before it becomes visible.',
      paragraphs: [
        'Long ago, a young girl named Maya lived in a town surrounded by mountains. She dreamed of becoming a famous artist, but everyone around her believed art could never become a real career.',
        'One day, an old gardener noticed her sitting beneath a tree, discouraged after receiving criticism. He handed her a tiny seed and said, "Plant this."',
        'Maya planted the seed and watered it every day. Weeks passed, and nothing appeared. Yet she continued caring for it. Months later, a small sprout emerged and grew into a strong tree.',
        'Inspired, she treated her artistic dream the same way she treated the seed. Years later, Maya’s artwork was displayed in galleries across the country—proof of unseen daily effort.'
      ],
      moral: '"Growth happens long before it becomes visible." — Never underestimate small beginnings.'
    },
    {
      id: 'story-mask',
      title: 'For a Moment (Remove Your Mask)',
      author: 'Aaron Amini',
      genre: 'Poetry',
      rank: '#3 Original',
      readTime: '2 min read',
      likes: 51,
      externalUrl: '',
      excerpt: 'An evocative spoken-word verse by Aaron Amini on shedding fear, enduring sacrifice, and surfacing toward light with one unwavering goal: to be yourself.',
      paragraphs: [
        'Close your eyes — my heart is heavy with the weight of the world’s cruelty. Where your mind stops, your heart still knows where to go.',
        'It is a matter of time. Remove your mask, and let it be. It may feel like a brutal sacrifice, yet it is worth every breath — for the mask will suffocate you.',
        'Even the whales and dolphins rise from the deep to meet the light. Open your eyes with one goal: to be yourself.'
      ],
      moral: '"Even the whales and dolphins come to light. Open your eyes with one goal: to be yourself."'
    },
    {
      id: 'story-downfall',
      title: 'The Down Fall (1st Book Preview)',
      author: 'Aaron Amini',
      genre: 'Fiction',
      rank: 'Book Preview',
      readTime: '2 min read',
      likes: 29,
      externalUrl: '',
      excerpt: 'First-chapter preview of Aaron Amini’s debut literary release — exploring the fragile precipice between ambition, pride, and renewal.',
      paragraphs: [
        'Every ascent carries the shadow of its own testing ground. "The Down Fall" traces a protagonist standing at the edge of everything he built, forced to ask what remains when applause fades.',
        'In the quiet after the storm, true character is forged—not in how loudly we rise, but in how honestly we rebuild from the ashes.'
      ],
      moral: 'Debut Release by Aaron Amini • Part of the Talent Utilizer Top 3 Literary Archive.'
    }
  ];

  const DEFAULT_GUILDS = [
    { id: 'guild-poets', name: 'Poets & Lyricists', icon: 'fa-feather', members: 46, focus: 'Metaphor, rhythm, spoken word & imagery' },
    { id: 'guild-story', name: 'Storytellers & Fiction', icon: 'fa-book-journal-whills', members: 58, focus: 'Short stories, character arcs & moral tales' },
    { id: 'guild-essays', name: 'Tech & Essay Writers', icon: 'fa-laptop-code', members: 27, focus: 'Clear technical prose, blogs & persuasion' },
    { id: 'guild-orators', name: 'Orators & Debaters', icon: 'fa-microphone-lines', members: 19, focus: 'Speechcraft, rhetoric & public speaking' }
  ];

  const DEFAULT_CHALLENGES = [
    {
      id: 'chal-metaphor',
      title: 'The 100-Word Metaphor Sprint',
      badge: 'Weekly Sprint • +75 XP',
      deadline: '4 days remaining',
      prompt: 'Write a short piece (at least 30 words) using two distinct metaphors to describe perseverance.'
    },
    {
      id: 'chal-sensory',
      title: 'Five-Senses Scene Builder',
      badge: 'Craft Mastery • +75 XP',
      deadline: '6 days remaining',
      prompt: 'Paint a setting—a library, park, or rainy street—engaging sight, sound, and touch without saying "I saw".'
    },
    {
      id: 'chal-synonym',
      title: 'Zero-Cliché Rewriter',
      badge: 'Diction Challenge • +75 XP',
      deadline: '9 days remaining',
      prompt: 'Write an inspiring paragraph without using the words "good", "bad", "very", or "nice".'
    }
  ];

  const DEFAULT_THREADS = [
    {
      id: 'th-1',
      author: 'Aaron Amini',
      tag: 'Craft & Metaphors',
      title: 'How do you make a metaphor feel fresh instead of cliché?',
      body: 'I always ask: what everyday object in my own life carries the same emotional weight? What techniques do you use?',
      upvotes: 14,
      replies: ['Maya R.: Ground abstract feelings in physical textures—rust, lanterns, soil, or tide!']
    },
    {
      id: 'th-2',
      author: 'Ethan K.',
      tag: 'Inspiration',
      title: 'Sharing my 15-minute daily reading & sketching habit',
      body: 'Reading one short piece on Talent Utilizer before coding or studying completely sharpens my vocabulary.',
      upvotes: 9,
      replies: []
    }
  ];

  const BASE_LEGENDS = [
    { name: 'Aaron Amini', role: 'Founder & Head Author', works: 6, xp: 640 },
    { name: 'Maya Lin', role: 'Poets & Lyricists', works: 4, xp: 410 },
    { name: 'Ethan Vance', role: 'Storytellers & Fiction', works: 3, xp: 335 },
    { name: 'Zara Khan', role: 'Orators & Debaters', works: 2, xp: 240 }
  ];

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}
    return {
      theme: 'dark',
      xp: 120,
      userName: 'You (Visiting Writer)',
      userWorks: 0,
      likedIds: [],
      bookmarkedIds: [],
      joinedGuilds: [],
      completedChallenges: [],
      readStories: [],
      customStories: [],
      threads: DEFAULT_THREADS
    };
  }

  let state = loadState();
  let activeFilter = 'all';
  let readerFontSize = 1.08;
  let activeModalStoryId = null;
  let activeChallengeId = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    const el = document.getElementById('toast-banner');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function getRankName(xp) {
    if (xp >= 500) return 'TU Legend';
    if (xp >= 300) return 'Master Crafter';
    if (xp >= 180) return 'Wordsmith';
    return 'Rising Pen';
  }

  function addXP(amount, reason) {
    state.xp += amount;
    saveState();
    updateXPHeader();
    renderLegends();
    if (reason) showToast(`+${amount} XP • ${reason}`);
  }

  function updateXPHeader() {
    document.getElementById('user-xp-display').textContent = `${state.xp} XP`;
    document.getElementById('user-rank-display').textContent = `• ${getRankName(state.xp)}`;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.querySelector('#theme-toggle-btn i');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  // =========================================================
  // HERO FIGURATIVE CRAFT EXPLORER
  // =========================================================
  function initDeviceExplorer() {
    const pills = document.querySelectorAll('.device-pill');
    const preview = document.getElementById('device-preview');
    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const info = FIGURATIVE_DEVICES[btn.dataset.device];
        preview.innerHTML = `
          <div class="device-preview-label">${info.label}</div>
          <div class="device-preview-quote">${info.quote}</div>
          <div class="device-preview-note">${info.note}</div>
        `;
      });
    });
  }

  // =========================================================
  // STORIES & TOP COLLECTION
  // =========================================================
  function allStories() {
    return [...state.customStories, ...DEFAULT_STORIES];
  }

  function renderStories() {
    const grid = document.getElementById('stories-grid');
    const stories = allStories().filter(s => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'bookmarked') return state.bookmarkedIds.includes(s.id);
      return s.genre === activeFilter;
    });

    document.getElementById('stat-stories-count').textContent = allStories().length;

    if (!stories.length) {
      grid.innerHTML = `<div class="story-card" style="grid-column: 1 / -1; text-align: center;">
        <p style="color: var(--text-muted);">No stories match this filter yet. Bookmark a story or publish your own in the Writer's Studio!</p>
      </div>`;
      return;
    }

    grid.innerHTML = stories.map(story => {
      const isLiked = state.likedIds.includes(story.id);
      const isBookmarked = state.bookmarkedIds.includes(story.id);
      const likeCount = story.likes + (isLiked ? 1 : 0);
      return `
        <article class="story-card">
          <div class="story-card-top">
            <span class="story-genre">${story.genre}</span>
            <span class="story-rank-badge">${story.rank}</span>
          </div>
          <h3 class="story-title">${escapeHtml(story.title)}</h3>
          <p class="story-excerpt">${escapeHtml(story.excerpt)}</p>
          <div class="story-meta">
            <span><i class="fa-solid fa-pen-nib"></i> ${escapeHtml(story.author)}</span>
            <span><i class="fa-regular fa-clock"></i> ${story.readTime}</span>
          </div>
          <div class="story-actions">
            <button class="btn-read" onclick="window.__tuOpenStory('${story.id}')">
              <i class="fa-solid fa-book-open"></i> Read Story
            </button>
            <button class="action-icon-btn ${isLiked ? 'liked' : ''}" onclick="window.__tuToggleLike('${story.id}')" title="Like story">
              <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i> ${likeCount}
            </button>
            <button class="action-icon-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="window.__tuToggleBookmark('${story.id}')" title="Bookmark story">
              <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  window.__tuOpenStory = (id) => {
    const story = allStories().find(s => s.id === id);
    if (!story) return;
    activeModalStoryId = id;
    document.getElementById('modal-story-badge').textContent = `${story.genre} • ${story.rank}`;
    document.getElementById('modal-story-title').textContent = story.title;
    document.getElementById('modal-story-meta').textContent = `By ${story.author} • ${story.readTime}`;
    const bodyEl = document.getElementById('modal-story-body');
    bodyEl.style.fontSize = `${readerFontSize}rem`;
    bodyEl.innerHTML = story.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
    document.getElementById('modal-story-moral').textContent = story.moral;

    const extLink = document.getElementById('modal-external-link');
    if (story.externalUrl) {
      extLink.href = story.externalUrl;
      extLink.style.display = 'inline-flex';
    } else {
      extLink.style.display = 'none';
    }

    document.getElementById('reader-modal').classList.add('open');
  };

  window.__tuToggleLike = (id) => {
    if (state.likedIds.includes(id)) {
      state.likedIds = state.likedIds.filter(x => x !== id);
    } else {
      state.likedIds.push(id);
      addXP(5, 'Appreciated a literary work');
    }
    saveState();
    renderStories();
  };

  window.__tuToggleBookmark = (id) => {
    if (state.bookmarkedIds.includes(id)) {
      state.bookmarkedIds = state.bookmarkedIds.filter(x => x !== id);
      showToast('Removed from bookmarks');
    } else {
      state.bookmarkedIds.push(id);
      showToast('Saved to your Bookmarked collection');
    }
    saveState();
    renderStories();
  };

  // =========================================================
  // WRITER'S STUDIO & APTITUDE ANALYZER
  // =========================================================
  function analyzeDraft(text) {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;

    // Detect craft signals: similes (like/as), sensory & figurative vocabulary
    const craftRegex = /\b(like|as\s+a|as\s+an|metaphor|whisper|shadow|lantern|seed|light|horizon|golden|radiant|resplendent|unyielding|fleeting|echo|storm|dawn|heart|dream|wings)\b/gi;
    const matches = trimmed.match(craftRegex) || [];
    const craftSignals = matches.length;

    const score = Math.min(100, Math.round((words * 0.7) + (craftSignals * 12)));
    document.getElementById('metric-words').textContent = words;
    document.getElementById('metric-sentences').textContent = sentences;
    document.getElementById('metric-devices').textContent = craftSignals;
    document.getElementById('richness-fill').style.width = `${Math.max(8, score)}%`;

    let label = 'Ready to Craft';
    if (score >= 75) label = 'Vivid & Resplendent';
    else if (score >= 45) label = 'Expressive Voice';
    else if (words > 0) label = 'Warming Up';
    document.getElementById('richness-label').textContent = label;
  }

  function initStudio() {
    const draftBody = document.getElementById('draft-body');
    const promptText = document.getElementById('studio-prompt-text');

    draftBody.addEventListener('input', () => analyzeDraft(draftBody.value));

    document.getElementById('generate-spark-btn').addEventListener('click', () => {
      const pick = WRITING_SPARKS[Math.floor(Math.random() * WRITING_SPARKS.length)];
      promptText.textContent = pick;
      showToast('New writing spark generated!');
    });

    document.getElementById('load-sample-btn').addEventListener('click', () => {
      document.getElementById('draft-title').value = 'Lanterns Before Dawn';
      draftBody.value = 'Doubt knocked like winter wind against the window, yet hope burned as a golden lantern in the dark. Every quiet step forward became an unyielding bridge toward tomorrow.';
      analyzeDraft(draftBody.value);
    });

    document.getElementById('clear-draft-btn').addEventListener('click', () => {
      document.getElementById('draft-title').value = '';
      draftBody.value = '';
      analyzeDraft('');
    });

    document.querySelectorAll('.syn-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const word = btn.dataset.word;
        const pos = draftBody.selectionStart ?? draftBody.value.length;
        const val = draftBody.value;
        const spacer = pos > 0 && val[pos - 1] !== ' ' && val[pos - 1] !== '\n' ? ' ' : '';
        draftBody.value = val.slice(0, pos) + spacer + word + ' ' + val.slice(pos);
        draftBody.focus();
        analyzeDraft(draftBody.value);
      });
    });

    document.getElementById('publish-draft-btn').addEventListener('click', () => {
      const title = document.getElementById('draft-title').value.trim();
      const author = document.getElementById('draft-author').value.trim() || state.userName;
      const genre = document.getElementById('draft-genre').value;
      const body = draftBody.value.trim();

      if (!title || body.split(/\s+/).length < 8) {
        showToast('Please enter a title and at least 8 words before publishing.');
        return;
      }

      const paragraphs = body.split(/\n+/).map(p => p.trim()).filter(Boolean);
      const newStory = {
        id: `custom-${Date.now()}`,
        title,
        author,
        genre,
        rank: 'Community Pick',
        readTime: `${Math.max(1, Math.ceil(body.split(/\s+/).length / 150))} min read`,
        likes: 1,
        externalUrl: '',
        excerpt: paragraphs[0].slice(0, 150) + (paragraphs[0].length > 150 ? '…' : ''),
        paragraphs,
        moral: `Published live in Talent Utilizer by ${author}.`
      };

      state.customStories.unshift(newStory);
      state.userWorks += 1;
      state.userName = author;
      saveState();

      document.getElementById('draft-title').value = '';
      draftBody.value = '';
      analyzeDraft('');
      renderStories();
      addXP(50, 'Published your original piece to TU!');
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // =========================================================
  // ACTIVE COMMUNITY: GUILDS, CHALLENGES, FORUM, LEGENDS
  // =========================================================
  function renderGuilds() {
    const grid = document.getElementById('guilds-grid');
    grid.innerHTML = DEFAULT_GUILDS.map(g => {
      const joined = state.joinedGuilds.includes(g.id);
      const count = g.members + (joined ? 1 : 0);
      return `
        <article class="guild-card">
          <div class="guild-header">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div class="guild-icon"><i class="fa-solid ${g.icon}"></i></div>
              <div>
                <h3 style="font-size: 1.05rem; color: var(--text-heading);">${g.name}</h3>
                <span style="font-size: 0.78rem; color: var(--text-muted);">${count} active members</span>
              </div>
            </div>
            <span class="badge-soft">${joined ? 'Joined ✓' : 'Open'}</span>
          </div>
          <p style="font-size: 0.88rem; color: var(--text-body);">${g.focus}</p>
          <button class="btn-join ${joined ? 'joined' : ''}" onclick="window.__tuToggleGuild('${g.id}')">
            ${joined ? 'Member ✓ (Click to Leave)' : 'Join Guild (+20 XP)'}
          </button>
        </article>
      `;
    }).join('');
  }

  window.__tuToggleGuild = (id) => {
    if (state.joinedGuilds.includes(id)) {
      state.joinedGuilds = state.joinedGuilds.filter(g => g !== id);
      showToast('Left guild');
    } else {
      state.joinedGuilds.push(id);
      addXP(20, 'Joined a TU literary guild');
    }
    saveState();
    renderGuilds();
  };

  function renderChallenges() {
    const grid = document.getElementById('challenges-grid');
    grid.innerHTML = DEFAULT_CHALLENGES.map(c => {
      const done = state.completedChallenges.includes(c.id);
      return `
        <article class="challenge-card">
          <div class="guild-header">
            <span class="story-rank-badge">${c.badge}</span>
            <span style="font-size: 0.78rem; color: var(--text-muted);"><i class="fa-regular fa-hourglass-half"></i> ${c.deadline}</span>
          </div>
          <h3 style="font-size: 1.1rem; color: var(--text-heading);">${c.title}</h3>
          <p style="font-size: 0.88rem; color: var(--text-body); flex: 1;">${c.prompt}</p>
          <button class="btn-join ${done ? 'joined' : ''}" onclick="window.__tuOpenChallenge('${c.id}')">
            ${done ? 'Completed ✓ (Submit Another)' : 'Accept & Submit Entry'}
          </button>
        </article>
      `;
    }).join('');
  }

  window.__tuOpenChallenge = (id) => {
    const chal = DEFAULT_CHALLENGES.find(c => c.id === id);
    if (!chal) return;
    activeChallengeId = id;
    document.getElementById('challenge-modal-title').textContent = chal.title;
    document.getElementById('challenge-modal-desc').textContent = chal.prompt;
    document.getElementById('challenge-author').value = state.userName === 'You (Visiting Writer)' ? '' : state.userName;
    document.getElementById('challenge-entry-text').value = '';
    document.getElementById('challenge-modal').classList.add('open');
  };

  function renderForum() {
    const list = document.getElementById('forum-list');
    list.innerHTML = state.threads.map(th => `
      <article class="forum-post">
        <div class="forum-post-meta">
          <span class="story-genre">${escapeHtml(th.tag)}</span>
          <span>Posted by <strong>${escapeHtml(th.author)}</strong></span>
        </div>
        <h3 style="font-size: 1.05rem; color: var(--text-heading);">${escapeHtml(th.title)}</h3>
        <p style="font-size: 0.9rem;">${escapeHtml(th.body)}</p>
        ${th.replies.length ? `<div class="forum-replies">${th.replies.map(r => `<div>${escapeHtml(r)}</div>`).join('')}</div>` : ''}
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <button class="action-icon-btn" onclick="window.__tuUpvoteThread('${th.id}')">
            <i class="fa-solid fa-arrow-up"></i> ${th.upvotes}
          </button>
          <div class="forum-reply-box" style="flex: 1; margin-top: 0;">
            <input type="text" id="reply-input-${th.id}" class="tu-input" style="padding: 7px 10px; font-size: 0.84rem;" placeholder="Write a quick reply...">
            <button class="btn-join" onclick="window.__tuReplyThread('${th.id}')">Reply</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  window.__tuUpvoteThread = (id) => {
    const th = state.threads.find(t => t.id === id);
    if (!th) return;
    th.upvotes += 1;
    saveState();
    renderForum();
  };

  window.__tuReplyThread = (id) => {
    const input = document.getElementById(`reply-input-${id}`);
    const val = input.value.trim();
    if (!val) return;
    const th = state.threads.find(t => t.id === id);
    if (!th) return;
    th.replies.push(`${state.userName}: ${val}`);
    saveState();
    renderForum();
    addXP(10, 'Contributed to the Forum');
  };

  function renderLegends() {
    const tbody = document.getElementById('legends-tbody');
    const rows = [
      ...BASE_LEGENDS,
      {
        name: state.userName,
        role: state.joinedGuilds.length ? 'Guild Member' : 'Community Explorer',
        works: state.userWorks,
        xp: state.xp,
        isYou: true
      }
    ].sort((a, b) => b.xp - a.xp);

    tbody.innerHTML = rows.map((r, idx) => `
      <tr class="${r.isYou ? 'legend-you' : ''}">
        <td><strong>#${idx + 1}</strong></td>
        <td><strong>${escapeHtml(r.name)}</strong> ${r.isYou ? '<span class="badge-soft">You</span>' : ''}</td>
        <td>${escapeHtml(r.role)}</td>
        <td>${r.works}</td>
        <td><strong style="color: var(--gold-primary);">${r.xp} XP</strong></td>
      </tr>
    `).join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================
  // BOOTSTRAP
  // =========================================================
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    updateXPHeader();
    initDeviceExplorer();
    renderStories();
    initStudio();
    renderGuilds();
    renderChallenges();
    renderForum();
    renderLegends();

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(state.theme);
      saveState();
    });

    document.querySelectorAll('#story-filters .filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#story-filters .filter-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        renderStories();
      });
    });

    document.querySelectorAll('.comm-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.comm-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.comm-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`panel-${btn.dataset.tab}`).classList.add('active');
      });
    });

    document.getElementById('new-thread-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('thread-author').value.trim();
      const tag = document.getElementById('thread-tag').value;
      const title = document.getElementById('thread-title').value.trim();
      const body = document.getElementById('thread-body').value.trim();
      if (!author || !title || !body) return;
      state.userName = author;
      state.threads.unshift({ id: `th-${Date.now()}`, author, tag, title, body, upvotes: 1, replies: [] });
      e.target.reset();
      saveState();
      renderForum();
      addXP(15, 'Started a new forum conversation');
    });

    // Reader modal controls
    const readerModal = document.getElementById('reader-modal');
    document.getElementById('modal-close-btn').addEventListener('click', () => readerModal.classList.remove('open'));
    readerModal.addEventListener('click', (e) => { if (e.target === readerModal) readerModal.classList.remove('open'); });
    document.getElementById('modal-font-inc').addEventListener('click', () => {
      readerFontSize = Math.min(1.45, +(readerFontSize + 0.08).toFixed(2));
      document.getElementById('modal-story-body').style.fontSize = `${readerFontSize}rem`;
    });
    document.getElementById('modal-font-dec').addEventListener('click', () => {
      readerFontSize = Math.max(0.92, +(readerFontSize - 0.08).toFixed(2));
      document.getElementById('modal-story-body').style.fontSize = `${readerFontSize}rem`;
    });
    document.getElementById('modal-finish-read-btn').addEventListener('click', () => {
      if (activeModalStoryId && !state.readStories.includes(activeModalStoryId)) {
        state.readStories.push(activeModalStoryId);
        addXP(20, 'Completed reading a featured work');
      } else {
        showToast('Thanks for revisiting this story!');
      }
      readerModal.classList.remove('open');
    });

    // Challenge modal controls
    const chalModal = document.getElementById('challenge-modal');
    document.getElementById('challenge-close-btn').addEventListener('click', () => chalModal.classList.remove('open'));
    chalModal.addEventListener('click', (e) => { if (e.target === chalModal) chalModal.classList.remove('open'); });
    document.getElementById('challenge-submit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('challenge-author').value.trim();
      const entry = document.getElementById('challenge-entry-text').value.trim();
      if (entry.split(/\s+/).length < 10) {
        showToast('Please write at least 10 words for your challenge submission.');
        return;
      }
      state.userName = author;
      if (activeChallengeId && !state.completedChallenges.includes(activeChallengeId)) {
        state.completedChallenges.push(activeChallengeId);
      }
      state.userWorks += 1;
      saveState();
      renderChallenges();
      chalModal.classList.remove('open');
      addXP(75, 'Challenge entry accepted!');
    });

    // Quick contact form
    document.getElementById('contact-quick-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      e.target.reset();
      showToast(`Thank you, ${name}! Your message has been queued for Aaron Amini.`);
    });
  });
})();
