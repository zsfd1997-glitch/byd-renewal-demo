// ========== 9 类客户场景 ==========
export const sceneData = {
  s1: {
    tag: '认知建立', title: 'S1', pillClass: 'pill-info', subtitle: 'S1 · 新车主 · 健康期',
    days: 76, expireDate: '2026-07-25', progress: 18, urgency: 'low',
    amount: 4106, insurer: '平安产险', uploaded: true, identity: 'new',
    progressLabel: '保单期内', healthTag: '保单管理', healthTagClass: 'pill-info',
    fullDesc: '客户首次续保，对续保流程不熟悉，距到期较远无紧迫感',
    decisions: ['用科普 + 权益预览建立信任', '不主动催拉群', '红点不显示'],
    data: 'Q3 65.72% 愿传 / Q5 48.57% 看重权益'
  },
  s2: {
    tag: '认知建立', title: 'S2', pillClass: 'pill-info', subtitle: 'S2 · 老车主同店 · 健康期',
    days: 76, expireDate: '2026-07-25', progress: 18, urgency: 'low',
    amount: 4106, insurer: '平安产险', uploaded: true, identity: 'old',
    progressLabel: '保单期内', healthTag: '保单管理', healthTagClass: 'pill-info',
    fullDesc: '老客户续保意愿高，距到期较远，重在维系',
    decisions: ['一键沿用上年方案', '权益预览', '不打扰'],
    data: 'Q4 62.86% 接受管家群方案'
  },
  s3: {
    tag: '认知建立', title: 'S3', pillClass: 'pill-info', subtitle: 'S3 · 老车主新转续 · 健康期',
    days: 80, expireDate: '2026-07-29', progress: 16, urgency: 'low',
    amount: 4280, insurer: '人保财险', uploaded: true, identity: 'new_old',
    progressLabel: '保单期内', healthTag: '保单管理', healthTagClass: 'pill-info',
    fullDesc: '去年外渠续保，今年想回本店——核心场景',
    decisions: ['店端权益对比', '顾问名片', '建立信任后引导拉群'],
    data: 'Q5 48.57% 权益是关键召回因子'
  },
  s4: {
    tag: '决策辅助', title: 'S4', pillClass: 'pill-warning', subtitle: 'S4 · 新车主 · 关注期',
    days: 22, expireDate: '2026-06-01', progress: 60, urgency: 'mid',
    amount: 4106, insurer: '平安产险', uploaded: true, identity: 'new',
    progressLabel: '及时续保', healthTag: '续保更新', healthTagClass: 'pill-warning',
    fullDesc: '首次续保进入决策期，需要科普 + 拉群帮助决策',
    decisions: ['险种科普', '权益清单', '主推拉群'],
    data: 'Q4 62.86% / Q6 37.14% 顾问咨询第 1'
  },
  s5: {
    tag: '决策辅助', title: 'S5 ⭐', pillClass: 'pill-warning', subtitle: 'S5 · 老车主同店 · 关注期 ⭐',
    days: 22, expireDate: '2026-06-01', progress: 60, urgency: 'mid',
    amount: 4106, insurer: '平安产险', uploaded: true, identity: 'old',
    progressLabel: '及时续保', healthTag: '续保更新', healthTagClass: 'pill-warning',
    fullDesc: '续保业务最大客群——已熟悉本店，进入决策期',
    decisions: ['一键沿用 + 权益清单', '主推拉群', '橙色高亮'],
    data: 'Q4 62.86% 接受管家群方案'
  },
  s6: {
    tag: '决策辅助', title: 'S6', pillClass: 'pill-warning', subtitle: 'S6 · 老车主新转续 · 关注期',
    days: 25, expireDate: '2026-06-04', progress: 58, urgency: 'mid',
    amount: 4280, insurer: '人保财险', uploaded: true, identity: 'new_old',
    progressLabel: '及时续保', healthTag: '续保更新', healthTagClass: 'pill-warning',
    fullDesc: '回流意向客户进入决策期——召回关键时点',
    decisions: ['店端 vs 外渠对比', '顾问名片重点突出', '权益作为转化武器'],
    data: 'Q5 42.86% 看重顾问 / Q5 48.57% 看重权益'
  },
  s7: {
    tag: '临门转化', title: 'S7', pillClass: 'pill-danger', subtitle: 'S7 · 新车主 · 临期',
    days: 5, expireDate: '2026-05-15', progress: 92, urgency: 'high',
    amount: 4106, insurer: '平安产险', uploaded: true, identity: 'new',
    progressLabel: '临期警告', healthTag: '紧急续保', healthTagClass: 'pill-danger',
    fullDesc: '新车主临期，必须紧急介入避免脱保',
    decisions: ['红色警示', '顾问主动联系', '一键沿用降低决策门槛'],
    data: 'Q6 17.14% 临期强提醒需求'
  },
  s8: {
    tag: '临门转化', title: 'S8', pillClass: 'pill-danger', subtitle: 'S8 · 老车主同店 · 临期',
    days: 5, expireDate: '2026-05-15', progress: 92, urgency: 'high',
    amount: 4106, insurer: '平安产险', uploaded: true, identity: 'old',
    progressLabel: '临期警告', healthTag: '紧急续保', healthTagClass: 'pill-danger',
    fullDesc: '老客户临期未续——本店续保最后机会',
    decisions: ['顾问已主动联系', '一键沿用方案', '红点闪烁'],
    data: 'Q6 17.14% 临期强提醒需求'
  },
  s9: {
    tag: '临门转化', title: 'S9', pillClass: 'pill-danger', subtitle: 'S9 · 老车主新转续 · 已脱保',
    days: -3, expireDate: '2026-05-07', progress: 100, urgency: 'critical',
    amount: 4280, insurer: '人保财险', uploaded: true, identity: 'new_old',
    progressLabel: '已脱保', healthTag: '已脱保', healthTagClass: 'pill-danger',
    fullDesc: '已脱保 3 天——补救场景',
    decisions: ['防脱保科普', '紧急召回', '兜底方案'],
    data: '客户回流第二机会'
  },
  empty: {
    tag: '隐私底线', title: '未上传', pillClass: 'pill-neutral', subtitle: '未自上传 · 仅红点引导',
    days: 22, expireDate: '2026-06-01', progress: 60, urgency: 'mid',
    amount: 0, insurer: '', uploaded: false, identity: 'old',
    progressLabel: '上传保单', healthTag: '保单上传', healthTagClass: 'pill-neutral',
    fullDesc: '5.9 决策的合规底线——客户未自上传时只能展示红点引导',
    decisions: ['不展店端保单明细', '只引导上传', '解锁更多服务'],
    data: '《个人信息保护法》第 13 条合规'
  }
};

