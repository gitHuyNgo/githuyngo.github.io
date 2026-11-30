(() => {
  const newsToggle = document.querySelector('.news-toggle');
  if (newsToggle) {
    const olderNews = document.querySelectorAll('#news-timeline [data-older-news]');
    const setExpanded = expanded => {
      olderNews.forEach(item => { item.hidden = !expanded; });
      newsToggle.setAttribute('aria-expanded', String(expanded));
      newsToggle.textContent = expanded ? 'Show less' : 'Show more';
    };
    setExpanded(false);
    newsToggle.hidden = false;
    newsToggle.addEventListener('click', () => {
      setExpanded(newsToggle.getAttribute('aria-expanded') === 'false');
    });
  }

  const sectionNav = document.querySelector('.section-nav');
  if (sectionNav) {
    const sections = Array.from(sectionNav.querySelectorAll('a'), link => ({
      link,
      heading: document.getElementById(link.hash.slice(1))
    })).filter(section => section.heading);
    let currentLink;
    let selectedSection;

    const updateCurrentSection = () => {
      if (!sections.length || !sectionNav.offsetWidth) return;
      const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
      let current = sections[0];
      for (const section of sections) {
        if (section.heading.getBoundingClientRect().top > 96) break;
        current = section;
      }
      if (scrollLimit > 0 && window.scrollY >= scrollLimit - 1) {
        const destination = selectedSection ?? sections.find(section => section.link.hash === location.hash);
        const targetTop = destination?.heading.getBoundingClientRect().top;
        current = targetTop >= 0 && targetTop < window.innerHeight ? destination : sections.at(-1);
      } else {
        selectedSection = undefined;
      }
      if (current.link === currentLink) return;
      currentLink?.removeAttribute('aria-current');
      currentLink = current.link;
      currentLink.setAttribute('aria-current', 'location');
    };

    for (const section of sections) {
      section.link.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectedSection = section;
        section.heading.tabIndex = -1;
        section.heading.focus({ preventScroll: true });
        section.heading.scrollIntoView({ block: 'start' });
        updateCurrentSection();
      });
    }

    updateCurrentSection();
    window.addEventListener('scroll', updateCurrentSection, { passive: true });
    window.addEventListener('resize', updateCurrentSection);
    window.addEventListener('hashchange', () => {
      selectedSection = undefined;
      updateCurrentSection();
    });
  }

  const filters = document.querySelector('.publication-filters');
  if (filters) {
    const buttons = Array.from(filters.querySelectorAll('button'));
    const papers = Array.from(document.querySelectorAll('#publication-list > li'));
    const status = document.querySelector('.publication-filter-status');

    const setFilter = selected => {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
      const filter = selected.dataset.filter;
      let count = 0;
      papers.forEach(paper => {
        paper.hidden = filter !== 'all' && paper.dataset.authorRole !== filter;
        if (!paper.hidden) count += 1;
      });
      status.classList.toggle('visually-hidden', count > 0);
      status.textContent = count
        ? `${count} ${count === 1 ? 'publication' : 'publications'} shown.`
        : filter === 'first-author' ? 'No first-author publications to show.' : 'No co-authored publications to show.';
    };

    buttons.forEach(button => button.addEventListener('click', () => setFilter(button)));
    filters.hidden = false;

    const revealPaper = hash => {
      const paper = papers.find(entry => entry.id && `#${entry.id}` === hash);
      if (paper?.hidden) {
        setFilter(buttons[0]);
        paper.scrollIntoView();
      }
    };
    window.addEventListener('hashchange', () => revealPaper(location.hash));
    document.querySelector('#news-timeline')?.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link) revealPaper(link.hash);
    });
  }

  document.querySelectorAll('.author-disclosure').forEach(disclosure => {
    const toggle = disclosure.querySelector('.author-toggle');
    const summary = disclosure.parentElement.querySelector('.author-summary');
    const fullList = document.getElementById(toggle.getAttribute('aria-controls'));
    const collapsedLabel = toggle.textContent;
    const setExpanded = expanded => {
      summary.hidden = expanded;
      fullList.hidden = !expanded;
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.textContent = expanded ? 'Show fewer authors' : collapsedLabel;
    };
    setExpanded(false);
    disclosure.hidden = false;
    toggle.addEventListener('click', () => {
      setExpanded(toggle.getAttribute('aria-expanded') === 'false');
    });
  });

  const calendar = document.querySelector('.github-calendar');
  if (calendar) {
    const username = encodeURIComponent(calendar.dataset.username);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Contribution calendar unavailable');
        return response.json();
      })
      .then(({ contributions }) => {
        if (!contributions?.length) return;

        const lastDate = contributions.at(-1).date;
        const end = new Date(`${lastDate}T00:00:00Z`);
        if (Number.isNaN(end.getTime())) return;

        const year = end.getUTCFullYear();
        const month = end.getUTCMonth() - 6;
        const lastDayOfMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
        const start = new Date(Date.UTC(year, month, Math.min(end.getUTCDate(), lastDayOfMonth)));
        const startDate = start.toISOString().slice(0, 10);
        const millisecondsPerDay = 86400000;
        const weeks = Math.ceil((start.getUTCDay() + (end - start) / millisecondsPerDay + 1) / 7);
        const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
        const tiles = document.createDocumentFragment();
        let total = 0;

        for (const { date, level, count } of contributions) {
          if (date < startDate || date > lastDate) continue;
          const day = new Date(`${date}T00:00:00Z`);
          const position = start.getUTCDay() + (day - start) / millisecondsPerDay;
          const tile = document.createElement('span');
          tile.dataset.level = level;
          tile.style.gridArea = `${position % 7 + 1} / ${Math.floor(position / 7) + 1}`;
          tile.title = `${dateFormat.format(day)}: ${count} ${count === 1 ? 'contribution' : 'contributions'}`;
          tiles.append(tile);
          total += count;
        }

        calendar.style.setProperty('--contribution-weeks', weeks);
        calendar.setAttribute('aria-label', `GitHub activity in the last 6 months: ${total} ${total === 1 ? 'contribution' : 'contributions'}`);
        calendar.append(tiles);
        calendar.hidden = false;
        calendar.nextElementSibling.hidden = false;
      })
      .catch(() => {
        // The heading still links to the GitHub profile when the chart service is unavailable.
      })
      .finally(() => clearTimeout(timeout));
  }

  const footer = document.querySelector('.site-updated');
  if (!footer || !footer.dataset.repository) return;

  // GitHub Pages supplies the deployed revision; local previews use remote HEAD.
  const repository = footer.dataset.repository;
  const revision = footer.dataset.commitRef || 'HEAD';
  const endpoint = `https://api.github.com/repos/${repository.split('/').map(encodeURIComponent).join('/')}/commits/${encodeURIComponent(revision)}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  fetch(endpoint, { signal: controller.signal })
    .then(response => {
      if (!response.ok) throw new Error('Commit date unavailable');
      return response.json();
    })
    .then(data => {
      const timestamp = data.commit?.committer?.date;
      const date = new Date(timestamp);
      if (!timestamp || Number.isNaN(date.getTime())) return;

      const time = document.createElement('time');
      time.dateTime = timestamp;
      time.textContent = new Intl.DateTimeFormat('en', {
        month: 'long', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh'
      }).format(date);
      footer.querySelector('.last-updated-link').replaceChildren(time);
    })
    .catch(() => {
      // Keep the commit-history link instead of guessing a last-updated date.
    })
    .finally(() => clearTimeout(timeout));
})();
