(() => {
  'use strict';

  document.documentElement.classList.add('corporate-modern-ready');

  const syncKanbanHeaderWidth = () => {
    if (!document.body.classList.contains('controller-kanban')) return;

    const content = document.getElementById('content');
    const board = document.getElementById('kanban_table');
    const floatingHeader = document.querySelector('.floatThead-container');
    if (!content || !board || !floatingHeader) return;

    const contentBounds = content.getBoundingClientRect();
    const tableLeft = board.getBoundingClientRect().left + content.scrollLeft;
    const width = Math.floor(contentBounds.right - tableLeft);
    if (width > 0) floatingHeader.style.setProperty('width', `${width}px`, 'important');
  };

  const observeKanbanHeader = () => {
    if (!document.body.classList.contains('controller-kanban')) return;

    const content = document.getElementById('content');
    if (!content) return;

    const observer = new MutationObserver(syncKanbanHeaderWidth);
    observer.observe(content, {childList: true, subtree: true});
    new ResizeObserver(syncKanbanHeaderWidth).observe(content);
    window.addEventListener('resize', syncKanbanHeaderWidth, {passive: true});
    window.addEventListener('load', syncKanbanHeaderWidth, {once: true});
    syncKanbanHeaderWidth();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeKanbanHeader, {once: true});
  } else {
    observeKanbanHeader();
  }
})();
