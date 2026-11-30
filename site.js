const projects = {
  baihua: {
    title: '百花匠', type: '双端体验 · 从 0 到 1',
    description: '用户在小程序发布需求或预约，师傅在站点端接单并履约。负责双端关键流程、交互原型和界面设计，统一两端的任务状态，并将确认后的师傅端方案转成可运行页面交付前端。',
    images: [[17, '双端界面概览'], [12, '用户端服务入口']]
  },
  merchant: {
    title: '政采云商家版', type: 'APP · 商家体验改版',
    description: '结合用户调研梳理商家高频操作。主导 App 设计重构，覆盖首页、消息、学习和订单等模块，参与从需求梳理到设计验收的过程。',
    images: [[29, '改版后的 App 界面'], [23, '首页改版前后对照']]
  },
  lecai: {
    title: '乐采管家', type: 'WEB · 商家工作台',
    description: '面向商家日常运营，梳理桌面端产品结构，组织功能入口与信息层级。案例展示了界面规范及其在多个业务页面中的应用。',
    images: [[40, '商家工作台界面'], [35, '色彩与排版规范']]
  }
};
const dialog = document.querySelector('#case');
const content = document.querySelector('#case-content');
document.querySelectorAll('[data-case]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.case];
    content.innerHTML = `
      <p class="label">${project.type}</p><h2 id="case-title">${project.title}</h2>
      <p class="summary">${project.description}</p>
      ${project.images.map(([page, caption]) => `
        <figure><img src="work/${page}.webp" width="1920" height="1080" alt="${caption}"><figcaption>${caption}</figcaption></figure>
      `).join('')}
      <a class="secondary" href="portfolio.pdf" download="杨梦娇-UIUX设计作品集.pdf">下载完整作品集 <small>PDF</small></a>
    `;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
