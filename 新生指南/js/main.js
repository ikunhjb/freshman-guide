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
    group: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
    club: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F5222D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/><path d="M12 13l2 2 4-4"/></svg>'
  };

  var QUICK_CARDS = [
    {
      key: 'checklist', label: '必备清单', icon: SVG.checklist,
      color: '#4A90D9', bg: '#EAF2FB', hint: '入学不慌', badge: '',
      subtitle: '入学前请逐一核对，确保万无一失',
      sections: [
        { title: '证件材料', items: ['新生录取通知书、准考证（如遗失可到招办开遗失证明）', '本人身份证及复印件（多份）', '学籍档案材料', '团员证及团组织关系资料（保存电子版）', '红蓝证件照1寸和2寸（保存电子版）', '户口簿及复印件（多份）', '需要办理助学贷款或申请助学金的请带好相关资料'] },
        { title: '日用品', items: ['开学不是搬家，很多东西学校附近都可以买，校内有两个超市', '能不寄东西就不寄，开学快递站东西很多，大热天翻东西很辛苦'] },
        { title: '私人用品', items: ['行李箱可以买大一点', '防晒霜（军训时候使用）', '学校会备军训鞋子，建议买一双舒适的鞋垫', '充电宝和插线板（宿舍使用）', '台灯和床前灯（宿舍关灯时使用）', '床帘（保护隐私）', '手持电风扇，建议买可夹在床上的风扇'] },
        { title: '床上用品', items: ['宿舍七件套床品可以找学长购买，学长送货到枕边'] }
      ],
      tags: ['证件类', '日用品', '私人用品', '床品']
    },
    {
      key: 'dormitory', label: '宿舍生活', icon: SVG.dormitory,
      color: '#52C41A', bg: '#F0FFF0', hint: '4-6 人间', badge: '',
      subtitle: '你的第二个家，从这里开始美好校园生活',
      sections: [
        { title: '宿舍环境', items: ['<img src="images/dorm-1.jpg" alt="宿舍卫生间" style="width:100%;border-radius:8px;margin-bottom:8px;" onerror="this.style.display=\'none\'"><img src="images/dorm-2.jpg" alt="宿舍内部" style="width:100%;border-radius:8px;margin-bottom:8px;" onerror="this.style.display=\'none\'"><img src="images/dorm-3.jpg" alt="上床下桌" style="width:100%;border-radius:8px;margin-bottom:8px;" onerror="this.style.display=\'none\'"><img src="images/dorm-4.jpg" alt="洗漱区" style="width:100%;border-radius:8px;" onerror="this.style.display=\'none\'">'] },
        { title: '宿舍配置', items: ['标准 4-6 人间，上床下桌', '床的尺寸：2m × 0.9m', '独立卫浴 + 阳台', '空调、热水器、洗衣机（楼层公用）', '24h 不断电，11:30 熄大灯（保留插座）'] }
      ],
      tags: ['4-6人间', '独立卫浴', '空调热水', '不断电']
    },
    {
      key: 'transport', label: '交通出行', icon: SVG.transport,
      color: '#FA8C16', bg: '#FFF7E6', hint: '多方式可达', badge: '',
      subtitle: '南昌昌北 · 江西软件职业技术大学',
      sections: [
        { title: '南昌校区交通出行', items: ['学校比较偏，有时候坐车可以选择去永修站坐车会比去南昌西近', '一般出行选择136（在北门10元，时间较短）', '143（在南门先锋小镇2元，时间较长）一个小时多', '北门黑车多，公交出行支付用的是洪城一卡通', '地铁出行支付用的是鹭鹭行'] },
        { title: '井冈山校区交通出行', images: ['images/jinggangshan-map-1.png', 'images/jinggangshan-map-2.png'] }
      ],
      tags: ['接站', '自驾', '地铁公交', '校车']
    },
    {
      key: 'network', label: '校园卡科普', icon: SVG.network,
      color: '#722ED1', bg: '#F5EEFF', hint: '别被忽悠', badge: 'NEW',
      subtitle: '理清校园卡、电话卡、校园网的关系，帮你少走弯路',
      sections: [
        { title: '校园卡 vs 电话卡', items: ['校园一卡通：刷食堂、进出图书馆、考试身份验证，现在吃饭也可用微信/支付宝扫码', '电话卡（校园套餐卡）：三大运营商推出的学生优惠手机卡，有手机号，能打电话上网，套餐比普通卡更划算'] },
        { title: '电话卡包含什么？校园网是什么？', items: ['月租三十几元，流量约500-660G（全国通用+江西省内），通话100-200分钟', '最关键：包含校园网使用权', '校园网：用于看网课、下载PPT、查文献、登录教务系统、选课等学习服务', '江软办理率超过90%，学长自己都办了'] },
        { title: '三家运营商怎么选？', items: ['移动、联通、电信套餐内容和月租基本一致，选择哪家主要看个人偏好'] },
        { title: '到底要不要办？', items: ['有流量和校园网需求 → 推荐办理，性价比确实高', '对流量和校园网没需求（如已有足够国内流量）→ 不办'] },
        { title: '找谁办？建议找学长学姐', items: ['不建议去营业厅：营业员只负责卖卡，办完后无交集', '推荐找学长学姐：得到对学校非常了解的前辈，耐心解答各种问题，相当于多了一个"校园老登"全程带路', '提醒：确认对方是本校在读学生，避免被骗'] },
        { title: '不办卡就不回答问题了？', items: ['办卡是学长兼职赚点小钱，平时也可以找学长学姐聊天，都会耐心回复，不会因为不办卡就不回复'] },
        { title: '最后说几句真心话', items: ['东西本身没有错，错的是有些销售路子走歪了', '希望这篇科普能帮你少走弯路，理性选择不被忽悠'] }
      ],
      image: 'images/campus-card.png',
      imageText: '按需办理有需要可联系学长',
      tags: ['校园卡', '电话卡', '校园网', '运营商']
    },
    {
      key: 'dining', label: '餐饮美食', icon: SVG.dining,
      color: '#EB2F96', bg: '#FFF0F6', hint: '美食丰富', badge: '',
      subtitle: '舌尖上的江软，总有一款适合你',
      sections: [
        { title: '一食堂', items: ['谢宝林烤肉拌饭', '兰州拉面（特正宗）', '麻辣香锅', '牧场能量（冰淇淋好吃）'] },
        { title: '美食街', items: ['功夫烧菜', '蜜雪冰城', '阿贵锅贴', '兰州拉面（孜然牛肉面）'] },
        { title: '二食堂', items: ['二食堂二楼鸡公煲', '上海大馄饨', '黄门鸡米饭旁边的广东肠粉', '曹氏鸭脖', '粉面馆（武汉热干面）', '快乐番薯（手抓饼，番薯好吃）', '千禧炸串', '抚州炒粉'] },
        { title: '庙街（暂未开放）', items: ['张亮麻辣烫', '塔斯汀', '肠粉'] },
        { title: '奶茶饮品', items: ['古茗', '茶百道', '快乐番薯', '瑞幸', '牧场能量', '蜜雪冰城'] },
        { title: '校内设施', items: ['超市：五个', '水果店：三个（两家暂未开）', '健身房：一个', '台球厅：两个', '水果捞：瓜果萌，女生E区楼下水果店', '理发店：三家（女寝楼下那家还行）', '美甲店：兔乐芙', '干洗店：一个'] },
        { title: '运动场所', items: ['三个篮球场', '足球场', '排球场', '羽球馆', '一个大操场'] },
        { title: '其他美食', items: ['不知名火锅、正新鸡排', '重庆小面、兰州拉面', '炒菜馆好几个', '自选餐厅', '喜姐炸串、烧烤摊', '花甲粉、猪脚饭', '小吃街：章鱼小丸子、冰粉等', '二食堂门口有小吃街'] },
        { title: '南昌食堂实拍', images: ['images/0bf9ec645ac9f111e322d427974cf650.jpg', 'images/265e98dcfdcd78ef31de7bb226bf8cf0.jpg', 'images/26befb678c3b8f35c500700c39a7508a.jpg', 'images/287893885cdfe3e731fd8da328353940.jpg', 'images/2ce09ed139beeca346822ccfe89f9ff1.jpg', 'images/370f9b583408023dd08b39565973e5fe.jpg', 'images/393bb393d19a0527f6ffe0d5fd7486be.jpg', 'images/509826bcd6a794343ab9944d3d2f4859.jpg', 'images/643847415a4b0e5e61be682658a1091d.jpg', 'images/952705ced99649592cd3e067ea7ce655.jpg', 'images/9a8b2100f66ef4a8da9b920a492090ac.jpg', 'images/a7b13be209309c4b94b1deae452a0315.jpg', 'images/b301a036e5e81c749d125c68bc96f58a.jpg', 'images/dbbc695c67d37d5a588670675ee83ed6.jpg', 'images/e6ea519947263181e9909264c4a18984.jpg', 'images/f135aa883c1fbacf6e378b132dbf5cd3.jpg', 'images/f333b922d1b9d74b61a883c03a167b51.jpg', 'images/fe74c3bac0b7aff809f8df278b39d538.jpg', 'images/ffe3406f8123190f9d6e74341f3f0ac2.jpg'] }
      ],
      tags: ['美食丰富', '奶茶众多', '设施齐全', '两个食堂']
    },
    {
      key: 'military', label: '军训须知', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D32F2F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      color: '#D32F2F', bg: '#FFEBEE', hint: '必备物品', badge: '',
      subtitle: '军训是大学的第一课，做好准备迎接挑战',
      sections: [
        { title: '洗漱用品', items: ['脸盆、水桶', '牙刷、牙膏、漱口杯', '毛巾、拖鞋', '洗发水、沐浴露', '指甲剪、洗面奶'] },
        { title: '常规用品', items: ['个人衣物、口罩', '水杯、衣架、撑衣杆', '卫生纸、雨伞', '洗衣液、衣物夹子', '军训用鞋垫'] },
        { title: '整理内务', items: ['抹布（可一人一块）', '刷子、洗洁精'] },
        { title: '集体物品', items: ['拖把、扫把', '垃圾袋、台灯', '排插'] },
        { title: '空调', items: ['空调有押金，室友平摊', '需室友来齐后统一去学生服务中心办理手续'] },
        { title: '床上用品', items: ['可自愿购买学校军训大礼包（价格见录取通知书）', '内含：盖絮1床、垫絮1床、床单1床、被套1床', '枕芯1个、枕套1个、凉席1床、蚊帐1床', '军训需购买：腰带1条、迷彩解放鞋1双'] },
        { title: '安全物品', items: ['学校宿舍配备锁和钥匙，可买小锁锁贵重物品', '防晒霜（防晒指数要高，每两小时补涂一次）', '可选择防水防晒霜和防晒喷雾（方便补涂）', '晒后修复：芦荟胶、镇定肌肤、补水保湿'] },
        { title: '军训后提示', items: ['国庆时带好过冬被子，或入冬由家里邮寄', '严禁使用卷发棒、热水壶、小电饭锅等大功率电器', '吹风机每层楼厕所旁有，或自行购买不超过800W', '宿舍有饮用水热水器'] }
      ],
      tags: ['必备物品', '内务整理', '安全防护', '宿舍规定']
    },
    {
      key: 'scholarship', label: '奖助学金', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#52C41A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
      color: '#52C41A', bg: '#F0FFF0', hint: '最高8000元', badge: '',
      subtitle: '构建「奖、助、贷、勤、减、免、补」完整资助体系',
      sections: [
        { title: '国家级奖学金（大二及以上可申请）', items: ['国家奖学金：8000元/年，德智体美劳顶尖、成绩专业前列、竞赛/综合表现突出，名额极少含金量最高', '国家励志奖学金：5000元/年，家庭经济困难+成绩优良，无挂科，班级综合测评靠前', '国家助学金：分三档（一等4400元、二等3300元、三等2200元），纯帮扶不用成绩顶尖，全年级均可申报'] },
        { title: '校内校级奖学金', items: ['先锋奖学金：8000元/年，校内最高，对标国奖，兼顾学习、竞赛、学生工作、志愿活动', '学业奖学金：一等1200、二等1000、三等800元/年，无挂科，成绩班级前50%', '新生专项奖学金：①高分新生奖1000元；②专升本3000元；③区块链特色专业专升本10000元', '集团专项资助：十一工程奖学金、先锋集团助学金，500-5000元不等'] },
        { title: '困难学生兜底资助', items: ['学费减免：全额/半额减免，面向建档立卡、重度残疾、特困家庭', '临时困难补助：突发疾病、家庭变故、自然灾害可随时申请', '校内助学金：500元/年，补充帮扶一般困难学生', '生源地信用助学贷款：每年最高20000元，在校期间免息', '绿色通道：新生没钱交学费可先入学，暂缓缴费'] },
        { title: '配套扶持政策', items: ['勤工助学岗位：图书馆、行政办公室、校园服务岗，按月发放薪资', '应征入伍学费补偿：参军学生全额补偿学费，退役复学享受助学金加分、专升本加分', '竞赛创业奖励：蓝桥杯、无人机、互联网+等获奖发放现金奖励，在校创业可申领补贴'] }
      ],
      tags: ['国家奖学金', '校内奖学金', '困难资助', '勤工助学']
    },
    {
      key: 'faq', label: '常见问题', icon: SVG.faq,
      color: '#52C41A', bg: '#F0FFF0', hint: '学长答疑', badge: '',
      subtitle: '学长学姐帮你解答那些疑惑',
      sections: [
        { title: '考生问答', images: ['images/faq-qna.jpg'] },
        { title: '学长答疑', items: ['扫码添加微信，学长免费解答疑惑', '宿舍选择、校园卡办理、交通出行等问题', '新生报到流程、军训注意事项'] }
      ],
      image: 'images/qr-code.png',
      imageText: '扫码添加学长',
      tags: ['考生问答', '学长答疑', '二维码']
    },
    {
      key: 'map', label: '校园地图', icon: SVG.dormitory,
      color: '#13C2C2', bg: '#E6FFFB', hint: '导航指引', badge: '',
      subtitle: '快速了解校园布局，轻松找到目的地',
      sections: [
        { title: '南昌校区导览图', images: ['images/nanchang-campus-map.jpg'] },
        { title: '井冈山校区导览图', images: ['images/jinggangshan-campus-map.jpg'] }
      ],
      tags: ['南昌校区', '井冈山校区', '导览图']
    },
    {
      key: 'group', label: '26级新生群', icon: SVG.group,
      color: '#4A90D9', bg: '#EAF2FB', hint: '扫码进群', badge: 'HOT',
      subtitle: '找到组织，开学不孤单',
      sections: [],
      image: 'images/qr-code.png',
      imageText: '扫码加入新生群',
      tags: ['新生群', '二维码', '扫码进群']
    }
  ];

  var CAMPUS_DATA = {
    overview: {
      title: '学院概况', subtitle: '办学历史 · 院系设置',
      color: '#4A90D9', bg: '#EAF2FB', icon: SVG.checklist,
      sections: [
        { title: '学校简介', items: ['学校全称：江西软件职业技术大学', '英文名：Jiangxi University of Software Professional Technology（JUSPT）', '院校代码：13776', '创办时间：2003年', '办学性质：民办全日制职业本科高校', '主管部门：江西省教育厅', '校长：庄力可', '党委书记：饶勇', '校训：创业创新、知识管理', '校歌：《先锋之歌》'] },
        { title: '学校地位', items: ['全国第一所软件职业技术大学', '由国家软件百强企业先锋软件股份有限公司创办', '全国35所示范性软件职业技术学院之一'] },
        { title: '历史沿革', items: ['2003年：创办江西先锋软件职业技术学院', '2005年：获"国家软件人才国际培训（南昌）基地"称号', '2009年：获"江西省高技能人才培养示范基地"称号', '2014年：获"江西省电子商务示范基地"称号', '2017年：获"国家级科技企业孵化器"等称号', '2018年12月：升格为本科高校', '2019年5月：更名为江西软件职业技术大学', '2022年6月：获批学士学位授予单位', '2023年：新增5个本科专业', '2024年7月：教育部批复成立井冈山校区'] },
        { title: '校区信息', items: ['南昌校区：南昌市湾里区罗亭镇罗亭大道89号', '井冈山校区：吉安市井冈山红星街办红军大道88号', '井冈山校区2024年正式成立，占地1000亩', '两校区合计占地1960亩，建筑面积65万平方米'] },
        { title: '办学规模', items: ['全日制在校生：19885人（截至2025年1月）', '专任教师：1192人', '硕士及以上学位教师占53%', '高级专业技术职务教师占31%', '双师型教师占55%'] },
        { title: '院系设置', items: ['区块链学院', '软件工程学院', '网络工程学院', '电子信息学院', '经济管理学院', 'VR与艺术学院', '新媒体学院', '智能科技学院', '人工智能学院', '体育与人文学院', '井冈山数字经济产业学院', '国际教育院', '退役军人教育学院', '创新创业学院', '继续教育学院', '马克思主义学院', '公共教学部'] },
        { title: '本科专业（22个）', items: ['信息技术类：软件工程技术、网络工程技术、信息安全与管理、云计算技术、大数据工程技术、人工智能工程技术、区块链技术、虚拟现实技术、物联网工程技术、现代通信工程、导航工程技术', '智能制造类：智能控制技术、智能制造工程技术、具身智能工程技术', '经管商科类：电子商务、大数据与会计、大数据与审计、金融科技应用、网络与新媒体', '艺术传媒类：数字媒体艺术、环境艺术设计、影视编导、游戏创意设计、产品设计', '其他：应用英语'] },
        { title: '专科专业（21个）', items: ['虚拟现实技术应用、动漫制作技术、环境艺术设计', '电子竞技运动与管理、大数据与会计、电子商务', '区块链技术应用、大数据技术、云计算技术应用', '计算机网络技术、信息安全技术应用、数字媒体技术', '软件技术、跨境电子商务、人工智能技术应用', '无人机应用技术、工业机器人技术、工业软件开发技术', '机电一体化技术等'] },
        { title: '办学特色与荣誉', items: ['全国首批本科层次职业教育高校', '全国示范性软件职业技术学院', '国家软件人才国际培训（南昌）基地', '江西省高技能人才培养示范基地', '江西省现代学徒制试点单位', '国家级科技企业孵化器', '江西省电子商务示范基地', '江西省版权示范基地', '博士后科研工作站', '2024年学生竞赛获奖1180项', '电竞队WUCG世界赛三连冠（2019-2021）'] },
        { title: '科研平台', items: ['移动互联网APP技术协同创新中心', '南昌先锋军民融合创新基地', '区块链技术与应用研发中心'] },
        { title: '师资力量', items: ['5个省级职业院校教师教学创新团队', '3个省级名师工作室', '多位教师获国务院政府特殊津贴', '全国教育系统劳动模范', '江西省中青年学科带头人'] },
        { title: '校企合作', items: ['蚂蚁集团（蚂蚁区块链大学落户）', '中国移动', '中节能太阳能公司', '北斗科工', '江西日报传媒集团', '江西裕民银行'] },
        { title: '国际交流', items: ['韩国全州大学、韩国湖南大学', '日本京都情报大学院大学', '美国圣何塞大学、美国威廉杰赛普大学', '英国北安普顿大学', '新西兰马努卡理工学院', '招收16个国家和地区留学生'] },
        { title: '图书馆', items: ['总建筑面积32575.96平方米', '阅览座位5300多个', '每周开放101.5小时', '馆藏纸质图书147万册', '电子图书折合106万册', '知网4个数据库及超星电子图书'] },
        { title: '2026年招生', items: ['继续开展专升本招生', '招生对象：江西省普通全日制高职应届毕业生', '符合条件的退役大学生士兵'] }
      ],
      tags: ['本科高校', '1960亩', '双校区', '职业本科']
    },
    scenery: {
      title: '校园风光', subtitle: '四季美景 · 打卡胜地',
      color: '#FF7A45', bg: '#FFF7E6', icon: SVG.dining,
      sections: [
        { title: '校园全景', images: ['images/scenery-1.jpg', 'images/scenery-2.jpg', 'images/scenery-3.jpg', 'images/scenery-4.jpg', 'images/scenery-5.jpg', 'images/scenery-6.jpg', 'images/scenery-7.jpg', 'images/scenery-8.jpg', 'images/scenery-9.jpg'] },
        { title: '校园夜景', images: ['images/scenery-night-1.jpg', 'images/scenery-night-2.jpg', 'images/scenery-night-3.jpg', 'images/scenery-night-4.jpg', 'images/scenery-night-5.jpg', 'images/scenery-night-6.jpg'] }
      ],
      tags: ['校园美景', '夜景', '打卡胜地']
    },
    club: {
      title: '社团活动', subtitle: '百团大战 · 精彩不断',
      color: '#52C41A', bg: '#F0FFF0', icon: SVG.dormitory,
      sections: [
        { title: '文艺类', items: ['音乐协会', '街舞社', '动漫社', '汉服社', '书法协会', '美术协会', '说唱社', '脱口秀协会', '影视后期协会', '文学社', '剪纸协会', '读者协会', '摄影协会（影客协会）', 'AX设计协会'] },
        { title: '体育类', items: ['篮球协会', '羽毛球协会', '乒乓球社', '足球社', '排球协会', '网球社', '台球协会', '瑜伽协会', '健身协会', '骑行社', '太极社', '田径社', '滑板社', '轮滑社', '跆拳道社', '散打社', '裁判协会'] },
        { title: '学术科技类', items: ['计算机协会', '智能科技协会', '成道无人机协会', '扬赋人工智能协会', '科技与创造', '创新创业协会', '沙盘社', '外国语协会', '演讲与辩论协会', '心理健康协会'] },
        { title: '兴趣娱乐类', items: ['自媒体协会', '棋社', '剧本社', '户外运动协会', '手游活动社', '电竞社', '多肉协会', '初心社', '校友服务社', '新闻社'] }
      ],
      tags: ['文艺', '体育', '科技', '兴趣']
    }
  };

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

    // 点击 Hero 幻灯片 → 打开大图查看器
    // 通过对比 touchstart/touchend（或 mousedown/mouseup）的位移判断是"点击"还是"滑动"
    var touchMoved = false;
    var touchStartX = 0, touchStartY = 0;

    carousel.addEventListener('touchstart', function (e) {
      touchMoved = false;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    carousel.addEventListener('touchmove', function (e) {
      var dx = e.touches[0].clientX - touchStartX;
      var dy = e.touches[0].clientY - touchStartY;
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) touchMoved = true;
    }, { passive: true });

    carousel.addEventListener('touchend', function () {
      if (touchMoved) return; // 滑动则不触发点击
      var slide = slides[current];
      if (slide) openLightbox(slide);
    });

    // 桌面端：仅当鼠标没有拖动时才算点击
    var mouseDidDrag = false;
    carousel.addEventListener('mousedown', function () { mouseDidDrag = false; });
    carousel.addEventListener('mousemove', function (e) {
      if (mouseDown && Math.abs(e.clientX - mouseStartX) > 5) mouseDidDrag = true;
    });
    carousel.addEventListener('click', function (e) {
      // 忽略点击左右箭头/圆点
      if (e.target.closest('.hero-arrow') || e.target.closest('.hero-dot')) return;
      if (mouseDidDrag) return;
      var slide = slides[current];
      if (slide) openLightbox(slide);
    });
  }

  /* ----------------------------------------------------------------------
     3.5 图片查看器（Lightbox）
     ---------------------------------------------------------------------- */
  var lightbox = null, lightboxImg = null, lightboxCaption = null, lightboxClose = null;

  function initLightbox() {
    lightbox = document.getElementById('lightbox');
    lightboxImg = document.getElementById('lightboxImg');
    lightboxCaption = document.getElementById('lightboxCaption');
    lightboxClose = document.getElementById('lightboxClose');
    if (!lightbox || !lightboxClose) return;

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      // 点击图片以外的暗区也关闭
      if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  }

  function openLightbox(slide) {
    if (!lightbox || !slide) return;
    lightboxImg.src = 'images/qr-code.png';
    lightboxCaption.textContent = '扫码添加IKUN学长微信，新生不迷路';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // 延迟清空 src，避免关闭动画闪烁
    setTimeout(function () { if (lightboxImg) lightboxImg.src = ''; }, 300);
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
        if (sec.items) {
          sec.items.forEach(function (item) {
            html += '<div class="modal-list-item"><span class="dot"></span><span>' + item + '</span></div>';
          });
        }
        if (sec.images) {
          sec.images.forEach(function (img) {
            html += '<img src="' + img + '" alt="" class="modal-content-image" style="margin-top: 12px;" onerror="this.style.display=\'none\'">';
          });
        }
        html += '</div>';
      });
    }
    if (data.image) {
      html += '<div class="modal-image-block">';
      if (data.imageText) {
        html += '<p class="modal-image-text">' + data.imageText + '</p>';
      }
      html += '<img src="' + data.image + '" alt="" class="modal-content-image" onerror="this.style.display=\'none\'">';
      html += '</div>';
    }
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
  }

  function closeModal() {
    modalMask.classList.remove('is-open');
    modalSheet.style.transform = '';
    document.body.style.overflow = '';
  }

  /* ----------------------------------------------------------------------
     5. 校园介绍卡片点击 & 拖拽滚动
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

    var scroll = document.getElementById('campusScroll');
    if (!scroll) return;
    var isDown = false, startX = 0, scrollLeft = 0;

    scroll.addEventListener('mousedown', function (e) {
      isDown = true;
      startX = e.pageX - scroll.offsetLeft;
      scrollLeft = scroll.scrollLeft;
      scroll.style.cursor = 'grabbing';
    });
    scroll.addEventListener('mouseleave', function () {
      isDown = false;
      scroll.style.cursor = '';
    });
    scroll.addEventListener('mouseup', function () {
      isDown = false;
      scroll.style.cursor = '';
    });
    scroll.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - scroll.offsetLeft;
      var walk = (x - startX) * 1.5;
      scroll.scrollLeft = scrollLeft - walk;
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
        title: '添加IKUN学长',
        subtitle: '扫码添加微信，新生不迷路',
        color: '#07C160',
        bg: '#E6FFED',
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#07C160" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>',
        sections: [
          { title: '扫一扫添加', items: ['<img src="images/qr-code.png" alt="微信二维码" style="width:100%;max-width:280px;display:block;margin:0 auto;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,0.1);" onerror="this.style.display=\'none\';">'] }
        ],
        tags: ['微信', '学长', '新生答疑']
      });
    });
  }

  /* ----------------------------------------------------------------------
     8. 滚动效果：返回顶部
     ---------------------------------------------------------------------- */
  function initScrollEffects() {
    var backTop = document.getElementById('backTop');

    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (backTop) backTop.classList.toggle('is-show', y > 400);
    }, { passive: true });

    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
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

        // 底部占位保留
        var spacer = shell.querySelector('.bottom-spacer');

        grid.appendChild(main);
        grid.appendChild(aside);
        shell.insertBefore(grid, spacer);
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
        // 原顺序：新生必看 → 校园介绍 → 意见反馈
        var order = ['新生必看', '校园介绍', '意见反馈'];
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
    initLightbox();
    initModal();
    initCampusCards();
    initFeedback();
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