// ========== 续保权益清单 ==========
export const benefits = [
  { icon: 'wash', name: '5 次免费洗车', value: '¥150', desc: '本店专享', condition: '续保后 12 个月有效' },
  { icon: 'wrench', name: '1 次免费保养', value: '¥500', desc: '小保养 · 含工时材料', condition: '续保后 6 个月内使用' },
  { icon: 'car', name: '30 天代步车', value: '¥600', desc: '事故维修期间', condition: '凭维修工单领取' },
  { icon: 'warn', name: '出险绿色通道', value: '专享', desc: '优先响应优先定损', condition: '本店续保客户专享' },
  { icon: 'bolt', name: '免费道路救援', value: '不限', desc: '7×24 小时', condition: '本市免费 · 跨市优惠' },
  { icon: 'gift', name: '生日权益包', value: '¥200', desc: '车主生日月专享', condition: '保养券 + 礼品' }
];

// ========== 续保科普文章 ==========
export const articles = [
  {
    id: 1, icon: 'shield_filled', title: '什么时候开始续保最合适？', category: '续保时间',
    summary: '商业险一般可提前 30 天续，各保司略有差异...',
    content: '<p><strong>核心结论</strong>：商业险默认提前 30 天进入续保窗口期，部分地区如北京可提前 60 天。</p><br><p>提前续保的好处：</p><ul style="padding-left:20px; margin-top:8px;"><li>避免临期慌乱选择</li><li>有充裕时间对比方案</li><li>避免脱保风险</li></ul>'
  },
  {
    id: 2, icon: 'warn', title: '脱保会有什么后果？', category: '脱保危害',
    summary: '脱保 1 天，NCD 系数清零，下年保费可能多花上千...',
    content: '<p><strong>脱保的 3 个风险</strong>：</p><ol style="padding-left:20px; margin-top:8px;"><li><strong>NCD 系数清零</strong> — 多年无出险的优惠没了</li><li><strong>交强险罚款</strong> — 脱保上路被查 = 罚保费 2 倍</li><li><strong>事故全责</strong> — 出事故全部自掏</li></ol>'
  },
  {
    id: 3, icon: 'gift', title: '续保保费为什么会涨？', category: '保费解读',
    summary: '出险次数、车龄、自主定价系数三个因素影响最大...',
    content: '<p><strong>3 大涨价原因</strong>：</p><ol style="padding-left:20px; margin-top:8px;"><li><strong>出险次数</strong> — 出险 1 次涨 25%，2 次涨 50%</li><li><strong>车龄</strong> — 3 年以上车型车损险费率上调</li><li><strong>自主定价系数</strong> — 保司根据风险动态调整</li></ol>'
  },
  {
    id: 4, icon: 'shield_filled', title: '哪些险种是必须买的？', category: '险种推荐',
    summary: '交强险必买，三者险至少 100 万，车损不可省...',
    content: '<p><strong>必买</strong>：交强险（法定）/ 三者险 100 万起 / 车损险</p><br><p><strong>建议</strong>：座位险 / 不计免赔 / 玻璃险</p>'
  },
  {
    id: 5, icon: 'bolt', title: '怎么续保最省心？', category: '续保流程',
    summary: '本店续保最快 5 分钟搞定，权益还能直接领...',
    content: '<p><strong>3 步搞定本店续保</strong>：</p><ol style="padding-left:20px; margin-top:8px;"><li>APP 上传保单 → OCR 识别</li><li>一键拉管家群</li><li>方案确认 → 完成续保</li></ol>'
  }
];

