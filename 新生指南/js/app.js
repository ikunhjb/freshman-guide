/* ========================================================================
   新生指南 · 江软 — 交互逻辑
   ======================================================================== */

(function () {
  'use strict';

  /* ----------------------------------------------------------------------
     1. 数据：新生必看 10 项卡片（含详情内容）
     ---------------------------------------------------------------------- */
  var SVG = {
    checklist: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>',
    dormitory: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#52C41A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 012 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    transport: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FA8C16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h2s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 00-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>',
    network: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#722ED1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><circle cx="12" cy="20" r="1" fill="#722ED1"/></svg>',
    dining: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EB2F96" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    registration: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    faq: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#52C41A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    certificate: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8C8C8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>',
    notice: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FAAD14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>',
    group: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>'
  };

  var QUICK_CARDS = [
    {
      key: 'checklist', label: '必备清单', icon: SVG.checklist,
      color: '#4A90D9', bg: '#EAF2FB', hint: '入学不慌', badge: '',
      subtitle: '入学前请逐一核对，确保万无一失',
      sections: [
        { title: '证件材料', items: ['录取通知书（原件）', '身份证及正反面复印件 5 份', '户口本迁移证（如需迁移户口）', '近期免冠一寸 / 二寸彩照各 8 张', '党团组织关系介绍信'] },
        { title: '生活用品', items: ['床上用品（被褥、枕头、床单，学校可代购）', '洗漱用品与换洗衣物', '四季衣物（南昌夏热冬冷，注意防潮）', '雨伞、防晒、常备药品'] },
        { title: '学习装备', items: ['笔记本电脑（推荐 Windows，软件专业适配好）', 'U 盘 / 移动硬盘', '文具、笔记本', '耳机（线上学习必备）'] },
        { title: '财务相关', items: ['学费 / 住宿费（建议线上预缴）', '生活费（建议首月 2000-3000 元）', '银行卡（学校随通知书寄送）'] }
      ],
      callout: '<strong>温馨提示：</strong>贵重物品请随身携带，不要放在行李箱托运。建议提前在行李上贴好姓名 + 联系方式标签。',
      tags: ['证件类', '生活类', '学习类', '财务类']
    },
    {
      key: 'dormitory', label: '宿舍生活', icon: SVG.dormitory,
      color: '#52C41A', bg: '#F0FFF0', hint: '4-6 人间', badge: '',
      subtitle: '你的第二个家，从这里开始美好校园生活',
      sections: [
        { title: '宿舍配置', items: ['标准 4-6 人间，上床下桌', '独立卫浴 + 阳台', '空调、热水器、洗衣机（楼层公用）', '24h 不断电，11:30 熄大灯（保留插座）'] },
        { title: '入住流程', items: ['到校后在辅导员处领取宿舍钥匙', '核对床号、签署住宿协议', '检查设施完好性，有问题即时报修', '扫码加入楼层微信群'] },
        { title: '生活贴士', items: ['南昌夏季闷热，备好防蚊用品', '宿舍限电 1000W，禁用大功率电器', '公共区域每周清洁一次', '快递可送至楼下菜鸟驿站'] }
      ],
      callout: '<strong>宿舍选择：</strong>新生可在 8 月 20 日后登录"江软迎新系统"预选宿舍和床位，先到先得。',
      tags: ['4-6人间', '独立卫浴', '空调热水', '不断电']
    },
    {
      key: 'transport', label: '交通出行', icon: SVG.transport,
      color: '#FA8C16', bg: '#FFF7E6', hint: '多方式可达', badge: '',
      subtitle: '南昌昌北 · 江西软件职业技术大学',
      sections: [
        { title: '报到接站', items: ['9 月 6-7 日，南昌站 / 南昌西站设迎新接待点', '南昌昌北机场出口处有校车接驳', '识别举"江软"蓝色牌子的志愿者', '免费校车直达校园，约 40 分钟'] },
        { title: '自驾路线', items: ['导航搜索"江西软件职业技术大学（先锋小镇）"', '南昌绕城高速 → 先锋软件出口下', '校园内有临时停车场，志愿者引导泊车'] },
        { title: '公共交通', items: ['地铁 1 号线 → 双港站 → 换乘 223 路公交', '高铁巴士 2 号线 → 学校北门', '出租车约 60-80 元，约 35 分钟'] }
      ],
      callout: '<strong>特别提醒：</strong>报到期间人流密集，建议错峰抵达。如遇问题请拨打迎新热线 <strong>0791-8xxxxxxx</strong>。',
      tags: ['接站', '自驾', '地铁公交', '校车']
    },
    {
      key: 'network', label: '校园网络', icon: SVG.network,
      color: '#722ED1', bg: '#F5EEFF', hint: '免费 WiFi', badge: 'NEW',
      subtitle: '校园全覆盖，学习娱乐两不误',
      sections: [
        { title: '校园 WiFi', items: ['SSID：JR-WiFi / JR-Student', '账号：学号，初始密码：身份证后 6 位', '首次登录需绑定设备，最多 3 台', '教学楼、图书馆、宿舍全覆盖'] },
        { title: '有线网络', items: ['宿舍每个床位配备网口', '带宽 100M，免费使用', '需自备网线（建议 5m 以上）'] },
        { title: '信息系统', items: ['统一身份认证：my.jru.edu.cn', '教务系统：选课、查课表、查成绩', '图书馆系统：借阅、电子资源', '一卡通系统：充值、消费记录'] }
      ],
      callout: '<strong>账号安全：</strong>首次登录后请立即修改密码，密码建议包含字母 + 数字，长度不少于 8 位。',
      tags: ['WiFi', '有线网', '100M', '免费']
    },
    {
      key: 'dining', label: '餐饮美食', icon: SVG.dining,
      color: '#EB2F96', bg: '#FFF0F6', hint: '5 大食堂', badge: '',
      subtitle: '舌尖上的江软，总有一款适合你',
      sections: [
        { title: '校园食堂', items: ['一食堂：赣菜为主，人均 8-12 元', '二食堂：南北风味，川湘粤菜齐全', '三食堂：清真窗口 + 西式简餐', '四食堂：24h 营业，夜宵党福音', '美食广场：奶茶、麻辣烫、小火锅'] },
        { title: '就餐方式', items: ['一卡通刷卡 / 微信扫码', '支持外卖到宿舍楼下', '早餐 6:30-9:30，午餐 11:00-13:00', '晚餐 17:00-19:30，夜宵至凌晨 1:00'] },
        { title: '校园周边', items: ['先锋小镇美食街，步行 5 分钟', '特色：南昌拌粉、瓦罐汤、藜蒿炒腊肉', '奶茶品牌齐全：蜜雪、茶百道、霸王茶姬'] }
      ],
      callout: '<strong>新人推荐：</strong>二食堂二楼的"瓦罐汤 + 拌粉"是江软学子心中的早餐顶配，仅需 8 元。',
      tags: ['5大食堂', '人均10元', '24h夜宵', '清真窗口']
    },
    {
      key: 'registration', label: '报到流程', icon: SVG.registration,
      color: '#4A90D9', bg: '#EAF2FB', hint: '7 步完成', badge: '',
      subtitle: '按步骤完成，轻松入学无忧',
      sections: [
        { title: '线上预报到（8 月）', items: ['登录迎新系统，完善个人信息', '线上缴纳学费 / 住宿费', '预选宿舍与床位', '选订军训服装尺码'] },
        { title: '到校报到（9 月 6-7 日）', items: ['第 1 步：校门核验录取通知书', '第 2 步：学院报到点签到，领校园卡', '第 3 步：宿舍办理入住', '第 4 步：领取军训物资', '第 5 步：办理一卡通充值', '第 6 步：签订告知书', '第 7 步：加入班级群'] },
        { title: '报到后事项', items: ['9 月 8 日新生入学教育', '9 月 9 日体检', '9 月 10 日军训动员', '9 月 11 日正式开训'] }
      ],
      callout: '<strong>绿色通道：</strong>家庭经济困难同学可申请缓缴学费，到校后到"绿色通道"窗口办理。',
      tags: ['线上预报到', '7步入住', '绿色通道', '军训']
    },
    {
      key: 'faq', label: '常见问题', icon: SVG.faq,
      color: '#52C41A', bg: '#F0FFF0', hint: '一问一答', badge: '',
      subtitle: '学长学姐帮你解答那些疑惑',
      sections: [
        { title: '学习相关', items: ['Q：可以转专业吗？A：大一结束后可申请，成绩排名前 30%。', 'Q：晚自习强制吗？A：大一统一安排晚自习（19:00-21:00）。', 'Q：挂科怎么办？A：开学初有补考，补考不过需重修。', 'Q：英语四级何时报考？A：大一下学期可报名。'] },
        { title: '生活相关', items: ['Q：宿舍可以装饰吗？A：可以，但禁止钉墙、贴墙纸。', 'Q：可以养宠物吗？A：宿舍禁止饲养任何宠物。', 'Q：快递怎么收？A：楼下菜鸟驿站，凭取件码自助取件。', 'Q：停电停水吗？A：每月计划检修会提前通知。'] },
        { title: '其他', items: ['Q：能兼职吗？A：校内勤工助学岗位丰富，时薪 15-20 元。', 'Q：校园卡丢了怎么办？A：APP 一键挂失，食堂窗口补办。', 'Q：可以校外住宿吗？A：原则上不允许，特殊原因需审批。'] }
      ],
      callout: '<strong>没找到答案？</strong>欢迎在底部"提问"按钮发起提问，学长学姐 24h 内为你解答。',
      tags: ['转专业', '晚自习', '四级', '勤工助学']
    },
    {
      key: 'certificate', label: '证书必拿', icon: SVG.certificate,
      color: '#8C8C8C', bg: '#F5F5F5', hint: '大学加分项', badge: '',
      subtitle: '毕业前这些证书，让你简历更亮眼',
      sections: [
        { title: '学历学位类', items: ['毕业证书（修满学分）', '学位证书（绩点 ≥ 2.0 + 论文通过）', '英语四级证书（CET-4）', '英语六级证书（CET-6，建议）'] },
        { title: '专业技能类', items: ['全国计算机等级考试（NCRE 二级必备）', '软件设计师（软考中级）', '华为 / 阿里云认证', 'PMP 项目管理认证'] },
        { title: '综合素质类', items: ['普通话二级乙等以上', '机动车驾驶证（建议大学期间考）', '教师资格证（备选）', '急救员证书'] }
      ],
      callout: '<strong>建议规划：</strong>大一英语四级 + 计算机二级；大二六级 + 专业认证；大三软考 + 实习；大四论文 + 求职。',
      tags: ['四六级', '软考', 'NCRE', '驾驶证']
    },
    {
      key: 'notice', label: '通知公告', icon: SVG.notice,
      color: '#FAAD14', bg: '#FFFBE6', hint: '实时更新', badge: '3',
      subtitle: '重要通知，请及时查看',
      sections: [
        { title: '近期通知', items: ['【2026-08-15】线上缴费通道已开启', '【2026-08-10】宿舍预选系统开放通知', '【2026-08-05】新生军训安排公布', '【2026-07-28】录取通知书寄送进度查询'] },
        { title: '待办事项', items: ['8 月 30 日前：完成线上缴费', '8 月 25 日前：预选宿舍', '9 月 5 日前：完成个人信息填报', '9 月 6 日：到校报到'] },
        { title: '通知渠道', items: ['江软迎新 APP（推荐）', '官方微信公众号"江软青年"', '辅导员班级群', '学校官网公告栏'] }
      ],
      callout: '<strong>订阅提醒：</strong>关注"江软青年"公众号并绑定学号，重要通知将第一时间微信推送。',
      tags: ['缴费', '选宿', '军训', 'APP']
    },
    {
      key: 'group', label: '26级新生群', icon: SVG.group,
      color: '#4A90D9', bg: '#EAF2FB', hint: '扫码进群', badge: 'HOT',
      subtitle: '找到组织，开学不孤单',
      sections: [
        { title: '官方新生群', items: ['2026 级新生总群（QQ）：123456789', '各学院分群（见录取通知书附件）', '各专业群（辅导员开学前邀请）', '各宿舍楼层群（入住后扫码）'] },
        { title: '兴趣社群', items: ['江软电竞联盟', '吉他社 / 街舞社 / 汉服社', '篮球队 / 足球队 / 羽毛球协会', '志愿者协会 / 辩论队'] },
        { title: '互助平台', items: ['二手闲置交易群', '拼车回家群', '考研保研交流群', '实习内推群（大三起）'] }
      ],
      callout: '<strong>防骗提醒：</strong>认准群主为辅导员 / 学长官方账号的群。任何收费、推销请先核实，谨防电信诈骗。',
      tags: ['官方群', '兴趣社', '互助', '防骗']
    }
  ];

  var CAMPUS_DATA = {
    overview: {
      title: '学院概况', subtitle: '办学历史 · 院系设置',
      color: '#4A90D9', bg: '#EAF2FB', icon: SVG.checklist,
      sections: [
        { title: '学校简介', items: ['江西软件职业技术大学是经教育部批准的全日制本科高校', '位于南昌市青山湖区先锋小镇', '占地 1500 余亩，建筑面积 50 万平方米', '在校生 18000 余人，教职工 1200 余人'] },
        { title: '院系设置', items: ['软件工程学院（最大学院）', '人工智能学院', '数字艺术学院', '经济管理学院', '外语学院'] },
        { title: '办学特色', items: ['"校企合作、产教融合"办学模式', '与华为、阿里、腾讯共建实训基地', '先锋软件产业园，校内即可实习', '毕业生就业率连续 5 年 95% 以上'] }
      ],
      callout: '<strong>校训：</strong>学好软件 · 报效祖国。我们相信每一行代码都能改变世界。',
      tags: ['本科高校', '1500亩', '校企合作', '高就业率']
    },
    scenery: {
      title: '校园风光', subtitle: '四季美景 · 打卡胜地',
      color: '#FF7A45', bg: '#FFF7E6', icon: SVG.dining,
      sections: [
        { title: '春日打卡', items: ['樱花大道（3-4 月，全长 800m）', '玉兰园（图书馆前）', '紫藤长廊（艺术楼）'] },
        { title: '夏秋之景', items: ['银杏广场（11 月金黄）', '镜湖荷塘（6-8 月）', '先锋塔日落观景台'] },
        { title: '建筑地标', items: ['图书馆（地标建筑，藏书百万）', '先锋软件塔（校园最高点）', '艺术楼（网红打卡）', '体育馆 + 标准田径场'] }
      ],
      callout: '<strong>摄影贴士：</strong>樱花大道最佳拍摄时间为 3 月中旬清晨 7-8 点，光线柔和，人流较少。',
      tags: ['樱花大道', '银杏广场', '镜湖', '图书馆']
    },
    club: {
      title: '社团活动', subtitle: '百团大战 · 精彩不断',
      color: '#52C41A', bg: '#F0FFF0', icon: SVG.dormitory,
      sections: [
        { title: '学术科技类', items: ['ACM 程序设计协会', '人工智能研习社', '网络安全攻防队', '区块链兴趣小组'] },
        { title: '文化艺术类', items: ['汉服社 / 书法协会', '吉他社 / 摇滚社', '话剧社 / 街舞社', '摄影协会'] },
        { title: '体育竞技类', items: ['篮球 / 足球 / 排球协会', '羽毛球 / 乒乓球 / 网球', '电竞战队（英雄联盟 / 王者）', '武术 / 跆拳道'] },
        { title: '公益服务类', items: ['青年志愿者协会', '爱心社', '辩论队', '广播台'] }
      ],
      callout: '<strong>百团大战：</strong>每年 9 月下旬，所有社团在主干道摆摊招新，建议新生加入 1-2 个社团，丰富课余生活。',
      tags: ['100+社团', '学术科技', '文化艺术', '体育竞技']
    },
    more: {
      title: '更多板块', subtitle: '敬请期待',
      color: '#722ED1', bg: '#F5EEFF', icon: SVG.network,
      sections: [
        { title: '即将上线', items: ['学长学姐说 — 经验分享专栏', '校园地图 — AR 实景导航', '失物招领 — 智能匹配系统', '二手市场 — 校内安全交易'] }
      ],
      callout: '<strong>敬请期待：</strong>更多功能正在开发中，欢迎通过"意见反馈"告诉我们你最想要的功能。',
      tags: ['开发中', '新功能', '敬请期待']
    }
  };

  var NEWS_DATA = [
    { tag: '报到', tagClass: 'tag-blue', text: '2026 级新生报到时间为 9 月 6 日 - 7 日', time: '2小时前',
      detail: '请各位新生按时到校报到。如有特殊情况需延期，请提前联系辅导员办理延期手续，最长可延期 3 天。' },
    { tag: '缴费', tagClass: 'tag-orange', text: '线上缴费通道已开启，截止 8 月 30 日', time: '5小时前',
      detail: '登录迎新系统 → 学费缴费 → 选择支付方式（微信 / 支付宝 / 银行卡）。逾期未缴费将影响宿舍分配。' },
    { tag: '军训', tagClass: 'tag-green', text: '新生军训安排公布，为期 14 天', time: '1天前',
      detail: '9 月 11 日 - 24 日，每天 7:00-11:00、15:00-18:00。教官为现役军人，地点在校田径场。' },
    { tag: '选宿', tagClass: 'tag-purple', text: '宿舍预选系统开放，先到先得', time: '2天前',
      detail: '8 月 20 日 10:00 准时开放，登录系统 → 选择楼栋 → 选择房间 → 选择床位。建议提前网络测速。' }
  ];

  /* ----------------------------------------------------------------------
     2. 渲染：新生必看 10 项卡片
     ---------------------------------------------------------------------- */
  function renderQuickCards() {
    var grid = document.getElementById('quickGrid');
    if (!grid) return;
    var html = '';
    QUICK_CARDS.forEach(function (card, i) {
      var badge = card.badge ? '<span class="quick-badge">' + card.badge + '</span>' : '';
      html +=
        '<button class="quick-card" data-key="' + card.key + '"' +
        ' style="--card-glow: ' + card.bg + '; animation-delay: ' + (i * 60) + 'ms;"' +
        ' aria-label="' + card.label + '">' +
        badge +
        '<span class="quick-icon" style="background:' + card.bg + ';">' + card.icon + '</span>' +
        '<span class="quick-label">' + card.label + '</span>' +
        '<span class="quick-hint">' + card.hint + '</span>' +
        '</button>';
    });
    grid.innerHTML = html;

    // 绑定点击 → 打开 Modal
    grid.querySelectorAll('.quick-card').forEach(function (el) {
      el.addEventListener('click', function () {
        var key = el.getAttribute('data-key');
        var data = QUICK_CARDS.find(function (c) { return c.key === key; });
        if (data) openModal(data);
      });
    });
  }

  /* ----------------------------------------------------------------------
     3. Hero 轮播：自动播放 + 触控滑动 + 箭头 + 圆点
     ---------------------------------------------------------------------- */
  function initHeroCarousel() {
    var carousel = document.getElementById('heroCarousel');
    var track = document.getElementById('heroTrack');
    var dotsWrap = document.getElementById('heroDots');
    var prev = document.getElementById('heroPrev');
    var next = document.getElementById('heroNext');
    if (!carousel || !track) return;

    var slides = track.querySelectorAll('.hero-slide');
    var total = slides.length;
    var current = 0;
    var timer = null;
    var INTERVAL = 5000;

    // 生成圆点
    var dotsHtml = '';
    for (var i = 0; i < total; i++) {
      dotsHtml += '<button class="hero-dot' + (i === 0 ? ' is-active' : '') + '" data-idx="' + i + '" aria-label="第 ' + (i + 1) + ' 张"></button>';
    }
    dotsWrap.innerHTML = dotsHtml;
    var dots = dotsWrap.querySelectorAll('.hero-dot');

    function go(idx) {
      current = (idx + total) % total;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
    }

    function nextSlide() { go(current + 1); }
    function prevSlide() { go(current - 1); }

    function play() {
      stop();
      timer = setInterval(nextSlide, INTERVAL);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    // 箭头
    if (prev) prev.addEventListener('click', function () { prevSlide(); play(); });
    if (next) next.addEventListener('click', function () { nextSlide(); play(); });

    // 圆点
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        go(parseInt(d.getAttribute('data-idx'), 10));
        play();
      });
    });

    // 触控滑动
    var startX = 0, deltaX = 0, dragging = false;
    carousel.addEventListener('touchstart', function (e) {
      stop();
      startX = e.touches[0].clientX;
      deltaX = 0;
      dragging = true;
      track.style.transition = 'none';
    }, { passive: true });

    carousel.addEventListener('touchmove', function (e) {
      if (!dragging) return;
      deltaX = e.touches[0].clientX - startX;
      var offset = -current * 100 + (deltaX / carousel.offsetWidth) * 100;
      track.style.transform = 'translateX(' + offset + '%)';
    }, { passive: true });

    carousel.addEventListener('touchend', function () {
      if (!dragging) return;
      dragging = false;
      track.style.transition = '';
      if (Math.abs(deltaX) > 40) {
        if (deltaX < 0) nextSlide(); else prevSlide();
      } else {
        go(current);
      }
      play();
    });

    // 鼠标拖拽（桌面端）
    var mouseDown = false, mouseStartX = 0;
    carousel.addEventListener('mousedown', function (e) {
      mouseDown = true;
      mouseStartX = e.clientX;
      stop();
      track.style.transition = 'none';
      e.preventDefault();
    });
    carousel.addEventListener('mousemove', function (e) {
      if (!mouseDown) return;
      deltaX = e.clientX - mouseStartX;
      var offset = -current * 100 + (deltaX / carousel.offsetWidth) * 100;
      track.style.transform = 'translateX(' + offset + '%)';
    });
    carousel.addEventListener('mouseup', function () {
      if (!mouseDown) return;
      mouseDown = false;
      track.style.transition = '';
      if (Math.abs(deltaX) > 50) {
        if (deltaX < 0) nextSlide(); else prevSlide();
      } else {
        go(current);
      }
      play();
    });
    carousel.addEventListener('mouseleave', function () {
      if (mouseDown) {
        mouseDown = false;
        track.style.transition = '';
        go(current);
        play();
      }
    });

    // 键盘
    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { prevSlide(); play(); }
      else if (e.key === 'ArrowRight') { nextSlide(); play(); }
    });

    // 可见性变化
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else play();
    });

    // 初始化第一张为 active
    slides[0].classList.add('is-active');
    play();
  }

  /* ----------------------------------------------------------------------
     4. Modal 详情面板
     ---------------------------------------------------------------------- */
  var modalMask = null, modalSheet = null, modalTitle = null, modalSubtitle = null,
    modalIcon = null, modalBody = null, modalClose = null;

  function initModal() {
    modalMask = document.getElementById('modalMask');
    modalSheet = document.getElementById('modalSheet');
    modalTitle = document.getElementById('modalTitle');
    modalSubtitle = document.getElementById('modalSubtitle');
    modalIcon = document.getElementById('modalIcon');
    modalBody = document.getElementById('modalBody');
    modalClose = document.getElementById('modalClose');

    modalClose.addEventListener('click', closeModal);
    modalMask.addEventListener('click', function (e) {
      if (e.target === modalMask) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalMask.classList.contains('is-open')) closeModal();
    });

    // 拖拽关闭（顶部手柄下拉）
    var startY = 0, currentY = 0, dragging = false;
    var handle = modalSheet.querySelector('.modal-handle');
    function onDown(e) {
      // 仅当滚动到顶部时才允许下拉关闭
      if (modalBody.scrollTop > 0) return;
      dragging = true;
      startY = (e.touches ? e.touches[0].clientY : e.clientY);
      currentY = startY;
      modalSheet.style.transition = 'none';
    }
    function onMove(e) {
      if (!dragging) return;
      currentY = (e.touches ? e.touches[0].clientY : e.clientY);
      var delta = currentY - startY;
      if (delta > 0) {
        modalSheet.style.transform = 'translateY(' + delta + 'px)';
      }
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      modalSheet.style.transition = '';
      var delta = currentY - startY;
      if (delta > 100) {
        closeModal();
      } else {
        modalSheet.style.transform = '';
      }
    }
    handle.addEventListener('touchstart', onDown, { passive: true });
    handle.addEventListener('touchmove', onMove, { passive: true });
    handle.addEventListener('touchend', onUp);
    handle.addEventListener('mousedown', onDown);
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }

  function buildModalBody(data) {
    var html = '';
    if (data.sections) {
      data.sections.forEach(function (sec) {
        html += '<div class="modal-section">';
        html += '<h4 class="modal-section-title">' + sec.title + '</h4>';
        sec.items.forEach(function (item) {
          html += '<div class="modal-list-item"><span class="dot"></span><span>' + item + '</span></div>';
        });
        html += '</div>';
      });
    }
    if (data.callout) {
      html += '<div class="modal-callout">' + data.callout + '</div>';
    }
    if (data.tags && data.tags.length) {
      html += '<div class="modal-tags">';
      data.tags.forEach(function (t) {
        html += '<span class="modal-tag">#' + t + '</span>';
      });
      html += '</div>';
    }
    html +=
      '<div class="modal-actions">' +
      '<button class="modal-btn modal-btn-ghost" data-action="share">分享</button>' +
      '<button class="modal-btn modal-btn-primary" data-action="collect">收藏到我的指南</button>' +
      '</div>';
    return html;
  }

  function openModal(data) {
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalIcon.style.background = data.bg;
    modalIcon.innerHTML = data.icon;
    modalBody.innerHTML = buildModalBody(data);
    modalMask.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    modalBody.scrollTop = 0;

    // 绑定按钮
    modalBody.querySelector('[data-action="share"]').addEventListener('click', function () {
      showToast('链接已复制到剪贴板');
    });
    modalBody.querySelector('[data-action="collect"]').addEventListener('click', function () {
      var btn = this;
      btn.textContent = '已收藏 ✓';
      btn.style.background = 'linear-gradient(135deg, #52C41A, #73D13D)';
      showToast('已收藏「' + data.title + '」');
    });
  }

  function closeModal() {
    modalMask.classList.remove('is-open');
    modalSheet.style.transform = '';
    document.body.style.overflow = '';
  }

  /* ----------------------------------------------------------------------
     5. 校园介绍卡片点击
     ---------------------------------------------------------------------- */
  function initCampusCards() {
    var cards = document.querySelectorAll('.campus-card');
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var key = card.getAttribute('data-campus');
        var data = CAMPUS_DATA[key];
        if (data) openModal(data);
        else showToast('该板块正在开发中，敬请期待');
      });
    });
  }

  /* ----------------------------------------------------------------------
     6. 意见反馈
     ---------------------------------------------------------------------- */
  function initFeedback() {
    var fb = document.getElementById('feedbackCard');
    if (!fb) return;
    fb.addEventListener('click', function () {
      openModal({
        title: '意见反馈',
        subtitle: '您的建议是我们前进的动力',
        color: '#1890FF',
        bg: '#E6F7FF',
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1890FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>',
        sections: [
          { title: '反馈类型', items: ['功能建议：希望增加什么新功能', '内容纠错：信息有误或过时', '使用问题：操作不便或卡顿', '其他：任何想告诉我们的'] },
          { title: '反馈渠道', items: ['反馈邮箱：feedback@jru.edu.cn', '官方公众号留言：江软青年', '辅导员面谈预约', '本页底部"提问"按钮即时反馈'] }
        ],
        callout: '<strong>感谢你的反馈！</strong>每一条建议我们都会认真阅读，常见问题会同步至"常见问题"板块。',
        tags: ['功能建议', '内容纠错', '使用问题']
      });
    });
  }

  /* ----------------------------------------------------------------------
     7. 校园快讯点击
     ---------------------------------------------------------------------- */
  function initNews() {
    var items = document.querySelectorAll('.news-item');
    items.forEach(function (item) {
      item.addEventListener('click', function () {
        var idx = parseInt(item.getAttribute('data-news'), 10);
        var news = NEWS_DATA[idx];
        if (!news) return;
        var colorMap = { 'tag-blue': '#4A90D9', 'tag-orange': '#FA8C16', 'tag-green': '#52C41A', 'tag-purple': '#722ED1' };
        var bgMap = { 'tag-blue': '#EAF2FB', 'tag-orange': '#FFF7E6', 'tag-green': '#F0FFF0', 'tag-purple': '#F5EEFF' };
        openModal({
          title: news.tag + '通知',
          subtitle: news.time,
          color: colorMap[news.tagClass] || '#4A90D9',
          bg: bgMap[news.tagClass] || '#EAF2FB',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="' + (colorMap[news.tagClass] || '#4A90D9') + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>',
          sections: [
            { title: '通知内容', items: [news.text] },
            { title: '详细说明', items: [news.detail] }
          ],
          callout: '<strong>温馨提示：</strong>如有疑问，请及时联系辅导员或拨打迎新热线。',
          tags: [news.tag]
        });
      });
    });
  }

  /* ----------------------------------------------------------------------
     8. 底部 Tab 栏
     ---------------------------------------------------------------------- */
  function initTabBar() {
    var tabs = document.querySelectorAll('.tab-item');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-tab');
        if (target === 'ask') {
          showToast('提问功能开发中，敬请期待');
          return;
        }
        if (target === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          tabs.forEach(function (t) { t.classList.remove('active'); });
          tab.classList.add('active');
          return;
        }
        showToast('「' + tab.querySelector('span').textContent + '」板块开发中');
      });
    });
  }

  /* ----------------------------------------------------------------------
     9. 滚动效果：Header 模糊 / 返回顶部
     ---------------------------------------------------------------------- */
  function initScrollEffects() {
    var header = document.querySelector('.app-header');
    var backTop = document.getElementById('backTop');
    var lastY = 0;

    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 8);
      if (backTop) backTop.classList.toggle('is-show', y > 400);
      lastY = y;
    }, { passive: true });

    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // 返回按钮
    var backBtn = document.getElementById('backBtn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        if (window.history.length > 1) window.history.back();
        else showToast('已经是第一页');
      });
    }

    // 通知按钮
    var noticeBtn = document.getElementById('noticeBtn');
    if (noticeBtn) {
      noticeBtn.addEventListener('click', function () {
        showToast('暂无新消息');
        var badge = noticeBtn.querySelector('.badge');
        if (badge) badge.style.display = 'none';
      });
    }
  }

  /* ----------------------------------------------------------------------
     10. 搜索交互
     ---------------------------------------------------------------------- */
  function initSearch() {
    var input = document.getElementById('searchInput');
    if (!input) return;
    var keywords = [];
    QUICK_CARDS.forEach(function (c) {
      keywords.push({ label: c.label, key: c.key, type: 'card' });
      if (c.tags) c.tags.forEach(function (t) { keywords.push({ label: t, key: c.key, type: 'card' }); });
    });
    Object.keys(CAMPUS_DATA).forEach(function (k) {
      keywords.push({ label: CAMPUS_DATA[k].title, key: k, type: 'campus' });
    });

    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var q = input.value.trim().toLowerCase();
      if (!q) return;
      var hit = keywords.find(function (k) { return k.label.toLowerCase().indexOf(q) >= 0; });
      if (hit) {
        if (hit.type === 'card') {
          var card = QUICK_CARDS.find(function (c) { return c.key === hit.key; });
          if (card) { openModal(card); input.blur(); input.value = ''; return; }
        } else if (hit.type === 'campus') {
          var data = CAMPUS_DATA[hit.key];
          if (data) { openModal(data); input.blur(); input.value = ''; return; }
        }
      }
      showToast('未找到"' + q + '"相关内容');
    });
  }

  /* ----------------------------------------------------------------------
     11. 状态栏时钟
     ---------------------------------------------------------------------- */
  function initClock() {
    var el = document.getElementById('statusTime');
    if (!el) return;
    function tick() {
      var d = new Date();
      var h = String(d.getHours()).padStart(2, '0');
      var m = String(d.getMinutes()).padStart(2, '0');
      el.textContent = h + ':' + m;
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ----------------------------------------------------------------------
     12. Toast 提示
     ---------------------------------------------------------------------- */
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-show');
    }, 2000);
  }

  /* ----------------------------------------------------------------------
     13. 桌面端双栏布局
     ---------------------------------------------------------------------- */
  function initDesktopLayout() {
    function applyLayout() {
      var shell = document.getElementById('appShell');
      if (!shell) return;
      var w = window.innerWidth;
      if (w >= 1024) {
        // 避免重复构建
        if (shell.querySelector('.desktop-grid')) return;

        // 收集所有 section
        var sections = Array.from(shell.querySelectorAll('.section'));
        var hero = shell.querySelector('.hero-section');
        var brand = shell.querySelector('.brand-line');

        // 创建容器
        var grid = document.createElement('div');
        grid.className = 'desktop-grid';

        var main = document.createElement('div');
        main.className = 'desktop-main';
        if (brand) main.appendChild(brand);
        if (hero) main.appendChild(hero);
        // 主区放：新生必看、校园介绍、意见反馈
        var keepInMain = ['新生必看', '校园介绍', '意见反馈'];
        sections.forEach(function (s) {
          var title = s.getAttribute('aria-label');
          if (keepInMain.indexOf(title) >= 0) main.appendChild(s);
        });

        var aside = document.createElement('aside');
        aside.className = 'desktop-aside';
        // 侧栏放：校园快讯
        sections.forEach(function (s) {
          var title = s.getAttribute('aria-label');
          if (title === '校园快讯') aside.appendChild(s);
        });
        // 侧栏增加"快速入口"卡片
        var quickEntry = document.createElement('div');
        quickEntry.className = 'section';
        quickEntry.innerHTML =
          '<div class="section-header">' +
            '<div class="section-title-group">' +
              '<span class="section-accent accent-yellow"></span>' +
              '<h3 class="section-title">快速入口</h3>' +
            '</div>' +
          '</div>' +
          '<div style="background:#fff;border-radius:var(--r-lg);box-shadow:var(--shadow-card);padding:14px 16px;display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
            '<button class="modal-btn modal-btn-primary" data-quick="checklist" style="height:38px;font-size:13px;">必备清单</button>' +
            '<button class="modal-btn modal-btn-ghost" data-quick="registration" style="height:38px;font-size:13px;">报到流程</button>' +
            '<button class="modal-btn modal-btn-ghost" data-quick="dormitory" style="height:38px;font-size:13px;">宿舍生活</button>' +
            '<button class="modal-btn modal-btn-ghost" data-quick="faq" style="height:38px;font-size:13px;">常见问题</button>' +
          '</div>';
        aside.appendChild(quickEntry);

        // 底部占位保留
        var spacer = shell.querySelector('.bottom-spacer');

        grid.appendChild(main);
        grid.appendChild(aside);
        shell.insertBefore(grid, spacer);

        // 绑定快速入口
        quickEntry.querySelectorAll('[data-quick]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var key = btn.getAttribute('data-quick');
            var card = QUICK_CARDS.find(function (c) { return c.key === key; });
            if (card) openModal(card);
          });
        });
      } else {
        // 小屏还原（简单刷新）
        var grid = shell.querySelector('.desktop-grid');
        if (!grid) return;
        var main = grid.querySelector('.desktop-main');
        var aside = grid.querySelector('.desktop-aside');
        var brand = main.querySelector('.brand-line');
        var hero = main.querySelector('.hero-section');
        // 把所有 section 还原到 shell
        if (brand) shell.insertBefore(brand, shell.firstChild);
        if (hero) shell.insertBefore(hero, shell.firstChild.nextSibling);
        var allSections = [];
        main.querySelectorAll('.section').forEach(function (s) { allSections.push(s); });
        aside.querySelectorAll('.section').forEach(function (s) { allSections.push(s); });
        // 原顺序：新生必看 → 校园介绍 → 意见反馈 → 校园快讯
        var order = ['新生必看', '校园介绍', '意见反馈', '校园快讯'];
        // 删除快速入口（动态生成的）
        var quickEntry = aside.querySelector('[data-quick]') ? aside.querySelector('[data-quick]').closest('.section') : null;
        if (quickEntry) quickEntry.remove();
        var spacer = shell.querySelector('.bottom-spacer');
        order.forEach(function (title) {
          var s = allSections.find(function (x) { return x.getAttribute('aria-label') === title; });
          if (s) shell.insertBefore(s, spacer);
        });
        grid.remove();
      }
    }

    applyLayout();
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(applyLayout, 200);
    });
  }

  /* ----------------------------------------------------------------------
     14. "全部" 按钮
     ---------------------------------------------------------------------- */
  function initSectionMore() {
    var mores = document.querySelectorAll('.section-more');
    mores.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-target');
        if (target === 'all') {
          showToast('共 10 项内容，已为你全部展示');
        } else if (target === 'campus') {
          showToast('共 3 项内容，左右滑动查看');
        } else if (target === 'news') {
          showToast('更多资讯请关注"江软青年"公众号');
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     15. 阻止双击缩放（移动端）
     ---------------------------------------------------------------------- */
  var lastTouch = 0;
  document.addEventListener('touchend', function (e) {
    var now = Date.now();
    if (now - lastTouch < 300) e.preventDefault();
    lastTouch = now;
  }, { passive: false });

  /* ----------------------------------------------------------------------
     初始化
     ---------------------------------------------------------------------- */
  function init() {
    renderQuickCards();
    initHeroCarousel();
    initModal();
    initCampusCards();
    initFeedback();
    initNews();
    initTabBar();
    initScrollEffects();
    initSearch();
    initClock();
    initSectionMore();
    initDesktopLayout();

    // 欢迎提示
    setTimeout(function () {
      showToast('欢迎来到江软新生指南 👋');
    }, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
