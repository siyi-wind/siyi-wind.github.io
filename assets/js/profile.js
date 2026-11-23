(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var navigation = document.querySelector('#primary-navigation');

  if (header && toggle && navigation) {
    header.classList.add('nav-ready');
    toggle.hidden = false;

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      navigation.classList.toggle('is-open', !expanded);
    });
    navigation.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!header.contains(event.target)) closeMenu();
    });
    var desktop = window.matchMedia('(min-width: 821px)');
    if (desktop.addEventListener) desktop.addEventListener('change', closeMenu);
  }

  var controls = document.querySelector('[data-research-controls]');
  if (controls) {
    var items = Array.from(document.querySelectorAll('[data-research-item]'));
    var viewButtons = Array.from(controls.querySelectorAll('[data-research-view]'));
    var topicButtons = Array.from(controls.querySelectorAll('[data-research-topic]'));
    var topicControls = controls.querySelector('[data-research-topics]');
    var count = document.querySelector('[data-research-count]');
    var currentView = 'selected';
    var currentTopic = 'all';

    function renderResearch() {
      var visible = 0;
      items.forEach(function (item) {
        var matchesSelection = currentView === 'all' || item.dataset.selected === 'true';
        var matchesTopic = currentTopic === 'all' || item.dataset.topics.split(' ').indexOf(currentTopic) !== -1;
        item.hidden = !(matchesSelection && matchesTopic);
        if (!item.hidden) visible += 1;
      });
      viewButtons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.researchView === currentView));
      });
      topicButtons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.researchTopic === currentTopic));
      });
      topicControls.hidden = currentView !== 'all';
      count.textContent = visible + (currentView === 'selected' ? ' selected works' : visible === 1 ? ' work' : ' works');
    }

    viewButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        currentView = button.dataset.researchView;
        currentTopic = 'all';
        renderResearch();
      });
    });
    topicButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        currentTopic = button.dataset.researchTopic;
        renderResearch();
      });
    });
    document.querySelectorAll('[data-highlight-topic]').forEach(function (link) {
      link.addEventListener('click', function () {
        currentView = 'all';
        currentTopic = link.dataset.highlightTopic;
        renderResearch();
      });
    });
    controls.hidden = false;
    renderResearch();
  }

  var sections = Array.from(document.querySelectorAll('[data-section]'));
  var sectionLinks = Array.from(document.querySelectorAll('[data-section-link]'));
  if (sections.length && sectionLinks.length) {
    var scrollPending = false;
    function updateCurrentSection() {
      var threshold = (header ? header.getBoundingClientRect().height : 64) + 40;
      var active = sections[0].id;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= threshold) active = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = sections[sections.length - 1].id;
      }
      sectionLinks.forEach(function (link) {
        var isCurrent = link.dataset.sectionLink === active;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      scrollPending = false;
    }
    function scheduleUpdate() {
      if (!scrollPending) {
        scrollPending = true;
        window.requestAnimationFrame(updateCurrentSection);
      }
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    updateCurrentSection();
  }
}());