// ========== 通知列表 ==========
export const notifications = [
  { id: 1, icon: 'shield_filled', color: '#191c23', title: '续保到期提醒', content: '您的爱车保单将于 22 天后到期，现在续保还能享受店端权益', time: '今天 09:00', unread: true, route: '/home' },
  { id: 2, icon: 'chat', color: '#2563eb', title: '管家群消息', content: '张师傅：您好！我是您的续保专员，需要我为您准备方案吗？', time: '今天 08:30', unread: true, route: '/group' },
  { id: 3, icon: 'gift', color: '#1f9d55', title: '权益到账', content: '您的续保权益包已到账：5 次洗车 + 1 次保养，到店即可使用', time: '昨天 16:20', unread: false, route: '/benefits' },
  { id: 4, icon: 'book', color: '#f5a623', title: '续保小知识', content: '《脱保会有什么后果？》— 资深续保专员经验分享', time: '3 天前', unread: false, route: '/knowledge' }
];

// ========== 候选门店 ==========
export const stores = [
  { name: '比亚迪 4S 朝阳店', addr: '北京市朝阳区建国路 88 号', dist: 2.3, tag: '您购车的店' },
  { name: '比亚迪 4S 海淀店', addr: '北京市海淀区中关村大街 1 号', dist: 5.1, tag: '同集团' },
  { name: '比亚迪 4S 通州店', addr: '北京市通州区新华大街 100 号', dist: 12.8, tag: '推荐门店' }
];

// ========== 管家群快速回复 ==========
export const advisorReplyMap = {
  '我的保单到期了吗？': '您的保单将于 2026-06-01 到期，目前距到期 22 天，已进入续保窗口。建议提前 7 天完成续保以避免脱保风险。',
  '我能享受什么权益？': '您本店续保可享：5 次洗车 + 1 次保养 + 30 天代步车 + 出险绿色通道，权益总价值约 ¥1,250。',
  '帮我看看续保保费': '根据您上年保单和无出险记录，本年预估保费 ¥4,200 左右（含 ¥106 自主定价优惠）。具体方案我马上发给您。',
  '一键沿用上年方案': '好的，我已为您按上年方案准备好续保方案：商业险 + 交强险 + 不计免赔，您看可以吗？'
};

export const quickQuestions = [
  '我的保单到期了吗？',
  '我能享受什么权益？',
  '帮我看看续保保费',
  '一键沿用上年方案'
];
