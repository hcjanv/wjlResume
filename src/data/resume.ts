export interface ContactLink {
  label: string
  value: string
  href: string
}

export interface Profile {
  name: string
  role: string
  city: string
  summary: string
  highlights: string[]
  contacts: ContactLink[]
}

export interface SkillGroup {
  title: string
  summary: string
  items: string[]
}

export interface Project {
  id: string
  name: string
  type: string
  stack: string[]
  challenge: string
  highlights: string[]
  tags: string[]
  featured?: boolean
}

export const profile: Profile = {
  name: '你的姓名',
  role: '前端工程师 / Vue & Nuxt 全栈方向',
  city: '成都',
  summary:
    '长期负责复杂业务前端、后台管理系统、移动 H5、小程序与 Nuxt 全栈项目，擅长把权限路由、实时通信、上传链路、支付合规、状态治理和 AI 业务闭环落到可维护的工程实现里。',
  highlights: [
    '覆盖后台、H5、小程序、PC 官网、创作者平台与 AI 工单后台等多形态项目',
    '熟悉 Vue2 / Vue3 / TypeScript / Pinia / Vuex / Vite / Nuxt 全栈边界',
    '重点能力集中在动态权限、WebSocket 实时通信、OSS/VOD 上传、支付链路与 AI/RAG',
  ],
  contacts: [
    {
      label: 'Email',
      value: 'your.email@example.com',
      href: 'mailto:your.email@example.com',
    },
    {
      label: 'Phone',
      value: '18328311466',
      href: 'tel:+8618328311466',
    },
    {
      label: 'GitHub',
      value: 'github.com/yourname',
      href: 'https://github.com/yourname',
    },
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    title: '前端框架',
    summary: 'Vue2、Vue3、Nuxt、uni-app 多端项目经验',
    items: ['Vue Router', 'Vuex', 'Pinia', 'Element UI', 'Element Plus', 'Vant', 'NutUI'],
  },
  {
    title: '工程化',
    summary: '面向复杂业务的组件、请求、状态与构建治理',
    items: ['TypeScript', 'Vite', 'Webpack 4', '组件沉淀', '动态路由', 'CI/CD'],
  },
  {
    title: '实时通信',
    summary: 'WebSocket IM、通知、文件传输与断线重连机制',
    items: ['WebSocket', '心跳重连', '消息去重', 'IndexedDB', 'Dexie', '已读回执'],
  },
  {
    title: '上传与合规',
    summary: '支付、合同、OSS/VOD 上传与敏感信息处理',
    items: ['OSS STS', 'VOD', '断点续传', '微信支付', '支付宝支付', '电子签约'],
  },
  {
    title: 'AI / 全栈',
    summary: 'Nuxt 全栈、Prisma、LLM 服务封装与 RAG 边界设计',
    items: ['Nuxt 4', 'Nitro', 'Prisma', 'MySQL', 'LLM', 'RAG', 'Node Test'],
  },
]

