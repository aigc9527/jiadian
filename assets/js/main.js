/**
 * 家电管家百科 - 全局脚本
 */

document.addEventListener('DOMContentLoaded', function() {
  // ===== 移动端菜单 =====
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuClose = document.getElementById('mobile-menu-close');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      document.body.classList.toggle('overflow-hidden');
    });
  }
  if (menuClose && mobileMenu) {
    menuClose.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    });
  }

  // ===== 搜索功能 =====
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const searchData = [
    { title: '冰箱保养完全指南', url: 'refrigerator.html', keywords: '冰箱 除霜 除味 密封条 冷凝器' },
    { title: '洗衣机清洁保养指南', url: 'washing-machine.html', keywords: '洗衣机 内筒 滤网 除菌 滚筒' },
    { title: '空调保养清洗指南', url: 'air-conditioner.html', keywords: '空调 滤网 散热片 制冷 换季' },
    { title: '油烟机清洗保养指南', url: 'range-hood.html', keywords: '油烟机 油网 叶轮 油垢 吸力' },
    { title: '热水器保养指南', url: 'water-heater.html', keywords: '热水器 除垢 镁棒 泄压阀 燃气' }
  ];

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', function() {
      const query = this.value.trim().toLowerCase();
      if (query.length === 0) {
        searchResults.classList.add('hidden');
        return;
      }

      const results = searchData.filter(item =>
        item.title.includes(query) || item.keywords.includes(query)
      );

      if (results.length > 0) {
        searchResults.innerHTML = results.map(item =>
          `<a href="${item.url}" class="block px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0">
            <div class="font-medium text-gray-900">${item.title}</div>
            <div class="text-sm text-gray-500 mt-1">${item.keywords}</div>
          </a>`
        ).join('');
        searchResults.classList.remove('hidden');
      } else {
        searchResults.innerHTML = '<div class="px-4 py-3 text-gray-500">未找到相关结果</div>';
        searchResults.classList.remove('hidden');
      }
    });

    // 点击外部关闭搜索
    document.addEventListener('click', function(e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.add('hidden');
      }
    });

    // 回车跳转第一个结果
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        const firstLink = searchResults.querySelector('a');
        if (firstLink) {
          window.location.href = firstLink.href;
        }
      }
    });
  }

  // ===== 目录导航高亮 =====
  const tocLinks = document.querySelectorAll('.toc-link');
  const sections = document.querySelectorAll('section[id]');

  if (tocLinks.length > 0 && sections.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { rootMargin: '-20% 0px -60% 0px' });

    sections.forEach(section => observer.observe(section));
  }

  // ===== FAQ 手风琴 =====
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // 关闭所有
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        // 打开当前（如果之前是关闭的）
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // ===== 图片懒加载 =====
  const lazyImages = document.querySelectorAll('img[data-src]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.classList.remove('img-lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  } else {
    lazyImages.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }

  // ===== 导航栏滚动效果 =====
  const navbar = document.getElementById('navbar');
  if (navbar) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 100) {
        navbar.classList.add('shadow-md');
      } else {
        navbar.classList.remove('shadow-md');
      }
      lastScroll = currentScroll;
    });
  }

  // ===== 平滑滚动到锚点 =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ===== 年份更新 =====
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
