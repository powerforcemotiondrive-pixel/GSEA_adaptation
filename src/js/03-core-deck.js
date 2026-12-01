    /**
     * GSEA Adaptation Course — Core Deck Controller (6-Card Deck, No Modules, No Tracks)
     */

    const CRITERIA_DATA = {
      'Fluency': {
        word: 'Fluency',
        ipa: '/ˈfluː.ən.si/',
        category: 'ICAO Rating Dimension 4 • Spoken Delivery',
        definition: 'Speaking smoothly and naturally at an even tempo, without long pauses, awkward silences, or repetitive self-stopping.',
        aviation: 'In air traffic and flight operations, long hesitations tie up radio frequencies and introduce ambiguity. A steady, predictable tempo signals calm situational control.',
        strategy: 'Use conversational bridges instead of dead silence: "Looking at the current apron conditions..." or "From an operational standpoint..."'
      },
      'Grammar': {
        word: 'Grammar',
        ipa: '/ˈɡræm.ər/',
        category: 'ICAO Rating Dimension 2 • Sentence Structure',
        definition: 'Using clear, accurate sentence patterns (verb tenses, modal verbs of obligation, cause-and-effect clauses) that convey your meaning without ambiguity.',
        aviation: 'Standard operational phrasing relies on strict modals (must, should, are required to) and clear incident reporting.',
        strategy: 'Keep sentence structures direct and controlled: "Due to technical delays, the aircraft held at the holding point before departure."'
      },
      'Vocabulary': {
        word: 'Vocabulary',
        ipa: '/vəˈkæb.jʊ.lər.i/',
        category: 'ICAO Rating Dimension 3 • Terminology & Precision',
        definition: 'Selecting accurate, context-specific words instead of vague terms like "thing" or "problem".',
        aviation: 'Precise aeronautical terminology guarantees instant mutual comprehension across international flight and ground teams.',
        strategy: 'Paraphrase accurately if a specific word escapes you: "The paved safety boundary alongside the runway, also known as the shoulder..."'
      },
      'Pronunciation': {
        word: 'Pronunciation',
        ipa: '/prəˌnʌn.siˈeɪ.shən/',
        category: 'ICAO Rating Dimension 1 • Intelligibility & Rhythm',
        definition: 'Clear word stress, distinct syllable rhythm, and accurate sounds so international listeners understand your speech easily on the first attempt.',
        aviation: 'You do not need a native accent; you need clear intelligibility. Correct word stress prevents misunderstandings on radio frequencies.',
        strategy: 'Emphasize key informative words (runway numbers, flight levels, constraints) with calm, deliberate pacing.'
      },
      'Comprehension': {
        word: 'Comprehension',
        ipa: '/ˌkɒm.prɪˈhen.ʃən/',
        category: 'ICAO Rating Dimension 5 • Listening Accuracy',
        definition: 'Understanding spoken instructions, unexpected questions, and fast conversational English across international accents.',
        aviation: 'Controllers and pilots must understand non-routine requests immediately and confirm critical parameters accurately.',
        strategy: 'When uncertain, ask for clarification concisely and specifically rather than guessing.'
      },
      'Discussion': {
        word: 'Discussion',
        ipa: '/dɪˈskʌʃ.ən/',
        category: 'Interactive Speaking • Collaborative Exchange',
        definition: 'Exchanging viewpoints, weighing operational trade-offs, and responding constructively to partners in real time.',
        aviation: 'Safety briefings and team debriefings depend on clear, respectful spoken dialogue.',
        strategy: 'Acknowledge your partner briefly ("I see your point about delays, however...") before adding your perspective.'
      },
      'Correction': {
        word: 'Correction',
        ipa: '/kəˈrek.ʃən/',
        category: 'Self-Monitoring • Accuracy & Repair',
        definition: 'Noticing and smoothly repairing slips in grammar, numbers, or pronunciation while speaking.',
        aviation: 'Clear readback correction ("Correction, runway two-six...") keeps safety-critical communication accurate.',
        strategy: 'Correct yourself calmly and move forward without losing momentum.'
      },
      'Interaction': {
        word: 'Interaction',
        ipa: '/ˌɪn.təˈræk.ʃən/',
        category: 'ICAO Rating Dimension 6 • Turn-Taking',
        definition: 'Responding promptly, maintaining natural conversation flow, and checking mutual understanding.',
        aviation: 'Effective coordination requires timely responses and active listening.',
        strategy: 'Keep turns focused and invite your partner in with direct follow-up questions.'
      },
      'Assessment': {
        word: 'Assessment',
        ipa: '/əˈses.mənt/',
        category: 'Progress Tracking • Benchmarking',
        definition: 'Evaluating spoken performance clearly against transparent language criteria.',
        aviation: 'Regular progress checks help identify strengths and pinpoint priority speaking targets early.',
        strategy: 'Use feedback checklists after each classroom activity to choose one concrete goal for the next task.'
      },
      'Portfolio': {
        word: 'Portfolio',
        ipa: '/pɔːtˈfəʊ.li.əʊ/',
        category: 'Autonomous Study • Active Log',
        definition: 'Keeping an organized personal record of new words, pronunciation notes, and useful phrases.',
        aviation: 'Active vocabulary notebooks and personal sentence examples make new terms stick permanently.',
        strategy: 'Record related words, pronunciation, collocations, and personal example sentences for every new term.'
      }
    };

    function showCriteriaModal(key) {
      const data = CRITERIA_DATA[key];
      if (!data) return;
      document.getElementById('crit-category').textContent = data.category;
      document.getElementById('crit-title').textContent = data.word;
      document.getElementById('crit-ipa').textContent = data.ipa;
      document.getElementById('crit-definition').textContent = data.definition;
      document.getElementById('crit-aviation').textContent = data.aviation;
      document.getElementById('crit-strategy').textContent = data.strategy;
      document.getElementById('criteria-modal').classList.remove('hidden');
    }

    function closeCriteriaModal() {
      const modal = document.getElementById('criteria-modal');
      if (modal) modal.classList.add('hidden');
    }

    function buildMenu() {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;
      menuEl.innerHTML = '';

      STUDY_AREAS.forEach((area, idx) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.setAttribute('data-card-idx', idx);
        item.setAttribute('aria-label', `Navigate to ${area.title}`);

        const statusDot = area.hasSlides
          ? `<span class="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" title="Presentation Ready"></span>`
          : '';

        item.innerHTML = `
          <div class="flex items-center gap-2 min-w-0 pr-1 pointer-events-none">
            <span class="flight-strip-badge font-mono text-[10px] font-bold px-1.5 py-0.5 rounded transition-all">${area.badge}</span>
            <span class="flight-strip-title truncate text-xs transition-all pointer-events-none">${area.title}</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0 pointer-events-none">
            ${statusDot}
            <svg class="flight-strip-chevron w-3.5 h-3.5 shrink-0 opacity-40 transition-all" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </div>
        `;
        item.addEventListener('click', () => renderCard(idx));
        menuEl.appendChild(item);
      });

      updateMenu(currentIndex);
    }

    function updateMenu(activeIdx) {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;
      const items = menuEl.querySelectorAll('button[data-card-idx]');

      items.forEach((btn) => {
        const idx = parseInt(btn.getAttribute('data-card-idx'), 10);
        const isActive = idx === activeIdx;
        const badge = btn.querySelector('.flight-strip-badge');
        const title = btn.querySelector('.flight-strip-title');
        const chevron = btn.querySelector('.flight-strip-chevron');

        if (isActive) {
          btn.className = "flight-strip-card w-full text-left px-2.5 py-2 rounded-lg text-xs font-bold flex items-center justify-between border border-amber-400/70 bg-amber-50/90 text-slate-900 shadow-xs cursor-pointer";
          if (badge) badge.className = "flight-strip-badge font-mono text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-600 text-white border border-amber-700";
          if (title) title.className = "flight-strip-title truncate text-xs font-extrabold text-slate-900 pointer-events-none";
          if (chevron) chevron.className = "flight-strip-chevron w-3.5 h-3.5 shrink-0 text-amber-700 opacity-100";
        } else {
          btn.className = "flight-strip-card w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium flex items-center justify-between border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-100/80 hover:border-slate-300 cursor-pointer";
          if (badge) badge.className = "flight-strip-badge font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200";
          if (title) title.className = "flight-strip-title truncate text-xs font-semibold text-slate-700 pointer-events-none";
          if (chevron) chevron.className = "flight-strip-chevron w-3.5 h-3.5 shrink-0 text-slate-400 opacity-50";
        }
      });
    }

    function formatCardDescription(area) {
      const parts = (area.description || '').split(/<br\s*\/?>\s*<br\s*\/?>/i);
      const introText = (parts[0] || '').trim();
      const focusText = (parts[1] || '').replace(/<\/?em>/gi, '').replace(/Focus:\s*/i, '').trim();
      const noteText = (parts[2] || '').trim();

      const leadHtml = `
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">${introText}</p>
      `;

      let calloutsHtml = '';
      if (focusText) {
        calloutsHtml += `
          <div class="p-3.5 bg-white border border-slate-200/90 rounded-xl flex items-start gap-2.5 shadow-2xs h-full">
            <span class="inline-flex items-center text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 shrink-0 mt-0.5">Focus</span>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">${focusText}</p>
          </div>
        `;
      }

      if (noteText) {
        const badgeLabel = area.hasSlides ? 'Presentation' : 'Status';
        const badgeClasses = area.hasSlides
          ? 'bg-amber-100 border-amber-300/60 text-amber-900'
          : 'bg-slate-100 border-slate-200 text-slate-700';
        calloutsHtml += `
          <div class="p-3.5 bg-white border border-slate-200/90 rounded-xl flex items-start gap-2.5 shadow-2xs h-full">
            <span class="inline-flex items-center text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${badgeClasses} shrink-0 mt-0.5">${badgeLabel}</span>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">${noteText}</p>
          </div>
        `;
      }

      return { leadHtml, calloutsHtml };
    }

    function renderCard(idx) {
      if (idx < 0 || idx >= STUDY_AREAS.length) return;
      currentIndex = idx;
      const area = STUDY_AREAS[currentIndex];

      const cardView = document.getElementById('deck-card-view');
      if (cardView) {
        cardView.classList.remove('deck-card-fade');
        void cardView.offsetWidth;
        cardView.classList.add('deck-card-fade');
      }

      // Tag Pill & Heading
      const tagPill = document.getElementById('card-tag-pill');
      if (tagPill) {
        tagPill.textContent = area.tag;
        tagPill.className = area.hasSlides
          ? "inline-flex items-center text-[10px] sm:text-[10.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-amber-100 text-amber-900 border-amber-300/70"
          : "inline-flex items-center text-[10px] sm:text-[10.5px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-slate-100 text-slate-700 border-slate-300/80";
      }

      const headingEl = document.getElementById('card-heading');
      if (headingEl) headingEl.textContent = `${area.badge}. ${area.title}`;

      const { leadHtml, calloutsHtml } = formatCardDescription(area);
      const descEl = document.getElementById('card-desc');
      if (descEl) descEl.innerHTML = leadHtml;

      const calloutsEl = document.getElementById('card-callouts');
      if (calloutsEl) calloutsEl.innerHTML = calloutsHtml;

      // Action Dock Buttons
      const actionsEl = document.getElementById('action-links-container');
      if (actionsEl) {
        if (area.hasSlides) {
          actionsEl.innerHTML = `
            <button type="button" onclick="openAreaDrawer(${currentIndex})" class="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs font-bold tracking-wide text-white bg-amber-600 hover:bg-amber-700 border border-black/10 shadow-xs transition-all duration-150 cursor-pointer select-none hover:shadow-md hover:-translate-y-[1px] active:translate-y-0">
              <span>View Slide Deck</span>
              <span class="font-bold text-sm leading-none" aria-hidden="true">⇥</span>
            </button>
            <a href="${area.slidesUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs font-bold tracking-wide text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 shadow-xs transition-all duration-150 cursor-pointer select-none hover:shadow-md hover:-translate-y-[1px] active:translate-y-0 no-underline">
              <span>Fullscreen Presentation</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          `;
        } else {
          actionsEl.innerHTML = `
            <button type="button" onclick="openAreaDrawer(${currentIndex})" class="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs font-bold tracking-wide text-white bg-slate-800 hover:bg-slate-900 border border-black/10 shadow-xs transition-all duration-150 cursor-pointer select-none hover:shadow-md hover:-translate-y-[1px] active:translate-y-0">
              <span>Open Study Space</span>
              <span class="font-bold text-sm leading-none" aria-hidden="true">⇥</span>
            </button>
            <span class="font-mono text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">${area.statusLabel}</span>
          `;
        }
      }

      // Hero Image
      const imgContainer = document.getElementById('image-container');
      const imgEl = document.getElementById('card-image');
      if (imgContainer && imgEl && area.imageUrl) {
        imgContainer.classList.remove('hidden');
        imgEl.src = area.imageUrl;
        imgEl.alt = `${area.title} — GSEA Adaptation`;
      }

      // Counter & Buttons
      const counterBadge = document.getElementById('counter-badge');
      if (counterBadge) counterBadge.textContent = `${currentIndex + 1} of ${STUDY_AREAS.length}`;

      const prevBtn = document.getElementById('prev-btn');
      const nextBtn = document.getElementById('next-btn');
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === STUDY_AREAS.length - 1;

      const footerStatus = document.getElementById('footer-status');
      if (footerStatus) footerStatus.textContent = `Area ${area.badge}: ${area.title}`;

      updateMenu(currentIndex);

      try {
        sessionStorage.setItem('gsea_adaptation_card', String(currentIndex));
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', `#card-${area.id}`);
        }
      } catch (e) {}

      ScormAPI.setProgress(`card-${area.id}`, currentIndex === STUDY_AREAS.length - 1);
    }

    function stepDeck(delta) {
      const target = currentIndex + delta;
      if (target >= 0 && target < STUDY_AREAS.length) {
        renderCard(target);
      }
    }

    function openAreaDrawer(idx) {
      const area = STUDY_AREAS[idx];
      if (!area) return;

      const modal = document.getElementById('deck-resource-modal');
      const backdrop = document.getElementById('resource-modal-backdrop');
      const drawer = document.getElementById('deck-modal-drawer');
      const modalTag = document.getElementById('modal-tag');
      const modalTitle = document.getElementById('modal-title');
      const modalBody = document.getElementById('modal-body');
      const extBtn = document.getElementById('modal-open-external-btn');

      if (modalTag) modalTag.textContent = `Area ${area.badge}`;
      if (modalTitle) modalTitle.textContent = area.hasSlides ? area.slidesTitle : `${area.title} — Study Space`;

      if (area.hasSlides) {
        if (extBtn) {
          extBtn.href = area.slidesUrl;
          extBtn.classList.remove('hidden');
        }
        if (modalBody) {
          modalBody.className = "flex-1 overflow-hidden bg-slate-100 relative";
          modalBody.innerHTML = `
            <iframe src="${area.slidesUrl}" title="${area.slidesTitle}" class="w-full h-full border-0 absolute inset-0"></iframe>
          `;
        }
      } else {
        if (extBtn) extBtn.classList.add('hidden');
        if (modalBody) {
          modalBody.className = "flex-1 overflow-y-auto p-5 sm:p-8 bg-slate-50";
          modalBody.innerHTML = `
            <div class="max-w-2xl mx-auto mt-4 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
              <div class="flex items-center gap-2">
                <span class="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200">Area ${area.badge} &bull; Placeholder</span>
                <span class="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300/60">Ready for Content</span>
              </div>
              <h4 class="text-xl font-black text-slate-900">${area.title}</h4>
              <p class="text-sm text-slate-600 leading-relaxed">
                This area of study is structured and ready. Slides, worksheets, audio drills, and classroom activities for <strong>${area.title}</strong> will be placed here.
              </p>
              <div class="p-4 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-xs text-slate-500">
                Tip: Switch to <strong>Area 02 &bull; Vocabulary</strong> to launch the 35-slide light-mode MCTA Adaptation Vocabulary Presentation.
              </div>
            </div>
          `;
        }
      }

      if (modal) modal.classList.remove('hidden');
      requestAnimationFrame(() => {
        if (backdrop) backdrop.classList.remove('opacity-0');
        if (drawer) drawer.classList.remove('translate-x-full');
      });
    }

    function closeModalDrawer() {
      const modal = document.getElementById('deck-resource-modal');
      const backdrop = document.getElementById('resource-modal-backdrop');
      const drawer = document.getElementById('deck-modal-drawer');
      if (backdrop) backdrop.classList.add('opacity-0');
      if (drawer) drawer.classList.add('translate-x-full');
      setTimeout(() => {
        if (modal) modal.classList.add('hidden');
        const modalBody = document.getElementById('modal-body');
        if (modalBody) modalBody.innerHTML = '';
      }, 280);
    }

    function toggleDeckFullScreen() {
      const docEl = document.documentElement;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (docEl.requestFullscreen) docEl.requestFullscreen();
        else if (docEl.webkitRequestFullscreen) docEl.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    }

    function initDeck() {
      ScormAPI.init();
      window.addEventListener('beforeunload', () => ScormAPI.finish());
      window.addEventListener('pagehide', () => ScormAPI.finish());
      window.addEventListener('unload', () => ScormAPI.finish());

      document.getElementById('prev-btn').addEventListener('click', () => stepDeck(-1));
      document.getElementById('next-btn').addEventListener('click', () => stepDeck(1));

      const closeBtn = document.getElementById('modal-close-btn');
      if (closeBtn) closeBtn.addEventListener('click', closeModalDrawer);

      const backdrop = document.getElementById('resource-modal-backdrop');
      if (backdrop) backdrop.addEventListener('click', closeModalDrawer);

      document.addEventListener('keydown', (e) => {
        const critModal = document.getElementById('criteria-modal');
        if (e.key === 'Escape' && critModal && !critModal.classList.contains('hidden')) {
          closeCriteriaModal();
          return;
        }
        const drawerModal = document.getElementById('deck-resource-modal');
        if (e.key === 'Escape' && drawerModal && !drawerModal.classList.contains('hidden')) {
          closeModalDrawer();
          return;
        }
        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;
        if (!drawerModal || drawerModal.classList.contains('hidden')) {
          if (e.key === 'ArrowLeft') { e.preventDefault(); stepDeck(-1); }
          if (e.key === 'ArrowRight') { e.preventDefault(); stepDeck(1); }
        }
      });

      const updateDeckFsIcons = () => {
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        const expandIcon = document.getElementById('deck-fs-icon-expand');
        const compressIcon = document.getElementById('deck-fs-icon-compress');
        if (expandIcon) expandIcon.classList.toggle('hidden', isFs);
        if (compressIcon) compressIcon.classList.toggle('hidden', !isFs);
      };
      document.addEventListener('fullscreenchange', updateDeckFsIcons);
      document.addEventListener('webkitfullscreenchange', updateDeckFsIcons);

      let initialIdx = 0;
      try {
        const match = (window.location.hash + ' ' + window.location.search).match(/card-?(\d+)/i);
        if (match) {
          const parsed = parseInt(match[1], 10) - 1;
          if (!isNaN(parsed) && parsed >= 0 && parsed < STUDY_AREAS.length) initialIdx = parsed;
        } else {
          const saved = sessionStorage.getItem('gsea_adaptation_card');
          if (saved !== null) {
            const parsed = parseInt(saved, 10);
            if (!isNaN(parsed) && parsed >= 0 && parsed < STUDY_AREAS.length) initialIdx = parsed;
          }
        }
      } catch (e) {}

      buildMenu();
      renderCard(initialIdx);
    }

    window.showCriteriaModal = showCriteriaModal;
    window.closeCriteriaModal = closeCriteriaModal;
    window.openAreaDrawer = openAreaDrawer;
    window.closeModalDrawer = closeModalDrawer;
    window.toggleDeckFullScreen = toggleDeckFullScreen;