export const projects: Project[] = [
  {
    id: 'dxmanager',
    name: '财富在线后台管理系统',
    type: '综合后台 / 金融业务中台',
    stack: [
      'Vue2.5',
      'Vue Router',
      'Vuex',
      'Element UI',
      'Webpack 4',
      'Axios',
      'WebSocket',
      'Dexie',
      'ECharts',
      'OSS',
    ],
    challenge:
      '同一后台覆盖云平台、机构、公司多终端，以及金融投顾、客服、订单合规等多业务线。基于权限树动态过滤 400+ 路由，并统一处理菜单、隐藏详情页、keep-alive 缓存和按钮权限。',
    highlights: [
      '建设 WebSocket IM 工作台，支持心跳重连、单聊/群聊、多媒体消息、@提醒、撤回、引用、已读回执。',
      '通过 Dexie/IndexedDB 维护会话缓存、未读、置顶和排序，降低实时工作台的状态复杂度。',
      '沉淀 TableList、SearchForm、PaginationBox、上传、通知等后台通用组件，并参与 AI 智能体、知识库条目、批量导入预览和提示词发布下线等业务模块。',
    ],
    tags: ['400+ 动态路由', 'IM 工作台', 'IndexedDB', '后台组件库'],
    featured: true,
  },
  {
    id: 'cxt-admin',
    name: '财学堂后台管理系统（CXT Admin 3.0）',
    type: '运营后台 / 数据与内容管理',
    stack: [
      'Vue2.6',
      'Vue Router',
      'Vuex',
      'Element UI',
      'Axios',
      'WebSocket',
      'ECharts',
      'OSS',
      'Quill',
      'WangEditor',
    ],
    challenge:
      '25+ 业务路由模块支撑用户、课程、IM、广告、营销、社区、订单、直播、数据统计等后台场景，菜单级、页面级、按钮级权限需要前后端双重校验。',
    highlights: [
      '拆分全局通知、IM 聊天、文件传输三路 WebSocket，处理 4 秒断线重连、20 秒心跳、通知去重、AI 监管等实时能力。',
      '统一请求封装、Tab 状态持久化、事件总线和 OSS 直传/断点续传。',
      '支撑长任务导出、视频素材上传、广告配置、课程管理等运营高频操作。',
    ],
    tags: ['25+ 模块', '三路 WebSocket', 'OSS 续传', '运营后台'],
  },
  {
    id: 'cxt-h5',
    name: '财学堂 H5 移动端应用（CXT H5 3.0）',
    type: '移动 H5 / 获客转化链路',
    stack: [
      'Vue2.6',
      'Vue Router',
      'Vant',
      'NutUI',
      'Axios',
      'WebSocket',
      'OSS',
      'Weixin JS-SDK',
      'ECharts',
    ],
    challenge:
      '移动 H5 承载获客、转化、服务链路，56 个懒加载路由覆盖课程、直播、支付、合同、AI、营销活动、资讯/问答等场景，并兼容微信内置浏览器和移动端浏览器。',
    highlights: [
      '封装 post2 请求层，自动注入 appcode、表单序列化、登录态失效拦截。',
      '通过 client_type / serviceversion 复用 APP、H5、小程序接口。',
      '集成直播 IM、微信 JS-SDK、电子合同手写签名、AI 语音/文字对话、OSS STS 直传和 CI 推送 OSS/CDN。',
    ],
    tags: ['56 个懒加载路由', '微信生态', '支付合规', 'CI/CDN'],
  },
  {
    id: 'creator',
    name: '财学堂创作者平台（Web 端）',
    type: 'Vue3 B 端 / 内容创作平台',
    stack: [
      'Vue3.3',
      'TypeScript',
      'Pinia',
      'Element Plus',
      'Vite',
      'Axios',
      'WebSocket',
      'OSS / VOD',
      '阿里云实人认证',
      'ECharts',
    ],
    challenge:
      '多身份创作者认证体系包含 4 类身份、6 种认证状态、OCR 证件识别、阿里云活体检测、合同签署、审核流转和协议版本强制确认。',
    highlights: [
      '作品发布支持文章富文本/Word 导入、长视频 VOD 上传、短图文/视频动态、话题/标签/股票关联、敏感词校验和上传进度跟踪。',
      '通过 Pinia 持久化、动态路由、RequestHttp 工厂封装和 WebSocket 通知，支撑数据看板、异步导出、财社互动、机构成员审核等 B 端工作流。',
    ],
    tags: ['Vue3 + TS', '认证流转', 'VOD 上传', 'B 端工作流'],
    featured: true,
  },
  {
    id: 'baike-miniapp',
    name: '财学百科微信小程序',
    type: '小程序 / 内容与交易闭环',
    stack: [
      'Vue3',
      'uni-app',
      'TypeScript',
      'Vite',
      'Pinia',
      'NutUI-UniApp',
      'UnoCSS',
      'uni-network',
      'OSS',
    ],
    challenge:
      '在微信小程序包体限制下拆分主包与 account / territory / finance 三个分包，配合自动路由、组件自动注册和缓存策略控制首屏体积与业务边界。',
    highlights: [
      '封装 cxtGet、cxtPost、stockGet、upload 统一网络层，支持 Token 自动注入、Loading/错误处理、401 自动重定向和请求取消。',
      '百科首页、搜索、词条详情打通课程试播、风险评估、电子签约、财豆抵扣和微信支付闭环。',
      'OSS 使用 STS 临时凭证，手机号等敏感信息加密存储。',
    ],
    tags: ['分包治理', '统一网络层', '微信支付', '信息加密'],
  },
  {
    id: 'cxt-web',
    name: '财学堂官网（PC Web）',
    type: 'PC 官网 / 视频学习与支付',
    stack: [
      'Vue2.6',
      'Vue Router',
      'Vuex',
      'Element UI',
      'Axios',
      'Aliplayer',
      'OSS',
      '微信扫码登录',
      '支付宝支付',
    ],
    challenge:
      'PC 官网同时承载课程检索、视频学习、VIP/课程支付、财学名家、百科、新手入门、保险/基金学院等业务，需要统一路由、状态、协议、广告弹框和维护检测。',
    highlights: [
      '视频播放模块集成阿里云播放器、私有加密 m3u8、弹幕、在线考试、合同签署、跑马灯防盗链、播放记录和自动连播。',
      '登录/支付链路支持手机号验证码、微信扫码登录、单点登录轮询、微信/支付宝扫码支付和支付状态轮询。',
      '接入全局协议版本管理，统一处理关键合规确认。',
    ],
    tags: ['视频学习', '扫码登录', '支付轮询', '协议管理'],
  },
  {
    id: 'ai-ticket',
    name: 'AI 企业工单后台（Nuxt 4 全栈 + AI 工单辅助）',
    type: 'Nuxt 全栈 / AI 业务后台',
    stack: [
      'Nuxt 4',
      'Vue 3',
      'TypeScript',
      'Vite',
      'Element Plus',
      'Nitro Server Routes',
      'Prisma 7',
      'MySQL / MariaDB',
      'LLM',
      'Node Test',
      'ESLint',
    ],
    challenge:
      '从前端后台扩展到 Nuxt 全栈边界，按 server/api、server/services、server/repositories 分层承载接口、业务流程和 Prisma 数据读写，并用 httpOnly Cookie、页面 middleware 与服务端 requirePermission 形成权限闭环。',
    highlights: [
      '围绕企业工单场景设计 AI 辅助闭环，支持回复草稿、摘要、标签和优先级建议。',
      'AI 输出先记录输入快照、依据和风险提醒，必须人工确认后才写回正式业务数据。',
      '设计知识库 RAG 与大模型服务端调用边界，服务端负责文章切片、embedding 状态、语义召回、来源引用、模型密钥保护和失败兜底。',
      '补充接口测试、安全变量检查和 deploy:check 质量门禁。',
    ],
    tags: ['Nuxt 4 全栈', 'AI 闭环', 'RAG', '权限闭环'],
    featured: true,
  },
]

export const stats = [
  { value: '7', label: '核心项目' },
  { value: '400+', label: '动态权限路由' },
  { value: '56', label: 'H5 懒加载路由' },
  { value: '3', label: 'WebSocket 链路拆分' },
]
