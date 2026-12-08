import { bitable } from "@lark-base-open/js-sdk";
import { CHINA_PROVINCES, CHINA_MAP_WIDTH, CHINA_MAP_HEIGHT } from "./china-map.js";
import { WORLD_COUNTRIES, WORLD_WIDTH, WORLD_HEIGHT } from "./world-map.js";
import "./style.css";

const app = document.getElementById("app");
let otdTrackTimer = null;
let otdTrackPausedUntil = 0;
let nodeDocToken = 0;
const inFeishu = window.parent !== window;

let dash = null;
let base = null;
if (inFeishu) {
  try {
    dash = bitable.dashboard;
    base = bitable.base;
  } catch (error) {
    console.warn("base sdk unavailable", error);
  }
}
const sdkReady = Boolean(inFeishu && dash);

const I18N = {
  zh: {
    config: "插件配置",
    title: "标题",
    accent: "主色",
    tables: "数据表绑定",
    userTable: "用户表",
    logTable: "操作日志表",
    closeTable: "月结表",
    scheduleTable: "执行计划表",
    sections: "显示区块",
    save: "保存",
    hint: "数据直接读取当前多维表格，改完点保存。",
    kpi: "关键指标",
    userStatus: "用户状态",
    topOps: "操作次数 Top",
    subsystems: "按子系统",
    trend: "近 7 天操作趋势",
    closeProgress: "月结进度",
    normal: "正常",
    disabled: "禁用",
    blocked: "阻塞",
    empty: "暂无数据",
    demo: "本地预览 · 演示数据",
    live: "LIVE · 飞书多维表格",
    updated: "更新于",
    refresh: "刷新",
    secKpi: "KPI",
    secUser: "用户状态",
    secOps: "操作排行",
    secSub: "子系统",
    secTrend: "趋势",
    secClose: "月结",
    users: "用户总数",
    disabledUsers: "禁用账号",
    schedules: "执行计划",
    closeBlocked: "月结阻塞",
    ops7d: "近 7 天操作",
    avgCost: "平均耗时",
    processTable: "流程优化表",
    approval: "优化单审批",
    applicant: "申请人排行",
    dept: "部门排行",
    year: "年度分布",
    mvp: "收益 MVP",
    system: "系统分布",
    avgDays: "平均处理",
    closedRate: "已闭环",
    slowest: "最长处理",
    secApproval: "优化单审批",
    secApplicant: "申请人",
    secDept: "部门",
    secYear: "年度",
    secMvp: "收益 MVP",
    secSystem: "系统分布",
    days: "天",
    businessTable: "业务单据表",
    inventoryTable: "库存表",
    biz: "业务脉搏",
    mix: "单据结构",
    org: "组织活跃度",
    partner: "往来单位 Top",
    audit: "单据审核",
    stock: "库存健康",
    secBiz: "业务脉搏",
    secMix: "单据结构",
    secOrg: "组织",
    secPartner: "往来单位",
    secAudit: "单据审核",
    secStock: "库存健康",
    docs: "单据总量",
    monthDocs: "本月单据",
    saleAmt: "销售金额",
    purAmt: "采购金额",
    avgAudit: "平均审核",
    stockItems: "库存物料",
    auditedRate: "已审核率",
    warehouses: "仓库数",
    negStock: "负库存",
    negStockList: "负库存清单",
    noNegStock: "没有负库存，库存健康",
    zeroStock: "零库存物料",
    stockTotal: "库存总量",
    topQty: "库存 Top",
    statusLabel: "单据状态",
    docsUnit: "张",
    analytics: "经营分析",
    salesTrend: "销售趋势（点击钻取）",
    purchaseTrend: "采购趋势",
    orgSplit: "组织贡献",
    drillCustomers: "客户构成",
    drillSuppliers: "供应商构成",
    back: "返回",
    allMonths: "全部月份",
    months: "个月",
    customers: "客户数",
    suppliers: "供应商数",
    cumulative: "累计",
    latestMonth: "最新月",
    volume: "业务量",    salesDocs: "销售单量",
    purchaseDocs: "采购单量",
    activeOrgs: "活跃组织",
    activeDays: "有单天数",
    showMoney: "显示金额（敏感）",
    yoy: "同比",
    mom: "环比",
    share: "占比",
    region: "发货区域分布",
    mapChina: "中国",
    mapWorld: "全球",
    mapCoverage: "地址覆盖",
    mapSource: "按出库收货地址",
    shipments: "单",
    heat: "业务时段热力",
    funnel: "履约漏斗",    orders: "销售订单",
    outstock: "销售出库",
    receivable: "应收单",
    shippedOrders: "已出库订单",
    invoicedOrders: "已开票订单",
    outstockDocs: "张出库单",
    receivableDocs: "张应收单",
    weekday: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    viewBusiness: "经营",
    viewOps: "运维",
    viewResources: "资源",
    viewOtd: "交付",
    avgLead: "平均交付天数",
    onTimeRate2: "准时交付率",
    avgDelayDays: "平均超期",
    delivered: "已交付",
    stageTarget: "目标",
    stageReach: "达成率",
    otdFunnel: "交付漏斗",
    otdLate: "延误订单 Top",
    otdDue: "承诺交期",
    otdShipped: "实际出库",
    otdDelay: "超期",
    period12: "近 12 个月",
    orderNo: "订单号",
    customer: "客户",
  },
  ja: {
    config: "プラグイン設定",
    title: "タイトル",
    accent: "メインカラー",
    tables: "テーブル設定",
    userTable: "ユーザーテーブル",
    logTable: "操作ロ���テーブル",
    closeTable: "月次締めテーブル",
    scheduleTable: "実行計画テーブル",
    sections: "表示セクション",
    save: "保存",
    hint: "現在の Base から直接データを読み取ります。",
    kpi: "主要指標",
    userStatus: "ユーザー状態",
    topOps: "操作回数 Top",
    subsystems: "サブシステム別",
    trend: "直近 7 日の操作",
    closeProgress: "月次締め進捗",
    normal: "有効",
    disabled: "無効",
    blocked: "ブロック",
    empty: "データなし",
    demo: "ローカルプレビュー · デモデータ",
    live: "LIVE · Feishu Base",
    updated: "更新",
    refresh: "更新",
    secKpi: "KPI",
    secUser: "ユーザー状態",
    secOps: "操作ランキング",
    secSub: "サブシステム",
    secTrend: "トレンド",
    secClose: "月次締め",
    users: "ユーザー数",
    disabledUsers: "無効アカウント",
    schedules: "実行計画",
    closeBlocked: "締めブロック",
    ops7d: "直近 7 日操作",
    avgCost: "平均時間",
    processTable: "プロセス改善テーブル",
    approval: "改善承認",
    applicant: "申請者ランキング",
    dept: "部門ランキング",
    year: "年度分布",
    mvp: "収益 MVP",
    system: "システム分布",
    avgDays: "平均処理",
    closedRate: "完了率",
    slowest: "最長処理",
    secApproval: "改善承認",
    secApplicant: "申請者",
    secDept: "部門",
    secYear: "年度",
    secMvp: "収益 MVP",
    secSystem: "システム",
    days: "日",
    businessTable: "業務伝票テーブル",
    inventoryTable: "在庫テーブル",
    biz: "業務パルス",
    mix: "伝票構成",
    org: "組織ランキング",
    partner: "取引先 Top",
    audit: "伝票承認",
    stock: "在庫健全性",
    secBiz: "業務パルス",
    secMix: "伝票構成",
    secOrg: "組織",
    secPartner: "取引先",
    secAudit: "伝票承認",
    secStock: "在庫",
    docs: "伝票数",
    monthDocs: "今月の伝票",
    saleAmt: "売上金額",
    purAmt: "仕入金額",
    avgAudit: "平均承認",
    stockItems: "在庫品目",
    auditedRate: "承認率",
    warehouses: "倉庫数",
    negStock: "マイナス在庫",
    negStockList: "マイナス在庫一覧",
    noNegStock: "マイナス在庫なし",
    zeroStock: "在庫ゼロ品目",
    stockTotal: "在庫総量",
    topQty: "在庫 Top",
    statusLabel: "伝票状態",
    docsUnit: "枚",
    analytics: "経営分析",
    salesTrend: "売上推移（クリックでドリル）",
    purchaseTrend: "仕入推移",
    orgSplit: "組織別",
    drillCustomers: "顧客構成",
    drillSuppliers: "仕入先構成",
    back: "戻る",
    allMonths: "全期間",
    months: "ヶ月",
    customers: "顧客数",
    suppliers: "仕入先数",
    cumulative: "累計",
    latestMonth: "最新月",
    volume: "業務量",
    salesDocs: "売上伝票",
    purchaseDocs: "仕入伝票",
    activeOrgs: "活動組織",
    activeDays: "伝票日数",
    showMoney: "金額を表示（機密）",
    yoy: "前年比",
    mom: "前月比",
    share: "構成比",
    region: "出荷地域分布",
    mapChina: "中国",
    mapWorld: "世界",
    mapCoverage: "住所カバー率",
    mapSource: "出庫の納品先住所",
    shipments: "件",
    heat: "時間帯ヒートマップ",
    funnel: "履行ファネル",
    orders: "受注",
    outstock: "出庫",
    receivable: "売掛",
    shippedOrders: "出庫済受注",
    invoicedOrders: "請求済受注",
    outstockDocs: "出庫伝票",
    receivableDocs: "売掛伝票",
    weekday: ["月", "火", "水", "木", "金", "土", "日"],
    viewBusiness: "経営",
    viewOps: "運用",
    viewResources: "リソース",
    viewOtd: "納期",
    avgLead: "平均納期日数",
    onTimeRate2: "納期遵守率",
    avgDelayDays: "平均遅延",
    delivered: "納入済",
    stageTarget: "目標",
    stageReach: "達成率",
    otdFunnel: "納期ファネル",
    otdLate: "遅延注文 Top",
    otdDue: "納期",
    otdShipped: "出庫日",
    otdDelay: "遅延",
    period12: "直近 12 ヶ月",
    orderNo: "注文番号",
    customer: "顧客",
  },
  en: {
    config: "Plugin settings",
    title: "Title",
    accent: "Accent",
    tables: "Tables",
    userTable: "Users",
    logTable: "Operation log",
    closeTable: "Month-end",
    scheduleTable: "Schedules",
    sections: "Sections",
    save: "Save",
    hint: "Reads the current Base directly. Press save when done.",
    kpi: "Key metrics",
    userStatus: "User status",
    topOps: "Top operations",
    subsystems: "By subsystem",
    trend: "7-day activity",
    closeProgress: "Month-end progress",
    normal: "Active",
    disabled: "Disabled",
    blocked: "Blocked",
    empty: "No data",
    demo: "Local preview · demo data",
    live: "LIVE · Feishu Base",
    updated: "Updated",
    refresh: "Refresh",
    secKpi: "KPI",
    secUser: "User status",
    secOps: "Top operations",
    secSub: "Subsystems",
    secTrend: "Trend",
    secClose: "Month-end",
    users: "Users",
    disabledUsers: "Disabled",
    schedules: "Schedules",
    closeBlocked: "Close blocked",
    ops7d: "Ops · 7d",
    avgCost: "Avg cost",
    processTable: "Process records",
    approval: "Improvement approval",
    applicant: "Top applicants",
    dept: "Top departments",
    year: "By year",
    mvp: "Benefit MVP",
    system: "By system",
    avgDays: "Avg days",
    closedRate: "Closed",
    slowest: "Slowest",
    secApproval: "Improvement",
    secApplicant: "Applicants",
    secDept: "Departments",
    secYear: "Year",
    secMvp: "Benefit MVP",
    secSystem: "Systems",
    days: "d",
    businessTable: "Business documents",
    inventoryTable: "Inventory",
    biz: "Business pulse",
    mix: "Document mix",
    org: "Top orgs",
    partner: "Top partners",
    audit: "Document audit",
    stock: "Inventory health",
    secBiz: "Business pulse",
    secMix: "Document mix",
    secOrg: "Orgs",
    secPartner: "Partners",
    secAudit: "Doc audit",
    secStock: "Inventory",
    docs: "Documents",
    monthDocs: "This month",
    saleAmt: "Sales amount",
    purAmt: "Purchase amount",
    avgAudit: "Avg approval",
    stockItems: "Stock items",
    auditedRate: "Audited",
    warehouses: "Warehouses",
    negStock: "Negative stock",
    negStockList: "Negative stock list",
    noNegStock: "No negative stock",
    zeroStock: "Zero-stock items",
    stockTotal: "Total quantity",
    topQty: "Top quantities",
    statusLabel: "Doc status",
    docsUnit: "docs",
    analytics: "Business analytics",
    salesTrend: "Sales trend (click to drill)",
    purchaseTrend: "Purchase trend",
    orgSplit: "By organization",
    drillCustomers: "Customer mix",
    drillSuppliers: "Supplier mix",
    back: "Back",
    allMonths: "All months",
    months: "months",
    customers: "Customers",
    suppliers: "Suppliers",
    cumulative: "Cumulative",
    latestMonth: "Latest month",
    volume: "Volume",
    salesDocs: "Sales docs",
    purchaseDocs: "Purchase docs",
    activeOrgs: "Active orgs",
    activeDays: "Active days",
    showMoney: "Show amounts (sensitive)",
    yoy: "YoY",
    mom: "MoM",
    share: "Share",
    region: "Shipping regions",
    mapChina: "China",
    mapWorld: "World",
    mapCoverage: "Address coverage",
    mapSource: "by delivery address",
    shipments: "docs",
    heat: "Activity heatmap",
    funnel: "Fulfilment flow",
    orders: "Sales orders",
    outstock: "Deliveries",
    receivable: "Receivables",
    shippedOrders: "Shipped orders",
    invoicedOrders: "Invoiced orders",
    outstockDocs: "delivery docs",
    receivableDocs: "receivable docs",
    weekday: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    viewBusiness: "Business",
    viewOps: "Operations",
    viewResources: "Resources",
    viewOtd: "Delivery",
    avgLead: "Avg lead time",
    onTimeRate2: "On-time rate",
    avgDelayDays: "Avg delay",
    delivered: "Delivered",
    stageTarget: "Target",
    stageReach: "Achieved",
    otdFunnel: "Delivery funnel",
    otdLate: "Late orders",
    otdDue: "Due date",
    otdShipped: "Shipped",
    otdDelay: "Delay",
    period12: "Last 12 months",
    orderNo: "Order no.",
    customer: "Customer",
  },
};

const lang = (navigator.language || "zh").slice(0, 2).toLowerCase();
const t = I18N[lang] || I18N.zh;

const DEFAULTS = {
  title: "ERP 运维驾驶舱",
  accent: "#22d3ee",
  showMoney: false,
  tables: {
    user: "dim_user",
    log: "fact_operate_log",
    close: "fact_month_end",
    schedule: "dim_schedule",
    process: "ERP优化记录",
    business: "fact_business",
    inventory: "fact_inventory",
    salesMonth: "agg_sales_month",
    salesCustomer: "agg_sales_customer",
    purchaseMonth: "agg_purchase_month",
    purchaseSupplier: "agg_purchase_supplier",
    orgMonth: "agg_org_month",
    region: "agg_region",
    heat: "agg_heat",
    outstockMonth: "agg_outstock_month",
    receivableMonth: "agg_receivable_month",
    daily: "agg_daily",
    status: "agg_status",
    partner: "agg_partner",
    audit: "agg_audit",
    country: "agg_country",
    funnel: "agg_funnel",
    otdKpi: "agg_otd_kpi",
    otdStage: "agg_otd_stage",
    otdMonth: "agg_otd_month",
    otdLate: "agg_otd_late",
    otdOrder: "agg_otd_order",
    otdFlow: "agg_otd_flow",
    purchaseDetail: "采购订单明细",
    planDetail: "计划明细",
    productionDetail: "制造明细",
    storageDetail: "库存任务明细分析",
    inspectionDetail: "检验明细",
    logisticsDetail: "物流时长分析",
    settlementDetail: "结算金额分布",
    otdRate: "准交率",
    aggReturn: "agg_return",
    returnDetail: "base_return_detail",
    turnover: "agg_inventory_turnover",
    inventoryAge: "agg_inventory_age",
    inventoryAgeDetail: "base_inventory_age",
    kitting: "agg_kitting",
    kittingDetail: "base_kitting",
    loss: "agg_loss",
    lossDetail: "base_loss",
  },
  sections: {
    kpi: true,
    analytics: true,
    region: true,
    heat: true,
    funnel: true,
    biz: true,
    mix: true,
    org: true,
    partner: true,
    audit: true,
    stock: true,
    user: true,
    ops: true,
    sub: true,
    trend: true,
    close: true,
    approval: true,
    applicant: true,
    dept: true,
    year: true,
    mvp: true,
    system: true,
  },
};

const state = {
  mode: sdkReady ? dash.state : "View",
  view: "otd",
  mapMode: "china",  config: { dataConditions: [], customConfig: {} },
  theme: null,
  data: null,
  tableNames: [],
  error: "",
  loading: false,
  updatedAt: null,
  otdFilters: {},
  otdSelected: "",
  otdRiskOnly: false,
  otdStatusFilter: "",
  otdDrill: "",
  otdDrillFilter: "",
  otdAnalysis: "",
  nodeDocs: {},
};

const DEMO = {
  users: Array.from({ length: 238 }, (_, i) => ({ 状态: "正常", 用户名: `user${i}` })).concat(
    Array.from({ length: 324 }, (_, i) => ({ 状态: "禁用", 用户名: `old${i}` }))
  ),
  logs: [
    ["用户登录", "财务", 120, 7],
    ["单据审核", "供应链", 220, 7],
    ["报表查询", "财务", 860, 7],
    ["凭证生成", "财务", 340, 7],
    ["订单提交", "供应链", 180, 7],
    ["接口调用", "接口", 95, 7],
    ["库存查询", "供应链", 140, 7],
    ["用户登录", "接口", 110, 6],
    ["单据审核", "生产", 260, 6],
    ["报表查询", "基础", 420, 6],
    ["凭证生成", "财务", 380, 6],
    ["订单提交", "供应链", 210, 6],
    ["接口调用", "接口", 130, 5],
    ["用户登录", "财务", 105, 5],
    ["库存查询", "供应链", 160, 5],
    ["单据审核", "财务", 240, 5],
    ["凭证生成", "财务", 360, 4],
    ["报表查询", "供应链", 700, 4],
    ["订单提交", "生产", 200, 4],
    ["接口调用", "接口", 88, 4],
    ["用户登录", "基础", 98, 3],
    ["库存查询", "供应链", 150, 3],
    ["单据审核", "财务", 255, 3],
    ["凭证生成", "财务", 330, 2],
    ["报表查询", "财务", 610, 2],
    ["订单提交", "供应链", 190, 1],
    ["接口调用", "接口", 101, 1],
    ["用户登录", "财务", 115, 0],
  ].map(([op, sub, cost, daysAgo]) => ({ 操作名称: op, 子系统: sub, 耗时_ms: cost, 操作时间: Date.now() - daysAgo * 86400000, 操作用户: "demo" })),
  close: [
    ["财务", "已完成"], ["财务", "进行中"], ["财务", "未开始"], ["财务", "进行中"],
    ["供应链", "阻塞"], ["供应链", "进行中"], ["供应链", "已完成"],
    ["成本", "进行中"], ["成本", "未开始"],
    ["生产", "未开始"], ["生产", "已开始"],
    ["接口", "阻塞"], ["接口", "进行中"],
    ["HR", "已完成"], ["HR", "已完成"],
  ].map(([模块, 状态]) => ({ 模块, 状态 })),
  schedules: Array.from({ length: 321 }, () => ({ 名称: "plan" })),
  process: (() => {
    const people = ["李敏", "王强", "陈涛", "周婷", "赵磊", "刘洋"];
    const depts = ["财务部", "信息部", "供应链部", "生产部", "人力资源部"];
    const systems = ["ERP", "OA", "MES", "PLM"];
    const topics = ["凭证生成", "库存对账", "审批流", "报表性能", "接口超时", "权限梳理"];
    return Array.from({ length: 64 }, (_, i) => {
      const created = Date.now() - (i * 19 + 5) * 86400000;
      const closed = i % 4 !== 0;
      return {
        主题: `优化提议 ${i + 1}：${topics[i % topics.length]}`,
        申请人: people[i % people.length],
        提交部门: depts[i % depts.length],
        系统选择: systems[i % systems.length],
        创建时间: created,
        结束时间: closed ? created + ((i % 9) + 1) * 86400000 : "",
        预估显性收益: ((i * 37) % 100) * 100,
        预估隐性收益: ((i * 53) % 80) * 100,
      };
    });
  })(),
  business: (() => {
    const types = ["销售订单", "采购订单", "销售出库"];
    const orgs = ["新能源事业部", "电磁阀事业部", "集团本部"];
    const partners = ["通用净水科技", "浙江美硕新材", "广东盈科电子", "华东供应链", "南方电气"];
    return Array.from({ length: 420 }, (_, i) => {
      const type = types[i % types.length];
      const day = Date.now() - ((i * 7) % 180) * 86400000;
      return {
        单据类型: type,
        单号: `${type}-${10000 + i}`,
        业务日期: day,
        审核日期: i % 5 === 0 ? "" : day + ((i % 4) + 1) * 3600000 * 6,
        单据状态: i % 5 === 0 ? "A" : "C",
        组织: orgs[i % orgs.length],
        往来单位: partners[i % partners.length],
        部门: "销售部",
        金额: ((i * 137) % 900) * 1000 + 5000,
      };
    });
  })(),
  inventory: Array.from({ length: 180 }, (_, i) => ({
    物料: `物料${i}`,
    仓库: ["成品仓", "原材料仓", "半成品仓"][i % 3],
    数量: i % 37 === 0 ? -12 : ((i * 53) % 900) + 10,
  })),
  salesMonth: Array.from({ length: 24 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (23 - i));
    return { 月份: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, 金额: 800000 + ((i * 731) % 900) * 1000, 单量: 120 + ((i * 37) % 200) };
  }),
  purchaseMonth: Array.from({ length: 24 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (23 - i));
    return { 月份: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, 金额: 600000 + ((i * 519) % 800) * 1000, 单量: 90 + ((i * 29) % 180) };
  }),
  salesCustomer: (() => {
    const names = ["通用净水科技", "浙江美硕新材", "广东盈科电子", "华东供应链", "南方电气", "北辰实业"];
    const rows = [];
    for (let m = 0; m < 24; m++) {
      const d = new Date();
      d.setMonth(d.getMonth() - (23 - m));
      const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      names.forEach((name, i) => {
        rows.push({ 月份: month, 客户: name, 金额: 50000 + ((m * 37 + i * 91) % 400) * 1000, 单量: 3 + ((m + i) % 12) });
      });
    }
    return rows;
  })(),
  orgMonth: (() => {
    const orgs = ["新能源事业部", "电磁阀事业部", "集团本部"];
    const rows = [];
    for (let m = 0; m < 24; m++) {
      const d = new Date();
      d.setMonth(d.getMonth() - (23 - m));
      const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      orgs.forEach((org, i) => {
        rows.push({ 月份: month, 组织: org, 金额: 200000 + ((m * 53 + i * 137) % 500) * 1000, 单量: 30 + ((m + i * 5) % 90) });
      });
    }
    return rows;
  })(),
  region: [
    ["浙江", 9285, 292], ["广东", 5628, 79], ["山东", 2669, 64], ["安徽", 2358, 30],
    ["上海", 1859, 69], ["江西", 769, 12], ["江苏", 640, 38], ["福建", 420, 22],
    ["河南", 310, 15], ["湖北", 280, 12], ["四川", 210, 9], ["北京", 180, 14],
    ["天津", 120, 8], ["河北", 96, 7], ["湖南", 88, 6], ["辽宁", 62, 5],
    ["重庆", 54, 4], ["陕西", 40, 3], ["广西", 32, 3], ["山西", 22, 2],
  ].map(([省份, 单量, 客户数]) => ({ 省份, 单量, 客户数 })),
  country: [
    ["中国", 24800, 1696], ["印度", 326, 40], ["韩国", 299, 48], ["巴西", 273, 24],
    ["德国", 267, 26], ["泰国", 153, 21], ["英国", 121, 17], ["美国", 119, 45],
    ["意大利", 96, 14], ["越南", 84, 12], ["俄罗斯", 76, 9], ["墨西哥", 54, 7],
    ["新加坡", 41, 3], ["西班牙", 28, 6], ["波兰", 21, 5], ["土耳其", 18, 4],
  ].map(([国家, 单量, 客户数]) => ({ 国家, 单量, 客户数 })),
  heat: (() => {
    const rows = [];
    for (let d = 0; d < 7; d++) {
      for (let h = 8; h < 20; h++) {
        rows.push({ 时段: `${d}-${h}`, 单量: Math.round(30 + 60 * Math.sin(((h - 8) / 12) * Math.PI) + ((d * 7 + h) % 23)) });
      }
    }
    return rows;
  })(),
  outstockMonth: Array.from({ length: 24 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (23 - i));
    return { 月份: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, 单量: 180 + ((i * 41) % 160) };
  }),
  receivableMonth: Array.from({ length: 24 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (23 - i));
    return { 月份: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, 单量: 20 + ((i * 13) % 40) };
  }),
  funnel: [
    { 指标: "订单数", 数值: 19106, 期间: "近 12 个月" },
    { 指标: "已出库订单", 数值: 10015, 期间: "近 12 个月" },
    { 指标: "已开票订单", 数值: 9818, 期间: "近 12 个月" },
    { 指标: "出库单数", 数值: 43657, 期间: "近 12 个月" },
    { 指标: "应收单数", 数值: 58698, 期间: "近 12 个月" },
  ],
  otdKpi: [
    { 指标: "订单数", 数值: 19106, 单位: "张" },
    { 指标: "已交付订单", 数值: 10015, 单位: "张" },
    { 指标: "已开票订单", 数值: 9818, 单位: "张" },
    { 指标: "平均交付天数", 数值: 17.5, 单位: "天" },
    { 指标: "准时交付率", 数值: 52.8, 单位: "%" },
    { 指标: "平均超期天数", 数值: 14.5, 单位: "天" },
  ],
  otdStage: [
    { 阶段: "营销", 平均天数: 11.6, 目标天数: 15, 达成率: 72.9, 覆盖率: 100, 基数: 19106, 指标口径: "承诺交期≤15天占比", 数据来源: "SAL_SaleOrder", 状态: "已接入" },
    { 阶段: "计划", 平均天数: 19.3, 目标天数: 19, 达成率: 17.6, 覆盖率: 17.6, 基数: 3361, 指标口径: "销售订单→生产订单；周期≤19天占比 63.0%；订单满足率=有生产订单的销售订单占比", 数据来源: "SAL_SaleOrder + PRD_MO", 状态: "部分覆盖" },
    { 阶段: "采购", 平均天数: 10.9, 目标天数: 7, 达成率: 61.2, 覆盖率: 87.0, 基数: 15373, 指标口径: "采购订单→首次入库≤7天占比", 数据来源: "PUR_PurchaseOrder + STK_InStock", 状态: "已接入" },
    { 阶段: "制造", 平均天数: 14.7, 目标天数: 25, 达成率: 83.8, 覆盖率: 94.8, 基数: 17745, 指标口径: "生产订单→完工≤25天占比", 数据来源: "PRD_MO", 状态: "已接入" },
    { 阶段: "仓储", 平均天数: 17.5, 目标天数: 18, 达成率: 68.1, 覆盖率: 52.4, 基数: 10015, 指标口径: "订单→出库≤18天占比", 数据来源: "SAL_SaleOrder + SAL_OUTSTOCK", 状态: "已接入" },
    { 阶段: "结算", 平均天数: 26.6, 目标天数: 7, 达成率: 1.6, 覆盖率: 90.7, 基数: 9818, 指标口径: "出库→开票≤7天占比 12.0%；回款比例 1.6%", 数据来源: "SAL_OUTSTOCK + AR_Receivable + AR_RECEIVEBILL", 状态: "已接入" },
  ],
  otdFlow: [
    { 节点: "销售订单", 分组: "主链", 单据数: 19106, 平均停留天数: 11.6, 超期数: 9021, 口径: "订单→发货通知", 状态: "已接入", 排序: 1 },
    { 节点: "MPS计划", 分组: "主链", 单据数: 8420, 平均停留天数: 6.4, 超期数: 0, 口径: "计划开工→计划完工", 状态: "已接入", 排序: 2 },
    { 节点: "MRP计划", 分组: "主链", 单据数: 12680, 平均停留天数: 2.1, 超期数: 0, 口径: "MRP计划→生产订单", 状态: "已接入", 排序: 3 },
    { 节点: "生产订单", 分组: "主链", 单据数: 17745, 平均停留天数: 14.7, 超期数: 2875, 口径: "生产订单→产品入库", 状态: "已接入", 排序: 4 },
    { 节点: "生产领料", 分组: "主链", 单据数: 1808194, 平均停留天数: 6.5, 超期数: 0, 口径: "生产订单→首次领料", 状态: "已接入", 排序: 5 },
    { 节点: "生产汇报", 分组: "主链", 单据数: 53334, 平均停留天数: 0.1, 超期数: 0, 口径: "生产汇报→产品入库", 状态: "已接入", 排序: 6 },
    { 节点: "生产入库", 分组: "主链", 单据数: 16822, 平均停留天数: 0, 超期数: 0, 口径: "产品入库单", 状态: "部分接入", 排序: 7 },
    { 节点: "发货通知", 分组: "主链", 单据数: 12040, 平均停留天数: 1.8, 超期数: 0, 口径: "发货通知→销售出库", 状态: "已接入", 排序: 8 },
    { 节点: "销售出库", 分组: "主链", 单据数: 10015, 平均停留天数: 26.6, 超期数: 3195, 口径: "销售出库→应收单", 状态: "已接入", 排序: 9 },
    { 节点: "应收单", 分组: "主链", 单据数: 17594, 平均停留天数: 0, 超期数: 0, 口径: "应收单", 状态: "部分接入", 排序: 10 },
    { 节点: "销售发票", 分组: "主链", 单据数: 9818, 平均停留天数: 0, 超期数: 0, 口径: "按应收开票状态统计", 状态: "部分接入", 排序: 11 },
    { 节点: "采购申请", 分组: "采购", 单据数: 3280, 平均停留天数: 2.6, 超期数: 0, 口径: "采购申请→采购订单", 状态: "已接入", 排序: 12 },
    { 节点: "采购订单", 分组: "采购", 单据数: 15373, 平均停留天数: 10.9, 超期数: 5965, 口径: "采购订单→收料通知", 状态: "已接入", 排序: 13 },
    { 节点: "收料通知", 分组: "采购", 单据数: 9860, 平均停留天数: 1.4, 超期数: 0, 口径: "收料通知→采购入库", 状态: "已接入", 排序: 14 },
    { 节点: "采购入库", 分组: "采购", 单据数: 8240, 平均停留天数: 0, 超期数: 0, 口径: "采购入库单", 状态: "部分接入", 排序: 15 },
    { 节点: "退货通知", 分组: "逆向", 单据数: 612, 平均停留天数: 1.1, 超期数: 0, 口径: "退货通知→销售退货", 状态: "已接入", 排序: 16 },
    { 节点: "销售退货", 分组: "逆向", 单据数: 578, 平均停留天数: 0, 超期数: 0, 口径: "销售退货单", 状态: "部分接入", 排序: 17 },
    { 节点: "调拨申请", 分组: "调拨", 单据数: 420, 平均停留天数: 2.2, 超期数: 0, 口径: "调拨申请→直接调拨", 状态: "已接入", 排序: 18 },
    { 节点: "直接调拨", 分组: "调拨", 单据数: 398, 平均停留天数: 0, 超期数: 0, 口径: "直接调拨单", 状态: "部分接入", 排序: 19 },
  ],
  otdLate: [
    { 订单号: "XD-260915-0021", 客户: "南方电气", 承诺交期: "2026-09-20", 实际出库: "2026-10-28", 超期天数: 38, 状态: "延误" },
    { 订单号: "XD-260922-0114", 客户: "广东盈科电子", 承诺交期: "2026-10-01", 实际出库: "2026-10-30", 超期天数: 29, 状态: "延误" },
    { 订单号: "XD-261003-0077", 客户: "浙江美硕新材", 承诺交期: "2026-10-15", 实际出库: "2026-11-08", 超期天数: 24, 状态: "延误" },
    { 订单号: "XD-261018-0233", 客户: "华东供应链", 承诺交期: "2026-11-01", 实际出库: "2026-11-20", 超期天数: 19, 状态: "延误" },
    { 订单号: "XD-261025-0042", 客户: "通用净水科技", 承诺交期: "2026-11-10", 实际出库: "2026-11-26", 超期天数: 16, 状态: "延误" },
  ],
  otdOrder: (() => {
    const customers = ["南方电气", "广东盈科电子", "浙江美硕新材", "华东供应链", "通用净水科技", "北辰实业"];
    const companies = ["电磁阀事业部", "新能源事业部", "集团本部"];
    const rows = [];
    const base = new Date("2026-09-01T00:00:00");
    for (let i = 0; i < 48; i++) {
      const order = new Date(base.getTime() - i * 7 * 86400000);
      const fmtDay = (d) => d.toISOString().slice(0, 10);
      const approve = new Date(order.getTime() + (i % 2) * 86400000);
      const ship = new Date(order.getTime() + (10 + (i * 3) % 30) * 86400000);
      const invoice = i % 4 === 0 ? null : new Date(ship.getTime() + (20 + (i * 5) % 25) * 86400000);
      const dueDays = [12, 15, 18, 21, 24, 27][i % 6];
      const due = new Date(order.getTime() + dueDays * 86400000);
      const delivered = true;
      const delay = Math.max(0, Math.round((ship - due) / 86400000));
      rows.push({
        订单号: `XD-26${String(1000 + i).slice(1)}-${String(i).padStart(4, "0")}`,
        客户: customers[i % customers.length],
        公司: companies[i % companies.length],
        订单日期: fmtDay(order),
        承诺交期: fmtDay(due),
        审核日期: fmtDay(approve),
        出库日期: delivered ? fmtDay(ship) : "",
        开票日期: invoice ? fmtDay(invoice) : "",
        当前节点: invoice ? "已开票" : delivered ? "已出库" : "待出库",
        状态: delay > 0 ? "延误" : "正常",
        超期天数: delay,
      });
    }
    return rows;
  })(),
  daily: Array.from({ length: 30 }, (_, i) => {
    const d = new Date(Date.now() - (29 - i) * 86400000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { 日期: key, 单量: 18 + ((i * 7) % 26) };
  }),
  status: [
    { 单据类型: "销售订单", 状态: "C", 单量: 336 },
    { 单据类型: "销售订单", 状态: "A", 单量: 84 },
    { 单据类型: "采购订单", 状态: "C", 单量: 210 },
    { 单据类型: "采购订单", 状态: "A", 单量: 70 },
  ],
  partner: [
    { 往来单位: "南方电气", 单量: 84 },
    { 往来单位: "浙江美硕新材", 单量: 76 },
    { 往来单位: "广东盈科电子", 单量: 68 },
    { 往来单位: "华东供应链", 单量: 55 },
    { 往来单位: "通用净水科技", 单量: 49 },
  ],
  audit: Array.from({ length: 24 }, (_, i) => ({ 月份: `m${i}`, 审核小时和: 900 + i * 40, 单量: 120 + i * 3 })),
};

DEMO.purchaseDetail = DEMO.otdOrder.slice(0, 24).map((row, i) => {
  const qty = 1000 + i * 80;
  const received = 900 + i * 70;
  return {
    采购订单号: `PO-${String(i + 1).padStart(4, "0")}`,
    采购日期: row.订单日期,
    供应商: row.客户,
    物料编码: `MAT-${1000 + i}`,
    采购数量: qty,
    入库数量: received,
    未交量: Math.max(qty - received, 0),
    交货日期: row.承诺交期,
    首次入库日期: row.出库日期 || "",
    采购周期天数: 8 + (i % 5) * 1.5,
    交付进度: `${((received / qty) * 100).toFixed(1)}%`,
    预警: i % 5 === 0 ? "超期" : "正常",
    关键日期: row.出库日期 || row.承诺交期,
    备注: "本地演示",
  };
});

DEMO.planDetail = DEMO.otdOrder.slice(0, 24).map((row, i) => ({
  销售订单号: row.订单号,
  生产订单号: `MO-${String(i + 1).padStart(4, "0")}`,
  物料编码: `MAT-${1000 + i}`,
  数量: 1000 + i * 50,
  计划排程数量: 1000 + i * 50,
  库存数量: 0,
  销售订单日期: row.订单日期,
  生产订单日期: row.审核日期 || row.订单日期,
  计划周期天数: 19.3,
  交付进度: "已排程",
  预警: i % 6 === 0 ? "超期" : "正常",
  关键日期: row.承诺交期,
  备注: "本地演示",
}));

DEMO.productionDetail = DEMO.otdOrder.slice(0, 24).map((row, i) => ({
  生产订单号: `MO-${String(i + 1).padStart(4, "0")}`,
  生产日期: row.审核日期 || row.订单日期,
  销售订单号: row.订单号,
  物料编码: `MAT-${1000 + i}`,
  计划数量: 1000 + i * 50,
  入库数量: row.出库日期 ? 1 : 0,
  未交量: row.出库日期 ? 0 : 1000 + i * 50,
  计划开工: row.订单日期,
  计划完工: row.承诺交期,
  实际开工: row.审核日期,
  实际完工: row.出库日期,
  制造周期天数: 14.7,
  交付进度: row.出库日期 ? "已完工" : "生产中",
  预警: i % 5 === 0 ? "超期" : "正常",
  关键日期: row.出库日期 || row.承诺交期,
  备注: "本地演示",
}));

DEMO.storageDetail = DEMO.otdOrder.slice(0, 24).map((row, i) => ({
  订单号: row.订单号,
  客户: row.客户,
  生产订单号: `MO-${String(i + 1).padStart(4, "0")}`,
  入库单号: `SCRK-${String(i + 1).padStart(4, "0")}`,
  入库日期: row.审核日期,
  物料编码: `MAT-${1000 + i}`,
  入库数量: 1,
  出库单号: `XSCK-${String(i + 1).padStart(4, "0")}`,
  出库日期: row.出库日期,
  仓储天数: 17.5,
  状态: row.状态 === "延误" ? "延误" : "正常",
  关键日期: row.出库日期,
}));

DEMO.settlementDetail = DEMO.otdOrder.slice(0, 24).map((row, i) => {
  const amount = 10000 + i * 1000;
  const paid = i % 7 === 0 ? 0 : Math.round(amount * 0.016);
  return {
    应收单号: `YSD-${String(i + 1).padStart(4, "0")}`,
    应收日期: row.开票日期 || row.出库日期,
    客户: row.客户,
    应收金额: amount,
    已收款金额: paid,
    未收款金额: amount - paid,
    核销状态: paid >= amount ? "C" : "A",
    源单号: `XSCK-${String(i + 1).padStart(4, "0")}`,
    销售订单号: row.订单号,
    回款比例: (paid / amount) * 100,
    状态: paid >= amount ? "已回款" : paid > 0 ? "部分回款" : "未回款",
  };
});

DEMO.inspectionDetail = DEMO.otdOrder.slice(0, 24).map((row, i) => {
  const qty = 500 + i * 10;
  const bad = i % 5 === 0 ? 20 : 0;
  return {
    检验单号: `JYD-${String(i + 1).padStart(4, "0")}`,
    检验日期: row.订单日期,
    审核日期: row.审核日期,
    业务类型: "来料检验",
    检验时长天数: 0.6,
    检验数量: qty,
    检验结果: bad ? "不合格" : "合格",
    合格数量: qty - bad,
    不合格数量: bad,
    供应商: `供应商${(i % 4) + 1}`,
    物料编码: `MAT-${1000 + i}`,
    状态: "已审核",
  };
});

DEMO.aggReturn = (() => {
  const types = ["采购退料", "销售退货", "生产退料"];
  const rows = [];
  for (let m = 0; m < 12; m++) {
    const month = DEMO.salesMonth[m].月份;
    types.forEach((type, i) => {
      rows.push({ 类型: type, 月份: month, 单量: 4 + ((m + i * 3) % 9), 数量: 300 + ((m * 37 + i * 91) % 900), 原因: "本地演示" });
    });
  }
  return rows;
})();
DEMO.returnDetail = Array.from({ length: 18 }, (_, i) => ({
  类型: ["采购退料", "销售退货", "生产退料"][i % 3],
  单据号: `TH-${String(i + 1).padStart(4, "0")}`,
  日期: DEMO.salesMonth[11 - (i % 6)].月份 + "-08",
  往来单位: ["南方电气", "通用净水科技", "生产车间"][i % 3],
  物料: `MAT-${1000 + i}`,
  数量: 200 + i * 30,
  原因: "本地演示",
}));
DEMO.turnover = [
  { 指标: "周转天数（中位）", 数值: 68.4, 口径: "按物料：当前库存 / (近12个月出库/365)，取中位数" },
  { 指标: "周转次数（中位）", 数值: 5.33, 口径: "365 / 周转天数" },
  { 指标: "可计算物料数", 数值: 1820, 口径: "有库存且有出库的物料" },
  { 指标: "无出库物料数", 数值: 246, 口径: "有库存但近12个月无出库" },
  { 指标: "库存物料数", 数值: 2066, 口径: "有正库存的物料" },
  { 指标: "库存数量", 数值: 462644, 口径: "即时库存基本单位汇总" },
  { 指标: "近12个月出库数量", 数值: 4595046, 口径: "销售出库实发数量汇总" },
  { 指标: "入库日期覆盖率", 数值: 81.4, 口径: "批号带入库日期的库存行占比" },
];
DEMO.inventoryAge = [
  { 库龄段: "0-30天", 数量: 92000, 物料数: 420 },
  { 库龄段: "31-90天", 数量: 132000, 物料数: 610 },
  { 库龄段: "91-180天", 数量: 84000, 物料数: 480 },
  { 库龄段: "181-365天", 数量: 72000, 物料数: 390 },
  { 库龄段: "365天以上", 数量: 58800, 物料数: 210 },
  { 库龄段: "未知入库日期", 数量: 23844, 物料数: 160 },
];
DEMO.inventoryAgeDetail = Array.from({ length: 16 }, (_, i) => {
  const age = [12, 45, 88, 126, 210, 320, 420, 560][i % 8];
  return {
    物料: `MAT-${1000 + i}`,
    仓库: ["成品仓", "原材料仓", "半成品仓"][i % 3],
    批号: `LOT-${2600000 + i}`,
    入库日期: "2026-01-15",
    库龄天数: age,
    库存数量: 120 + i * 40,
    库龄段: age <= 30 ? "0-30天" : age <= 90 ? "31-90天" : age <= 180 ? "91-180天" : age <= 365 ? "181-365天" : "365天以上",
  };
});
DEMO.kitting = [
  { 指标: "齐套率", 数值: 86.2, 口径: "无缺口物料 / 未完工工单需求物料" },
  { 指标: "缺料物料数", 数值: 64, 口径: "需求 > 已领 + 当前库存" },
  { 指标: "影响工单数", 数值: 128, 口径: "存在缺料物料的未完工生产订单" },
  { 指标: "需求物料数", 数值: 464, 口径: "未完工生产订单用料清单物料" },
  { 指标: "用料清单行", 数值: 18620, 口径: "近 180 天已审核用料清单" },
];
DEMO.kittingDetail = Array.from({ length: 14 }, (_, i) => ({
  物料: `MAT-${1200 + i}`,
  需求数量: 12000 - i * 300,
  已领数量: 8000 - i * 200,
  库存数量: 1200 + i * 80,
  缺口数量: 1800 - i * 90,
  影响工单数: 18 - i,
}));
DEMO.loss = (() => {
  return DEMO.salesMonth.slice(8, 12).map((row, i) => ({
    月份: row.月份,
    报废数量: 1200 + i * 260,
    不良退料数量: 640 + i * 130,
    异常工单: 22 + i * 4,
    损耗率: 1.2 + i * 0.16,
  }));
})();
DEMO.lossDetail = Array.from({ length: 14 }, (_, i) => ({
  生产订单: `MO-${String(800 + i)}`,
  产品: `产品${i + 1}`,
  报废数量: 40 + i * 12,
  来料不良退料: 18 + i * 5,
  作业不良退料: 12 + i * 4,
  损耗率: 2.8 + i * 0.23,
  日期: DEMO.salesMonth[11].月份 + "-12",
}));

function cfg() {
  const custom = state.config.customConfig || {};
  return {
    ...DEFAULTS,
    ...custom,
    tables: { ...DEFAULTS.tables, ...(custom.tables || {}) },
    sections: { ...DEFAULTS.sections, ...(custom.sections || {}) },
  };
}

function esc(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

function fmt(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return String(n ?? "");
  return new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(num);
}

function money(n) {
  const num = Number(n) || 0;
  if (Math.abs(num) >= 1e8) return `${(num / 1e8).toFixed(2)}亿`;
  if (Math.abs(num) >= 1e4) return `${(num / 1e4).toFixed(1)}万`;
  return fmt(Math.round(num));
}

function moneyBars(items, emptyText) {
  if (!items.length) return `<div class="empty">${emptyText}</div>`;
  const max = Math.max(...items.map((i) => i.count), 1);
  return `<div class="bars">${items
    .map(
      (item, index) => `<div class="bar-row">
        <span class="bar-label" title="${esc(item.label)}">${esc(item.label)}</span>
        <div class="bar-track"><i style="width:${Math.max(3, (item.count / max) * 100)}%;animation-delay:${index * 40}ms"></i></div>
        <span class="bar-value">${money(item.count)}</span>
      </div>`
    )
    .join("")}</div>`;
}

function normalize(value) {
  if (value == null) return "";
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item && typeof item === "object") return item.name ?? item.text ?? item.id ?? "";
        return String(item);
      })
      .filter(Boolean)
      .join(", ");
  }
  if (typeof value === "object") return value.name ?? value.text ?? "";
  return value;
}

function groupCount(rows, key, limit = 6) {
  const map = new Map();
  for (const row of rows) {
    const label = String(row[key] || "未分类");
    map.set(label, (map.get(label) || 0) + 1);
  }
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, count]) => ({ label, count }));
}

/* ------------------------------------------------------------------ */
/* 数据读取                                                            */
/* ------------------------------------------------------------------ */
async function listTableNames() {
  if (!sdkReady || !base) return [];
  const tables = await base.getTableList();
  const names = [];
  for (const table of tables) names.push(await table.getName());
  return names;
}

async function readTableByName(name, maxRows = 0) {
  if (!sdkReady || !base || !name) return [];
  const tables = await base.getTableList();
  let target = null;
  for (const table of tables) {
    if ((await table.getName()) === name) {
      target = table;
      break;
    }
  }
  if (!target) return [];

  const fields = await target.getFieldList();
  const fieldNames = {};
  for (const field of fields) fieldNames[field.id] = await field.getName();

  const rows = [];
  let pageToken;
  do {
    const res = await target.getRecords({ pageSize: 500, pageToken });
    for (const record of res.records) {
      const row = {};
      for (const [fieldId, value] of Object.entries(record.fields || {})) {
        row[fieldNames[fieldId] || fieldId] = normalize(value);
      }
      rows.push(row);
      if (maxRows && rows.length >= maxRows) break;
    }
    if (maxRows && rows.length >= maxRows) break;
    pageToken = res.hasMore ? res.pageToken : undefined;
  } while (pageToken);
  return maxRows ? rows.slice(0, maxRows) : rows;
}

async function loadSalesCustomers() {
  try {
    if (!sdkReady) {
      state.salesCustomer = DEMO.salesCustomer;
      return;
    }
    state.salesCustomer = await readTableByName(cfg().tables.salesCustomer);
  } catch (error) {
    state.error = String(error && error.message ? error.message : error);
    state.salesCustomer = [];
  }
}

async function loadData() {
  const c = cfg();
  state.loading = true;
  try {
    if (!sdkReady) {
      state.data = DEMO;
      state.otdOrders = mapOtdOrders(DEMO.otdOrder);
    } else {
      const [otdKpi, otdStage, otdMonth, otdLate, otdOrder, otdFlow, purchaseDetail, planDetail, productionDetail, storageDetail, settlementDetail, inventory, salesMonth, purchaseMonth, outstockMonth, receivableMonth, inspectionDetail, aggReturn, returnDetail, turnover, inventoryAge, inventoryAgeDetail, kitting, kittingDetail, loss, lossDetail] = await Promise.all([
        readTableByName(c.tables.otdKpi),
        readTableByName(c.tables.otdStage),
        readTableByName(c.tables.otdMonth, 100),
        readTableByName(c.tables.otdLate),
        readTableByName(c.tables.otdOrder),
        readTableByName(c.tables.otdFlow, 100),
        readTableByName(c.tables.purchaseDetail, 200),
        readTableByName(c.tables.planDetail, 200),
        readTableByName(c.tables.productionDetail, 200),
        readTableByName(c.tables.storageDetail, 200),
        readTableByName(c.tables.settlementDetail, 200),
        readTableByName(c.tables.inventory, 5000),
        readTableByName(c.tables.salesMonth, 50),
        readTableByName(c.tables.purchaseMonth, 50),
        readTableByName(c.tables.outstockMonth, 50),
        readTableByName(c.tables.receivableMonth, 50),
        readTableByName(c.tables.inspectionDetail, 3000),
        readTableByName(c.tables.aggReturn, 200),
        readTableByName(c.tables.returnDetail, 200),
        readTableByName(c.tables.turnover, 20),
        readTableByName(c.tables.inventoryAge, 20),
        readTableByName(c.tables.inventoryAgeDetail, 200),
        readTableByName(c.tables.kitting, 20),
        readTableByName(c.tables.kittingDetail, 200),
        readTableByName(c.tables.loss, 50),
        readTableByName(c.tables.lossDetail, 200),
      ]);
      if (!otdKpi.length && !otdOrder.length) {
        throw new Error("未读取到 OTD 数据表，请检查插件配置中的表名绑定");
      }
      state.data = {
        otdKpi,
        otdStage,
        otdMonth,
        otdLate,
        otdOrder,
        otdFlow,
        purchaseDetail,
        planDetail,
        productionDetail,
        storageDetail,
        settlementDetail,
        inventory,
        salesMonth,
        purchaseMonth,
        outstockMonth,
        receivableMonth,
        inspectionDetail,
        aggReturn,
        returnDetail,
        turnover,
        inventoryAge,
        inventoryAgeDetail,
        kitting,
        kittingDetail,
        loss,
        lossDetail,
      };
      state.otdOrders = mapOtdOrders(otdOrder);
      console.log("[otd] rows:", {
        kpi: otdKpi.length,
        stage: otdStage.length,
        late: otdLate.length,
        orders: otdOrder.length,
        mapped: state.otdOrders.length,
      });
    }
    state.updatedAt = new Date();
    state.error = "";
  } catch (error) {
    state.error = String(error && error.message ? error.message : error);
    console.error("[otd] load failed:", state.error);
    state.data = DEMO;
    state.otdOrders = mapOtdOrders(DEMO.otdOrder);
  } finally {
    state.loading = false;
  }
}

/* ------------------------------------------------------------------ */
/* 指标计算                                                            */
/* ------------------------------------------------------------------ */
function compute() {
  const d = state.data || DEMO;
  const users = d.users || [];
  const logs = d.logs || [];
  const close = d.close || [];
  const schedules = d.schedules || [];
  const process = d.process || [];

  const disabled = users.filter((u) => String(u["状态"] || "").includes("禁用")).length;
  const active = users.length - disabled;

  const sevenDaysAgo = Date.now() - 7 * 86400000;
  const recent = logs.filter((l) => {
    const time = Number(l["操作时间"]);
    return !Number.isFinite(time) || time >= sevenDaysAgo;
  });
  const costs = logs.map((l) => Number(l["耗时_ms"])).filter((n) => Number.isFinite(n) && n > 0);
  const avgCost = costs.length ? costs.reduce((a, b) => a + b, 0) / costs.length : 0;

  const closeBlocked = close.filter((r) => String(r["状态"] || "").includes("阻塞")).length;

  const byDay = new Map();
  for (let i = 6; i >= 0; i--) {
    const dte = new Date(Date.now() - i * 86400000);
    byDay.set(`${dte.getMonth() + 1}/${dte.getDate()}`, 0);
  }
  for (const log of recent) {
    const time = Number(log["操作时间"]);
    if (!Number.isFinite(time)) continue;
    const dte = new Date(time);
    const key = `${dte.getMonth() + 1}/${dte.getDate()}`;
    if (byDay.has(key)) byDay.set(key, byDay.get(key) + 1);
  }

  const closeByModule = new Map();
  for (const row of close) {
    const module = String(row["模块"] || "其他");
    const item = closeByModule.get(module) || { done: 0, total: 0, blocked: 0 };
    item.total += 1;
    if (String(row["状态"] || "").includes("已完成")) item.done += 1;
    if (String(row["状态"] || "").includes("阻塞")) item.blocked += 1;
    closeByModule.set(module, item);
  }

  const durations = process
    .map((row) => ({ row, start: Number(row["创建时间"]), end: Number(row["结束时间"]) }))
    .filter((x) => Number.isFinite(x.start) && Number.isFinite(x.end) && x.end > x.start)
    .map((x) => ({ ...x, days: (x.end - x.start) / 86400000 }));
  const avgDays = durations.length
    ? durations.reduce((sum, x) => sum + x.days, 0) / durations.length
    : 0;
  const closedRate = process.length ? durations.length / process.length : 0;
  const slowest = [...durations]
    .sort((a, b) => b.days - a.days)
    .slice(0, 3)
    .map((x) => ({
      label: String(x.row["主题"] || x.row["单据编号"] || "-").slice(0, 16),
      days: x.days,
    }));
  const mvps = process
    .map((row) => ({
      ...row,
      benefit: (Number(row["预估显性收益"]) || 0) + (Number(row["预估隐性收益"]) || 0),
    }))
    .filter((row) => row.benefit > 0)
    .sort((a, b) => b.benefit - a.benefit)
    .slice(0, 5);
  const years = (() => {
    const map = new Map();
    for (const row of process) {
      const time = Number(row["创建时间"]);
      if (!Number.isFinite(time) || time <= 0) continue;
      const year = new Date(time).getFullYear();
      map.set(year, (map.get(year) || 0) + 1);
    }
    return [...map.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([label, count]) => ({ label: String(label), count }));
  })();

  const inventory = d.inventory || [];

  const statusMap = { A: "创建", B: "审核中", C: "已审核", D: "重新审核", Z: "暂存" };
  const salesMonthly = d.salesMonth || [];
  const purchaseMonthly = d.purchaseMonth || [];
  const outstockMonthly = d.outstockMonth || [];

  const countSum = (rows) => rows.reduce((sum, row) => sum + (Number(row["单量"]) || 0), 0);
  const docTypes = [
    { label: "销售订单", count: countSum(salesMonthly) },
    { label: "采购订单", count: countSum(purchaseMonthly) },
    { label: "销售出库", count: countSum(outstockMonthly) },
  ].filter((row) => row.count > 0);

  const docStatus = (() => {
    const map = new Map();
    for (const row of d.status || []) {
      const raw = String(row["状态"] || "").trim();
      const label = statusMap[raw] || raw || "未知";
      map.set(label, (map.get(label) || 0) + (Number(row["单量"]) || 0));
    }
    return [...map.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
  })();

  const statusTotal = docStatus.reduce((sum, row) => sum + row.count, 0);
  const auditedRate = statusTotal
    ? (docStatus.find((row) => row.label === "已审核")?.count || 0) / statusTotal
    : 0;

  const avgAuditHours = (() => {
    const rows = d.audit || [];
    const hours = rows.reduce((sum, row) => sum + (Number(row["审核小时和"]) || 0), 0);
    const count = rows.reduce((sum, row) => sum + (Number(row["单量"]) || 0), 0);
    return count ? hours / count : 0;
  })();

  const dailySource = (d.daily || []).map((row) => ({
    date: String(row["日期"] || ""),
    count: Number(row["单量"]) || 0,
  })).filter((row) => row.date);

  const dailyMap = new Map(dailySource.map((row) => [row.date, row.count]));
  const dailyDocs = (() => {
    const out = [];
    for (let i = 29; i >= 0; i--) {
      const dte = new Date(Date.now() - i * 86400000);
      const key = dte.toISOString().slice(0, 10).replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$1-$2-$3");
      const label = `${dte.getMonth() + 1}/${dte.getDate()}`;
      out.push({ label, value: dailyMap.get(key) || 0 });
    }
    return out;
  })();

  const thisMonth = (() => {
    const now = new Date();
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    return dailySource.filter((row) => row.date.startsWith(prefix)).reduce((sum, row) => sum + row.count, 0);
  })();

  const activeDays = dailySource.length;

  const inventories = inventory.map((row) => ({
    item: String(row["物料"] || "-"),
    warehouse: String(row["仓库"] || "-"),
    qty: Number(row["数量"]) || 0,
  }));
  const allNegative = inventories.filter((row) => row.qty < 0).sort((a, b) => a.qty - b.qty);
  const negStock = allNegative.length;
  const negStockRows = allNegative.slice(0, 8);
  const zeroStock = inventories.filter((row) => row.qty === 0).length;
  const stockTotal = inventories.reduce((sum, row) => sum + Math.max(row.qty, 0), 0);
  const warehouses = new Set(inventories.map((row) => row.warehouse)).size;
  const topQty = [...inventories]
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5)
    .map((row) => ({ label: row.item, count: row.qty }));
  const warehouseDist = (() => {
    const map = new Map();
    for (const row of inventories) map.set(row.warehouse, (map.get(row.warehouse) || 0) + 1);
    return [...map.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
  })();

  const topPartners = (d.partner || [])
    .map((row) => ({ label: String(row["往来单位"] || "未指定"), amount: 0, count: Number(row["单量"]) || 0 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const salesMonth = (d.salesMonth || [])
    .map((row) => ({ label: String(row["月份"] || ""), amount: Number(row["金额"]) || 0, count: Number(row["单量"]) || 0 }))
    .filter((row) => row.label)
    .sort((a, b) => a.label.localeCompare(b.label));
  const purchaseMonth = (d.purchaseMonth || [])
    .map((row) => ({ label: String(row["月份"] || ""), amount: Number(row["金额"]) || 0, count: Number(row["单量"]) || 0 }))
    .filter((row) => row.label)
    .sort((a, b) => a.label.localeCompare(b.label));
  const orgMonth = (d.orgMonth || []).map((row) => ({
    month: String(row["月份"] || ""),
    org: String(row["组织"] || "-"),
    amount: Number(row["金额"]) || 0,
    count: Number(row["单量"]) || 0,
  }));

  const salesTotal = salesMonth.reduce((sum, row) => sum + row.amount, 0);
  const purchaseTotal = purchaseMonth.reduce((sum, row) => sum + row.amount, 0);
  const latestSales = salesMonth[salesMonth.length - 1] || { label: "-", amount: 0, count: 0 };
  const latestOrg = (() => {
    const month = salesMonth[salesMonth.length - 1]?.label;
    const map = new Map();
    for (const row of orgMonth) {
      if (month && row.month !== month) continue;
      const item = map.get(row.org) || { amount: 0, count: 0 };
      item.amount += row.amount;
      item.count += row.count;
      map.set(row.org, item);
    }
    return [...map.entries()]
      .map(([label, v]) => ({ label, amount: Math.round(v.amount), count: v.count }))
      .sort((a, b) => b.amount - a.amount);
  })();

  const activeOrgs = new Set(orgMonth.map((row) => row.org)).size;

  const yoy = (() => {
    if (salesMonth.length < 13) return null;
    const latest = salesMonth[salesMonth.length - 1];
    const prev = salesMonth[salesMonth.length - 13];
    if (!prev || !prev.count) return null;
    return (latest.count - prev.count) / prev.count;
  })();
  const mom = (() => {
    if (salesMonth.length < 2) return null;
    const latest = salesMonth[salesMonth.length - 1];
    const prev = salesMonth[salesMonth.length - 2];
    if (!prev || !prev.count) return null;
    return (latest.count - prev.count) / prev.count;
  })();

  const drillMonth = state.drill && state.drill.month;
  const drillCustomer = state.drill && state.drill.customer;

  const drillCustomerMonths = (() => {
    if (!drillCustomer) return [];
    const map = new Map();
    for (const row of state.salesCustomer || []) {
      if (String(row["客户"]) !== drillCustomer) continue;
      const month = String(row["月份"] || "");
      if (!month) continue;
      map.set(month, (map.get(month) || 0) + (Number(row["单量"]) || 0));
    }
    return [...map.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([label, count]) => ({ label, count }));
  })();

  const drillCustomerTotal = drillCustomerMonths.reduce((sum, row) => sum + row.count, 0);
  const drillCustomerPeak = [...drillCustomerMonths].sort((a, b) => b.count - a.count)[0] || null;
  const drillCustomers = (() => {
    const rows = state.salesCustomer || [];
    if (!drillMonth) return [];
    const map = new Map();
    for (const row of rows) {
      if (String(row["月份"]) !== drillMonth) continue;
      const name = String(row["客户"] || "未指定");
      const item = map.get(name) || { amount: 0, count: 0 };
      item.amount += Number(row["金额"]) || 0;
      item.count += Number(row["单量"]) || 0;
      map.set(name, item);
    }
    return [...map.entries()]
      .map(([label, v]) => ({ label, amount: Math.round(v.amount), count: v.count }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 8);
  })();

  const regionRows = (d.region || [])
    .map((row) => ({
      province: String(row["省份"] || "").trim(),
      count: Number(row["单量"]) || 0,
      customers: Number(row["客户数"]) || 0,
    }))
    .filter((row) => row.province && row.count > 0)
    .sort((a, b) => b.count - a.count);

  const heatRows = (d.heat || []).map((row) => ({
    bucket: String(row["时段"] || ""),
    count: Number(row["单量"]) || 0,
  }));

  const countryRows = (d.country || [])
    .map((row) => ({
      country: String(row["国家"] || "").trim(),
      count: Number(row["单量"]) || 0,
      customers: Number(row["客户数"]) || 0,
    }))
    .filter((row) => row.country && row.count > 0)
    .sort((a, b) => b.count - a.count);

  const mapTotal = countryRows.reduce((sum, row) => sum + row.count, 0);
  const mapMatched = regionRows.reduce((sum, row) => sum + row.count, 0);
  const mapCoverage = mapTotal ? Math.round((mapMatched / mapTotal) * 100) : 0;

  const funnelRows = d.funnel || [];
  const funnelMap = {};
  for (const row of funnelRows) {
    const key = String(row["指标"] || "").trim();
    if (key) funnelMap[key] = Number(row["数值"]) || 0;
  }
  const funnel = {
    orders: funnelMap["订单数"] || 0,
    shipped: funnelMap["已出库订单"] || 0,
    invoiced: funnelMap["已开票订单"] || 0,
    outstockDocs: funnelMap["出库单数"] || 0,
    receivableDocs: funnelMap["应收单数"] || 0,
    period: String(funnelRows[0]?.["期间"] || ""),
  };

  const otdKpiRows = d.otdKpi || [];
  const otdKpiMap = {};
  for (const row of otdKpiRows) {
    const key = String(row["指标"] || "").trim();
    if (key) otdKpiMap[key] = Number(row["数值"]) || 0;
  }
  const otd = {
    orders: otdKpiMap["订单数"] || 0,
    delivered: otdKpiMap["已交付订单"] || 0,
    invoiced: otdKpiMap["已开票订单"] || 0,
    leadDays: otdKpiMap["平均交付天数"] || 0,
    onTimeRate: otdKpiMap["准时交付率"] || 0,
    avgDelay: otdKpiMap["平均超期天数"] || 0,
  };

  const otdStages = (d.otdStage || []).map((row) => ({
    name: String(row["阶段"] || ""),
    days: Number(row["平均天数"]) || 0,
    target: Number(row["目标天数"]) || 0,
    rate: Number(row["达成率"]) || 0,
  }));

  const otdLate = (d.otdLate || []).map((row) => ({
    bill: String(row["订单号"] || ""),
    customer: String(row["客户"] || ""),
    due: String(row["承诺交期"] || ""),
    shipped: String(row["实际出库"] || ""),
    delay: Number(row["超期天数"]) || 0,
  }));

  return {
    otd,
    otdStages,
    otdLate,
    docs: docTypes.reduce((sum, row) => sum + row.count, 0),
    regionRows,
    heatRows,
    countryRows,
    mapCoverage,
    mapTotal,
    funnel,
    salesMonth,
    purchaseMonth,
    salesTotal,
    purchaseTotal,
    latestSales,
    latestOrg,
    drillMonth,
    drillCustomer,
    drillCustomerMonths,
    drillCustomerTotal,
    drillCustomerPeak,
    drillCustomers,
    customerCount: new Set((state.salesCustomer || []).map((r) => String(r["客户"] || ""))).size,
    activeOrgs,
    activeDays,
    yoy,
    mom,
    thisMonth,
    docTypes,
    docStatus,
    avgAuditHours,
    auditedRate,
    dailyDocs,
    saleAmt: 0,
    purAmt: 0,
    outAmt: 0,
    topPartners,
    countByType: Object.fromEntries(docTypes.map((d) => [d.label, d.count])),
    stockItems: inventories.length,
    negStock,
    negStockRows,
    zeroStock,
    stockTotal,
    warehouses,
    topQty,
    warehouseDist,
    users: users.length,
    active,
    disabled,
    schedules: schedules.length,
    logs: logs.length,
    recentLogs: recent.length,
    avgCost,
    closeBlocked,
    topOps: groupCount(logs, "操作名称"),
    subsystems: groupCount(logs, "子系统"),
    trend: [...byDay.entries()].map(([label, value]) => ({ label, value })),
    closeModules: [...closeByModule.entries()].map(([module, item]) => ({
      module,
      ...item,
      pct: item.total ? Math.round((item.done / item.total) * 100) : 0,
    })),
    avgDays,
    closedRate,
    slowest,
    mvps,
    years,
    applicants: groupCount(process, "申请人"),
    depts: groupCount(process, "提交部门"),
    systems: groupCount(process, "系统选择"),
  };
}

/* ------------------------------------------------------------------ */
/* 渲染                                                                */
/* ------------------------------------------------------------------ */
function kpiCard(label, value, unit = "", hint = "") {
  return `<article class="kpi-card">
    <div class="kpi-label">${esc(label)}</div>
    <div class="kpi-main"><span class="kpi-num">${esc(value)}</span><span class="kpi-unit">${esc(unit)}</span></div>
    ${hint ? `<div class="kpi-hint">${esc(hint)}</div>` : ""}
  </article>`;
}

function donut(normal, disabled) {
  const total = normal + disabled || 1;
  const pct = normal / total;
  const r = 42;
  const circ = 2 * Math.PI * r;
  return `<div class="donut-wrap">
    <svg viewBox="0 0 110 110" class="donut">
      <circle cx="55" cy="55" r="${r}" class="donut-bg"></circle>
      <circle cx="55" cy="55" r="${r}" class="donut-inactive" stroke-dasharray="${circ * (1 - pct)} ${circ}"></circle>
      <circle cx="55" cy="55" r="${r}" class="donut-active" stroke-dasharray="${circ * pct} ${circ}"></circle>
    </svg>
    <div class="donut-center"><strong>${fmt(total)}</strong><span>${t.users}</span></div>
  </div>
  <div class="legend">
    <span><i class="swatch active"></i>${t.normal} <b>${fmt(normal)}</b></span>
    <span><i class="swatch inactive"></i>${t.disabled} <b>${fmt(disabled)}</b></span>
  </div>`;
}

function bars(items, emptyText) {
  if (!items.length) return `<div class="empty">${emptyText}</div>`;
  const max = Math.max(...items.map((i) => i.count), 1);
  return `<div class="bars">${items
    .map(
      (item, index) => `<div class="bar-row">
        <span class="bar-label" title="${esc(item.label)}">${esc(item.label)}</span>
        <div class="bar-track"><i style="width:${Math.max(3, (item.count / max) * 100)}%;animation-delay:${index * 40}ms"></i></div>
        <span class="bar-value">${fmt(item.count)}</span>
      </div>`
    )
    .join("")}</div>`;
}

function areaChart(points) {
  if (!points.length) return `<div class="empty">${t.empty}</div>`;
  const w = 320;
  const h = 96;
  const pad = 8;
  const max = Math.max(...points.map((p) => p.value), 1);
  const coords = points.map((p, i) => [
    pad + (i * (w - pad * 2)) / Math.max(1, points.length - 1),
    h - pad - (p.value / max) * (h - pad * 2),
  ]);
  const line = coords.map((c, i) => `${i ? "L" : "M"}${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(" ");
  const area = `${line} L ${w - pad} ${h} L ${pad} ${h} Z`;
  const step = Math.max(1, Math.ceil(points.length / 6));
  const labels = points
    .map((p, i) => ({ ...p, i }))
    .filter((p) => p.i % step === 0 || p.i === points.length - 1)
    .map((p) => `<span>${esc(p.label)}</span>`)
    .join("");
  return `<div class="trend-wrap">
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="trend">
      <path d="${area}" class="trend-area"></path>
      <path d="${line}" class="trend-line"></path>
    </svg>
    <div class="trend-labels">${labels}</div>
  </div>`;
}

function auditHtml(m) {
  const hours = m.avgAuditHours;
  const shown = hours >= 48 ? `${(hours / 24).toFixed(1)}` : `${hours.toFixed(1)}`;
  const unit = hours >= 48 ? t.days : "h";
  return `<div class="approval">
    <div class="approval-stats">
      <div class="approval-stat"><strong>${shown}</strong><span>${t.avgAudit} · ${unit}</span></div>
      <div class="approval-stat"><strong>${Math.round(m.auditedRate * 100)}%</strong><span>${t.auditedRate}</span></div>
    </div>
    <div class="approval-slow">
      <div class="approval-slow-title">${t.statusLabel}</div>
      ${
        m.docStatus
          .map(
            (s) =>
              `<div class="approval-slow-row"><span>${esc(s.label)}</span><b>${fmt(s.count)}</b></div>`
          )
          .join("") || `<div class="empty">${t.empty}</div>`
      }
    </div>
  </div>`;
}

function closeProgress(modules) {
  if (!modules.length) return `<div class="empty">${t.empty}</div>`;
  return `<div class="close-list">${modules
    .map((m) => {
      const tone = m.blocked ? "red" : m.pct === 100 ? "green" : m.pct >= 50 ? "amber" : "muted";
      return `<div class="close-row">
        <span class="close-name">${esc(m.module)}</span>
        <div class="bar-track"><i class="${tone}" style="width:${m.pct}%"></i></div>
        <span class="close-pct">${m.pct}%</span>
        <span class="chip ${tone}">${m.blocked ? `${t.blocked} ${m.blocked}` : m.pct === 100 ? "100%" : `${m.done}/${m.total}`}</span>
      </div>`;
    })
    .join("")}</div>`;
}

function clickableBars(items, emptyText, dataKey) {
  if (!items.length) return `<div class="empty">${emptyText}</div>`;
  const max = Math.max(...items.map((i) => i.count), 1);
  return `<div class="bars">${items
    .map(
      (item, index) => `<div class="bar-row clickable" data-drill="${esc(item.label)}" data-kind="${esc(dataKey)}">
        <span class="bar-label" title="${esc(item.label)}">${esc(item.label)}</span>
        <div class="bar-track"><i style="width:${Math.max(3, (item.count / max) * 100)}%;animation-delay:${index * 30}ms"></i></div>
        <span class="bar-value">${money(item.count)}</span>
      </div>`
    )
    .join("")}</div>`;
}

function columnChart(items, dataKey, clickable = false) {
  if (!items.length) return `<div class="empty">${t.empty}</div>`;
  const max = Math.max(...items.map((i) => i.count), 1);
  const step = Math.max(1, Math.ceil(items.length / 5));
  return `<div class="cols">${items
    .map(
      (item, index) => `<div class="col ${clickable ? "clickable" : ""}" ${clickable ? `data-drill="${esc(item.label)}" data-kind="${esc(dataKey)}"` : ""} title="${esc(item.label)} · ${money(item.count)}">
        <div class="col-bar-wrap"><i class="col-bar" style="height:${Math.max(2, (item.count / max) * 100)}%;animation-delay:${index * 18}ms"></i></div>
        <span class="col-label">${index % step === 0 || index === items.length - 1 ? esc(item.label.slice(2)) : ""}</span>
      </div>`
    )
    .join("")}</div>`;
}

function metricValue(row, showMoney) {
  return showMoney ? row.amount ?? 0 : row.count ?? 0;
}

function metricText(value, showMoney) {
  return showMoney ? money(value) : fmt(value);
}

function metricBars(items, showMoney, emptyText, dataAttr = "") {
  if (!items.length) return `<div class="empty">${emptyText}</div>`;
  const values = items.map((i) => metricValue(i, showMoney));
  const max = Math.max(...values, 1);
  return `<div class="bars">${items
    .map(
      (item, index) => `<div class="bar-row ${dataAttr ? "clickable" : ""}" ${dataAttr ? `data-${dataAttr}="${esc(item.label)}"` : ""}>
        <span class="bar-label" title="${esc(item.label)}">${esc(item.label)}</span>
        <div class="bar-track"><i style="width:${Math.max(3, (metricValue(item, showMoney) / max) * 100)}%;animation-delay:${index * 35}ms"></i></div>
        <span class="bar-value">${metricText(metricValue(item, showMoney), showMoney)}</span>
      </div>`
    )
    .join("")}</div>`;
}

function healthScore(m) {
  let score = 100;
  score -= (1 - m.auditedRate) * 35;
  score -= Math.min(m.negStock, 12) * 1.6;
  score -= Math.min(m.closeBlocked, 10) * 4;
  if (m.users) score -= (m.disabled / m.users) * 12;
  return Math.max(0, Math.min(100, Math.round(score)));
}

function heroHtml(m, c) {
  const score = healthScore(m);
  const tone = score >= 85 ? "good" : score >= 70 ? "warn" : "bad";
  const ring = 2 * Math.PI * 46;
  const pct = score / 100;
  const spark = m.salesMonth.slice(-12).map((r) => r.count);

  return `<div class="hero-card">
    <div class="hero-ring tone-${tone}">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="46" class="ring-bg"></circle>
        <circle cx="60" cy="60" r="46" class="ring-value" stroke-dasharray="${(ring * pct).toFixed(1)} ${ring.toFixed(1)}"></circle>
      </svg>
      <div class="ring-center">
        <strong data-count="${score}">${score}</strong>
        <span>${t.healthScore || "运营指数"}</span>
      </div>
    </div>
    <div class="hero-main">
      <div class="hero-title-row">
        <h2>${t.biz}</h2>
        <span class="hero-badge tone-${tone}">${tone === "good" ? "HEALTHY" : tone === "warn" ? "ATTENTION" : "RISK"}</span>
      </div>
      <div class="hero-sub">${t.docs} ${fmt(m.docs)} · ${t.monthDocs} ${fmt(m.thisMonth)} · ${t.latestMonth} ${m.latestSales.label || "-"}</div>
      <div class="hero-spark">${sparkline(spark)}</div>
      <div class="hero-chips">
        <span class="chip-mini">${t.auditedRate} <b>${Math.round(m.auditedRate * 100)}%</b></span>
        <span class="chip-mini">${t.avgAudit} <b>${m.avgAuditHours.toFixed(1)}h</b></span>
        <span class="chip-mini ${m.negStock ? "bad" : "good"}">${t.negStock} <b>${fmt(m.negStock)}</b></span>
        <span class="chip-mini ${m.closeBlocked ? "bad" : "good"}">${t.closeBlocked} <b>${fmt(m.closeBlocked)}</b></span>
      </div>
    </div>
  </div>`;
}

function sparkline(values) {
  if (!values.length) return "";
  const w = 360;
  const h = 54;
  const pad = 3;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const pts = values.map((v, i) => [
    pad + (i * (w - pad * 2)) / Math.max(1, values.length - 1),
    h - pad - ((v - min) / span) * (h - pad * 2),
  ]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L ${w - pad} ${h} L ${pad} ${h} Z`;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="sparkline">
    <path d="${area}" class="spark-area"></path>
    <path d="${line}" class="spark-line"></path>
  </svg>`;
}

const PROVINCE_XY = {
  北京: [116.4, 39.9], 天津: [117.2, 39.1], 河北: [114.5, 38.0], 山西: [112.5, 37.9],
  内蒙古: [111.7, 40.8], 辽宁: [123.4, 41.8], 吉林: [125.3, 43.9], 黑龙江: [126.6, 45.8],
  上海: [121.5, 31.2], 江苏: [118.8, 32.1], 浙江: [120.2, 29.2], 安徽: [117.3, 31.9],
  福建: [119.3, 26.1], 江西: [115.9, 28.7], 山东: [117.0, 36.7], 河南: [113.6, 34.8],
  湖北: [114.3, 30.6], 湖南: [113.0, 28.2], 广东: [113.3, 23.1], 广西: [108.3, 22.8],
  海南: [109.7, 19.2], 重庆: [106.5, 29.6], 四川: [104.1, 30.7], 贵州: [106.7, 26.6],
  云南: [102.7, 25.0], 西藏: [91.1, 29.7], 陕西: [108.9, 34.3], 甘肃: [103.8, 36.1],
  青海: [101.8, 36.6], 宁夏: [106.3, 38.5], 新疆: [87.6, 43.8], 香港: [114.2, 22.3],
  澳门: [113.5, 22.2], 台湾: [121.5, 25.0],
};

function projectProvince(name) {
  const pair = PROVINCE_XY[name];
  if (!pair) return null;
  const [lon, lat] = pair;
  const x = ((lon - 73.0) / (135.5 - 73.0)) * CHINA_MAP_WIDTH;
  const y = CHINA_MAP_HEIGHT - ((lat - 17.0) / (54.0 - 17.0)) * CHINA_MAP_HEIGHT;
  return [x, y];
}

function chinaMap(rows) {
  if (!rows.length) return `<div class="empty">${t.empty}</div>`;
  const max = Math.max(...rows.map((r) => r.count), 1);
  const bubbles = rows
    .map((row) => {
      const projected = projectProvince(row.province);
      if (!projected) return "";
      const [x, y] = projected;
      const r = 6 + Math.sqrt(row.count / max) * 26;
      return `<g class="bubble">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="bubble-halo"></circle>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.55).toFixed(1)}" class="bubble-core"></circle>
        <text x="${x.toFixed(1)}" y="${(y - r - 4).toFixed(1)}" class="bubble-label">${esc(row.province)}</text>
      </g>`;
    })
    .join("");

  const provinces = Object.entries(CHINA_PROVINCES)
    .map(([name, d]) => `<path d="${d}" class="province" data-name="${esc(name)}"></path>`)
    .join("");

  return `<div class="map-wrap">
    <svg viewBox="0 0 ${CHINA_MAP_WIDTH} ${CHINA_MAP_HEIGHT}" class="china-map" preserveAspectRatio="xMidYMid meet">
      <g class="provinces">${provinces}</g>
      <g class="bubbles">${bubbles}</g>
    </svg>
    <div class="map-legend">${rows
      .slice(0, 5)
      .map((r) => `<span><b>${esc(r.province)}</b> ${fmt(r.count)}</span>`)
      .join("")}</div>
  </div>`;
}

function heatmap(rows) {
  if (!rows.length) return `<div class="empty">${t.empty}</div>`;
  const matrix = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const row of rows) {
    const [d, h] = String(row.bucket).split("-").map(Number);
    if (Number.isFinite(d) && Number.isFinite(h) && matrix[d] && h >= 0 && h < 24) {
      matrix[d][h] += row.count;
    }
  }
  const values = matrix.flat();
  const max = Math.max(...values, 1);
  const minHour = 7;
  const maxHour = 20;
  const span = maxHour - minHour + 1;

  const dayRows = matrix
    .map((line, d) => {
      const cells = line
        .slice(minHour, maxHour + 1)
        .map((v, i) => {
          const level = Math.pow(v / max, 0.72);
          return `<span class="heat-cell" style="--v:${level.toFixed(3)}" title="${t.weekday[d]} ${minHour + i}:00 · ${fmt(v)}"></span>`;
        })
        .join("");
      return `<div class="heat-row"><span class="heat-day">${t.weekday[d]}</span>${cells}</div>`;
    })
    .join("");

  const axis = Array.from({ length: span }, (_, i) => {
    const hour = minHour + i;
    return `<span>${hour % 3 === 0 ? `${hour}:00` : ""}</span>`;
  }).join("");

  return `<div class="heat">
    <div class="heat-rows">${dayRows}</div>
    <div class="heat-axis"><span class="heat-day"></span>${axis}</div>
  </div>`;
}

function sankey(flows) {
  const { orders, shipped, invoiced } = flows;
  if (!orders) return `<div class="empty">${t.empty}</div>`;
  const w = 420;
  const h = 170;
  const barW = 16;
  const top = 16;
  const usable = h - top * 2 - 30;
  const max = Math.max(orders, shipped, invoiced, 1);
  const heightOf = (v) => Math.max(5, (v / max) * usable);
  const nodes = [
    { x: 46, label: t.orders, value: orders },
    { x: w / 2, label: t.shippedOrders, value: shipped },
    { x: w - 46, label: t.invoicedOrders, value: invoiced },
  ];
  const colored = ["var(--accent)", "#38bdf8", "#a78bfa"];
  const bars = nodes
    .map((n, i) => {
      const bh = heightOf(n.value);
      const y = top + (usable - bh) / 2;
      return `<rect x="${n.x - barW / 2}" y="${y}" width="${barW}" height="${bh}" rx="4" fill="${colored[i]}" opacity="0.92"/>
        <text x="${n.x}" y="${h - 26}" class="flow-label" text-anchor="middle">${n.label}</text>
        <text x="${n.x}" y="${h - 12}" class="flow-value" text-anchor="middle">${fmt(n.value)}</text>`;
    })
    .join("");
  const rate = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "-");
  const ribbons = nodes
    .slice(0, 2)
    .map((n, i) => {
      const next = nodes[i + 1];
      const bh = heightOf(n.value);
      const nh = heightOf(next.value);
      const y1 = top + (usable - bh) / 2;
      const y2 = top + (usable - nh) / 2;
      const x1 = n.x + barW / 2;
      const x2 = next.x - barW / 2;
      const mid = (x1 + x2) / 2;
      const d = `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2} L${x2} ${y2 + nh} C${mid} ${y2 + nh} ${mid} ${y1 + bh} ${x1} ${y1 + bh} Z`;
      const pct = rate(next.value, n.value);
      return `<path d="${d}" fill="${colored[i]}" opacity="0.16"/>
        <text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 6}" class="flow-rate" text-anchor="middle">${pct}</text>`;
    })
    .join("");
  return `<div class="flow-wrap">
    <svg viewBox="0 0 ${w} ${h}" class="flow" preserveAspectRatio="xMidYMid meet">${ribbons}${bars}</svg>
    <div class="flow-note">${flows.outstockDocs ? `${fmt(flows.outstockDocs)} ${t.outstockDocs} · ${fmt(flows.receivableDocs)} ${t.receivableDocs} · ${esc(flows.period)}` : `${t.period12}`}</div>
  </div>`;
}

const COUNTRY_ALIAS = {
  中国: "中华人民共和国",
  韩国: "大韩民国",
  阿联酋: "阿拉伯联合酋长国",
  台湾: "中华民国",
  越南: "越南",
  俄罗斯: "俄罗斯联邦",
  美国: "美国",
};

const COUNTRY_FALLBACK = {
  新加坡: [103.82, 1.35],
  香港: [114.17, 22.32],
  澳门: [113.55, 22.2],
  塞浦路斯: [33.4, 35.1],
  巴林: [50.55, 26.07],
  马耳他: [14.51, 35.9],
};

const CONTINENT_ONLY = new Set([
  "亚洲", "欧洲", "非洲", "北美洲", "南美洲", "大洋洲", "南极洲",
  "东南亚", "中东", "中亚", "其他", "未标注",
]);

function resolveCountry(name) {
  const key = COUNTRY_ALIAS[name] || name;
  if (WORLD_COUNTRIES[key]) {
    const item = WORLD_COUNTRIES[key];
    return { d: item.d, cx: item.cx, cy: item.cy };
  }
  const fallback = COUNTRY_FALLBACK[name];
  if (fallback) {
    const [lon, lat] = fallback;
    return {
      d: "",
      cx: ((lon + 180) / 360) * WORLD_WIDTH,
      cy: WORLD_HEIGHT - ((lat + 58) / 142) * WORLD_HEIGHT,
    };
  }
  return null;
}

function worldMap(rows) {
  if (!rows.length) return `<div class="empty">${t.empty}</div>`;
  const usable = rows.filter((row) => !CONTINENT_ONLY.has(row.country));
  const max = Math.max(...usable.map((row) => row.count), 1);

  const paths = Object.entries(WORLD_COUNTRIES)
    .map(([name, item]) => `<path d="${item.d}" class="country" data-name="${esc(name)}"></path>`)
    .join("");

  const bubbles = usable
    .map((row) => {
      const geo = resolveCountry(row.country);
      if (!geo) return "";
      const r = 5 + Math.sqrt(row.count / max) * 22;
      return `<g class="bubble">
        <circle cx="${geo.cx}" cy="${geo.cy}" r="${r.toFixed(1)}" class="bubble-halo"></circle>
        <circle cx="${geo.cx}" cy="${geo.cy}" r="${(r * 0.55).toFixed(1)}" class="bubble-core"></circle>
        ${r > 9 ? `<text x="${geo.cx}" y="${(geo.cy - r - 3).toFixed(1)}" class="bubble-label world">${esc(row.country)}</text>` : ""}
      </g>`;
    })
    .join("");

  return `<div class="map-wrap">
    <svg viewBox="0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}" class="world-map" preserveAspectRatio="xMidYMid meet">
      <g class="countries">${paths}</g>
      <g class="bubbles">${bubbles}</g>
    </svg>
    <div class="map-legend">${usable
      .slice(0, 6)
      .map((r) => `<span><b>${esc(r.country)}</b> ${fmt(r.count)}</span>`)
      .join("")}</div>
  </div>`;
}

function negList(items) {
  if (!items.length) {
    return `<div class="neg-empty"><span class="ok-dot"></span>${t.noNegStock}</div>`;
  }
  return `<div class="neg-list">${items
    .map(
      (row) => `<div class="neg-row">
        <span class="neg-item" title="${esc(row.item)}">${esc(row.item)}</span>
        <span class="neg-wh">${esc(row.warehouse)}</span>
        <b class="neg-qty">${fmt(row.qty)}</b>
      </div>`
    )
    .join("")}</div>`;
}

function lateTable(items) {
  if (!items.length) return `<div class="empty">${t.empty}</div>`;
  return `<div class="late-wrap"><table class="late-table">
    <thead><tr>
      <th>${t.orderNo}</th><th>${t.customer}</th><th>${t.otdDue}</th><th>${t.otdShipped}</th><th>${t.otdDelay}</th>
    </tr></thead>
    <tbody>${items
      .slice(0, 20)
      .map(
        (row) => `<tr>
          <td class="mono">${esc(row.bill)}</td>
          <td class="ellipsis">${esc(row.customer)}</td>
          <td class="mono">${esc(row.due)}</td>
          <td class="mono">${esc(row.shipped)}</td>
          <td class="mono danger">+${fmt(row.delay)}d</td>
        </tr>`
      )
      .join("")}</tbody>
  </table></div>`;
}

function panel(title, body, extraClass = "") {
  return `<section class="panel ${extraClass}">
    <header class="panel-head"><h2>${esc(title)}</h2></header>
    <div class="panel-body">${body}</div>
  </section>`;
}

function approvalHtml(m) {
  return `<div class="approval">
    <div class="approval-stats">
      <div class="approval-stat"><strong>${m.avgDays.toFixed(1)}</strong><span>${t.avgDays} · ${t.days}</span></div>
      <div class="approval-stat"><strong>${Math.round(m.closedRate * 100)}%</strong><span>${t.closedRate}</span></div>
    </div>
    <div class="approval-slow">
      <div class="approval-slow-title">${t.slowest}</div>
      ${
        m.slowest
          .map(
            (x) =>
              `<div class="approval-slow-row"><span title="${esc(x.label)}">${esc(x.label)}</span><b>${x.days.toFixed(1)}d</b></div>`
          )
          .join("") || `<div class="empty">${t.empty}</div>`
      }
    </div>
  </div>`;
}

function mvpHtml(items) {
  if (!items.length) return `<div class="empty">${t.empty}</div>`;
  return `<ol class="mvp-list">${items
    .map(
      (row, index) => `<li>
        <span class="mvp-rank">${index + 1}</span>
        <span class="mvp-title" title="${esc(row["主题"])}">${esc(String(row["主题"] || "-").slice(0, 34))}</span>
        <span class="mvp-person">${esc(row["申请人"] || "")}</span>
        <b class="mvp-value">${fmt(row.benefit)}</b>
      </li>`
    )
    .join("")}</ol>`;
}

const VIEWS = ["otd", "business", "ops", "resources"];

function viewTabs(current) {
  const labels = {
    otd: t.viewOtd,
    business: t.viewBusiness,
    ops: t.viewOps,
    resources: t.viewResources,
  };
  return `<nav class="view-tabs">${VIEWS.map(
    (v) => `<button class="view-tab ${v === current ? "active" : ""}" data-view="${v}">${labels[v]}</button>`
  ).join("")}</nav>`;
}

function cockpitHtml() {
  const c = cfg();
  const m = compute();
  const sections = c.sections;
  const view = VIEWS.includes(state.view) ? state.view : "otd";
  const avgCost = m.avgCost >= 1000 ? `${(m.avgCost / 1000).toFixed(1)}s` : `${Math.round(m.avgCost)}ms`;

  const businessKpis = `<section class="kpi-strip">
    ${kpiCard(t.docs, fmt(m.docs), t.docsUnit, `${t.monthDocs} ${fmt(m.thisMonth)}`)}
    ${kpiCard(t.salesDocs, fmt(m.countByType["销售订单"] || 0), t.docsUnit, t.cumulative)}
    ${kpiCard(t.purchaseDocs, fmt(m.countByType["采购订单"] || 0), t.docsUnit, t.cumulative)}
    ${kpiCard(t.customers, fmt(m.customerCount), "", "")}
    ${kpiCard(t.activeOrgs, fmt(m.activeOrgs), "个", `${t.activeDays} ${fmt(m.activeDays)}`)}
    ${kpiCard(t.latestMonth, fmt(m.latestSales.count), t.docsUnit, `${m.latestSales.label}${m.yoy != null ? ` · ${t.yoy} ${(m.yoy * 100).toFixed(1)}%` : ""}`)}
  </section>`;

  const opsKpis = `<section class="kpi-strip">
    ${kpiCard(t.users, fmt(m.users), "人", `${t.normal} ${fmt(m.active)} / ${t.disabled} ${fmt(m.disabled)}`)}
    ${kpiCard(t.disabledUsers, fmt(m.disabled), "个")}
    ${kpiCard(t.schedules, fmt(m.schedules), "个")}
    ${kpiCard(t.closeBlocked, fmt(m.closeBlocked), "项")}
    ${kpiCard(t.ops7d, fmt(m.recentLogs), "次")}
    ${kpiCard(t.avgAudit, m.avgAuditHours.toFixed(1), "h", `${Math.round(m.auditedRate * 100)}% ${t.auditedRate}`)}
  </section>`;

  const stockKpis = `<section class="kpi-strip">
    ${kpiCard(t.stockItems, fmt(m.stockItems), "个", `${t.warehouses} ${fmt(m.warehouses)}`)}
    ${kpiCard(t.negStock, fmt(m.negStock), "项")}
    ${kpiCard(t.zeroStock, fmt(m.zeroStock), "个")}
    ${kpiCard(t.stockTotal, fmt(m.stockTotal), "件")}
  </section>`;

  const overview = `
    ${sections.analytics ? `<section class="hero">${heroHtml(m, c)}</section>` : ""}
    ${businessKpis}
    <section class="grid">
      ${panel(t.salesTrend, columnChart(m.salesMonth.map((r) => ({ label: r.label, count: c.showMoney ? r.amount : r.count })), "sales", true), "span-2")}
      ${panel(t.mix, bars(m.docTypes, t.empty), "span-1")}
      ${panel(t.closeProgress, closeProgress(m.closeModules), "span-2")}
      ${panel(t.audit, auditHtml(m), "span-1")}
    </section>`;

  const business = `
    ${businessKpis}
    <section class="grid">
      ${m.drillMonth
        ? `<div class="span-3 drill-bar">
            <span class="crumb" data-back="1">${t.allMonths}</span>
            <span class="crumb-sep">/</span>
            ${m.drillCustomer
              ? `<span class="crumb" data-back-month="${esc(m.drillMonth)}">${esc(m.drillMonth)}</span>
                 <span class="crumb-sep">/</span>
                 <strong>${esc(m.drillCustomer)}</strong>`
              : `<strong>${esc(m.drillMonth)}</strong>`}
            <button class="back-btn" data-back="${m.drillCustomer ? "month" : "1"}">${t.back}</button>
          </div>
          ${m.drillCustomer
            ? `<section class="kpi-strip">
                 ${kpiCard(t.volume, fmt(m.drillCustomerTotal), t.docsUnit, `${m.drillCustomerMonths.length} ${t.months}`)}
                 ${kpiCard(t.latestMonth, fmt(m.drillCustomerPeak?.count || 0), t.docsUnit, m.drillCustomerPeak?.label || "")}
               </section>
               ${panel(`${esc(m.drillCustomer)} · ${t.volume}`, columnChart(m.drillCustomerMonths, "customer"), "span-3")}`
            : `${panel(`${m.drillMonth} · ${t.drillCustomers}`, metricBars(m.drillCustomers, c.showMoney, t.empty, "customer"), "span-3")}`}`
        : `${panel(t.salesTrend + " · " + t.volume, columnChart(m.salesMonth.map((r) => ({ label: r.label, count: r.count })), "sales", true), "span-2")}
          ${panel(t.orgSplit, metricBars(m.latestOrg, c.showMoney, t.empty), "span-1")}
          ${panel(t.purchaseTrend + " · " + t.volume, columnChart(m.purchaseMonth.map((r) => ({ label: r.label, count: r.count })), "purchase"), "span-1")}
          ${panel(t.funnel, sankey(m.funnel), "span-1")}
          ${panel(t.partner, metricBars(m.topPartners.slice(0, 5), c.showMoney, t.empty), "span-1")}`}
      ${panel(t.region, `<div class="map-head">
           <div class="map-toggle">
             <button data-map="china" class="${state.mapMode !== "world" ? "active" : ""}">${t.mapChina}</button>
             <button data-map="world" class="${state.mapMode === "world" ? "active" : ""}">${t.mapWorld}</button>
           </div>
           <span class="map-note">${t.mapCoverage} ${m.mapCoverage}% · ${fmt(m.mapTotal)} ${t.shipments}${state.mapMode === "world" ? "" : ` · ${t.mapSource}`}</span>
         </div>${state.mapMode === "world" ? worldMap(m.countryRows) : chinaMap(m.regionRows)}`, "span-3")}
      ${panel(t.heat, heatmap(m.heatRows), "span-2")}
      ${panel(t.mix, bars(m.docTypes, t.empty), "span-1")}
    </section>`;

  const ops = `
    ${sections.analytics ? `<section class="hero">${heroHtml(m, c)}</section>` : ""}
    ${opsKpis}
    <section class="grid">
      ${panel(t.closeProgress, closeProgress(m.closeModules), "span-2")}
      ${panel(t.userStatus, donut(m.active, m.disabled), "span-1")}
      ${panel(t.trend, areaChart(m.trend), "span-2")}
      ${panel(t.topOps, bars(m.topOps, t.empty), "span-1")}
      ${panel(t.subsystems, bars(m.subsystems, t.empty), "span-1")}
      ${panel(t.audit, auditHtml(m), "span-1")}
      ${panel(t.approval, approvalHtml(m), "span-1")}
      ${panel(t.mvp, mvpHtml(m.mvps), "span-2")}
      ${panel(t.applicant, bars(m.applicants.slice(0, 5), t.empty), "span-1")}
      ${panel(t.dept, bars(m.depts.slice(0, 5), t.empty), "span-1")}
      ${panel(t.year, bars(m.years, t.empty), "span-1")}
      ${panel(t.system, bars(m.systems.slice(0, 5), t.empty), "span-1")}
    </section>`;

  const resources = `
    ${stockKpis}
    <section class="grid">
      ${panel(t.stock, bars(m.warehouseDist.slice(0, 5), t.empty), "span-2")}
      ${panel(t.topQty, bars(m.topQty.slice(0, 5), t.empty), "span-1")}
      ${panel(t.negStockList, negList(m.negStockRows), "span-3")}
    </section>`;

  const otd = `
    <section class="kpi-strip">
      ${kpiCard(t.avgLead, fmt(m.otd.leadDays), "天", `${t.orders} ${fmt(m.otd.orders)}`)}
      ${kpiCard(t.onTimeRate2, fmt(m.otd.onTimeRate), "%", `${t.delivered} ${fmt(m.otd.delivered)}`)}
      ${kpiCard(t.avgDelayDays, fmt(m.otd.avgDelay), "天")}
      ${kpiCard(t.invoicedOrders, fmt(m.otd.invoiced), t.docsUnit)}
    </section>

    <section class="stage-row">
      ${m.otdStages
        .map((stage) => {
          const tone = stage.rate >= 90 ? "good" : stage.rate >= 60 ? "warn" : "bad";
          return `<article class="stage-card tone-${tone}">
            <div class="stage-name">${esc(stage.name)}</div>
            <div class="stage-days"><b>${fmt(stage.days)}</b><span>天</span></div>
            <div class="stage-meta">${t.stageTarget} ${fmt(stage.target)} 天 · ${t.stageReach} ${fmt(stage.rate)}%</div>
            <div class="stage-bar"><i style="width:${Math.min(100, stage.rate)}%"></i></div>
          </article>`;
        })
        .join("")}
    </section>

    <section class="grid">
      ${panel(t.otdFunnel, sankey({ orders: m.otd.orders, shipped: m.otd.delivered, invoiced: m.otd.invoiced }), "span-1")}
      ${panel(t.otdLate, lateTable(m.otdLate), "span-2")}
    </section>`;

  const body = { otd, business, ops, resources }[view];

  return `<div class="cockpit">
    <header class="cockpit-head">
      <div>
        <h1>${esc(c.title)}</h1>
        <p>${sdkReady ? `${t.live} · ${state.tableNames.length || 6} TABLES` : t.demo}</p>
      </div>
      <div class="head-right">
        <span class="dot"></span>
        <span class="stamp">${t.updated} ${state.updatedAt ? state.updatedAt.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }) : "--:--"}</span>
        <button class="icon-btn" id="refresh-btn" title="${t.refresh}">⟳</button>
      </div>
    </header>
    ${viewTabs(view)}
    ${body}
    ${state.error ? `<div class="error">${esc(state.error)}</div>` : ""}
  </div>`;
}

function animateCounts() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  app.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.getAttribute("data-count")) || 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

const OTD_STAGE_META = [
  { key: "营销", icon: 1, target: 15, rateLabel: "达标率" },
  { key: "计划", icon: 2, target: 19, rateLabel: "订单满足率" },
  { key: "采购", icon: 3, target: 7, rateLabel: "准交率" },
  { key: "制造", icon: 4, target: 25, rateLabel: "达成率" },
  { key: "仓储", icon: 6, target: 18, rateLabel: "达成率" },
  { key: "结算", icon: 8, target: 7, rateLabel: "回款比例" },
];

function normDay(value) {
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "number") {
    const d = new Date(value);
    return Number.isFinite(d.getTime()) ? d.toISOString().slice(0, 10) : "";
  }
  const text = String(value).trim();
  const match = text.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (match) return `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}`;
  return text;
}

function daysBetween(a, b) {
  if (!a || !b) return null;
  const start = new Date(`${a}T00:00:00`);
  const end = new Date(`${b}T00:00:00`);
  const diff = (end - start) / 86400000;
  return Number.isFinite(diff) && diff >= 0 ? diff : null;
}

function numOr(value, fallback) {
  const n = Number(value);
  return value === null || value === undefined || value === "" || !Number.isFinite(n) ? fallback : n;
}

function otdRowsToMap(rows, key) {
  const map = {};
  (rows || []).forEach((row) => {
    const name = String(row[key] || "").trim();
    if (name) map[name] = row;
  });
  return map;
}

function otdHasFilters() {
  const f = state.otdFilters || {};
  return Boolean(f.company || f.customer || f.search || f.period);
}

function otdFilteredOrders() {
  const rows = state.otdOrders || [];
  const f = state.otdFilters || {};
  return rows.filter((row) => {
    if (f.company && row.company !== f.company) return false;
    if (f.customer && row.customer !== f.customer) return false;
    if (f.search && !row.bill.toLowerCase().includes(f.search.toLowerCase())) return false;
    if (f.period) {
      const days = Number(f.period);
      const cutoff = Date.now() - days * 86400000;
      const t = new Date(`${row.orderDate}T00:00:00`).getTime();
      if (Number.isFinite(t) && t < cutoff) return false;
    }
    return true;
  });
}

function otdMetrics(rows) {
  const approve = [];
  const fulfill = [];
  const invoice = [];
  let onTime = 0;
  let delivered = 0;
  let invoiced = 0;
  const delays = [];

  for (const row of rows) {
    const a = daysBetween(row.orderDate, row.approveDate);
    if (a !== null) approve.push(a);
    const f = daysBetween(row.orderDate, row.shipDate);
    if (f !== null) {
      fulfill.push(f);
      delivered += 1;
      if (row.dueDate) {
        const d = daysBetween(row.dueDate, row.shipDate);
        if (d === null || row.shipDate <= row.dueDate) onTime += 1;
        else delays.push(d);
      }
    }
    const i = daysBetween(row.shipDate, row.invoiceDate);
    if (i !== null) {
      invoice.push(i);
      invoiced += 1;
    }
  }

  const avg = (list) => (list.length ? list.reduce((s, v) => s + v, 0) / list.length : 0);
  return {
    orders: rows.length,
    delivered,
    invoiced,
    approveDays: avg(approve),
    fulfillDays: avg(fulfill),
    invoiceDays: avg(invoice),
    onTimeRate: delivered ? (onTime / delivered) * 100 : 0,
    avgDelay: delays.length ? delays.reduce((s, v) => s + v, 0) / delays.length : 0,
    lateCount: delays.length,
    leadDays: avg(fulfill),
  };
}

function otdViewMetrics() {
  const computed = otdMetrics(otdFilteredOrders());
  if (otdHasFilters()) return { ...computed, filtered: true };
  const kpi = otdRowsToMap(state.data && state.data.otdKpi, "指标");
  const stage = otdRowsToMap(state.data && state.data.otdStage, "阶段");
  return {
    ...computed,
    orders: numOr(kpi["订单数"] && kpi["订单数"]["数值"], computed.orders),
    delivered: numOr(kpi["已交付订单"] && kpi["已交付订单"]["数值"], computed.delivered),
    invoiced: numOr(kpi["已开票订单"] && kpi["已开票订单"]["数值"], computed.invoiced),
    leadDays: numOr(kpi["平均交付天数"] && kpi["平均交付天数"]["数值"], computed.leadDays),
    onTimeRate: numOr(kpi["准时交付率"] && kpi["准时交付率"]["数值"], computed.onTimeRate),
    avgDelay: numOr(kpi["平均超期天数"] && kpi["平均超期天数"]["数值"], computed.avgDelay),
    approveDays: numOr(stage["审核"] && stage["审核"]["平均天数"], computed.approveDays),
    fulfillDays: numOr(stage["出库"] && stage["出库"]["平均天数"], computed.fulfillDays),
    invoiceDays: numOr(stage["开票"] && stage["开票"]["平均天数"], computed.invoiceDays),
    filtered: false,
  };
}

function fmtStageDays(days) {
  const n = Number(days) || 0;
  return n > 0 && n < 10 ? n.toFixed(1) : String(Math.round(n));
}

function otdStageValue(meta, metrics) {
  if (meta.pending) return null;
  const stage = otdRowsToMap(state.data && state.data.otdStage, "阶段");
  const row = stage[meta.key];
  if (!row) return null;
  const status = String(row["状态"] || "").trim();
  if (status.includes("待接入")) return null;
  const days = numOr(row["平均天数"], 0);
  if (!(days > 0)) return null;
  const coverage = numOr(row["覆盖率"], 100);
  return {
    days,
    target: numOr(row["目标天数"], meta.target),
    rate: numOr(row["达成率"], 0),
    coverage,
    status,
    hint: `${row["指标口径"] || meta.key} · 覆盖率 ${coverage.toFixed(1)}% · ${row["数据来源"] || ""}`,
  };
}

function otdHeroMetrics(metrics) {
  const cover = metrics.orders ? (metrics.delivered / metrics.orders) * 100 : 0;
  const bill = metrics.delivered ? (metrics.invoiced / metrics.delivered) * 100 : 0;
  const late = metrics.filtered
    ? metrics.lateCount
    : Math.round(metrics.orders * (100 - metrics.onTimeRate) / 100);
  const tiles = [
    ["准时交付率", metrics.onTimeRate.toFixed(1), "%", `超期 ${fmt(late)} 张`, metrics.onTimeRate >= 90 ? "ok" : metrics.onTimeRate >= 70 ? "warn" : "bad"],
    ["平均超期", metrics.avgDelay.toFixed(1), "天", "仅统计已超期订单", metrics.avgDelay <= 7 ? "ok" : metrics.avgDelay <= 15 ? "warn" : "bad"],
    ["已交付", fmt(metrics.delivered), "张", `覆盖率 ${cover.toFixed(1)}%`, cover >= 80 ? "ok" : "warn"],
    ["已开票", fmt(metrics.invoiced), "张", `开票率 ${bill.toFixed(1)}%`, bill >= 80 ? "ok" : "warn"],
  ];
  return `<div class="otd-hero-metrics">${tiles
    .map(
      ([label, value, unit, note, tone]) => `<div class="otd-hero-metric is-${tone}">
        <div class="l">${label}</div>
        <div class="v">${value}<small>${unit}</small></div>
        <div class="n">${note}</div>
      </div>`
    )
    .join("")}</div>`;
}

const OTD_FLOW_STAGE = {
  销售订单: "营销",
  MPS计划: "计划",
  MRP计划: "计划",
  生产订单: "制造",
  生产领料: "制造",
  生产汇报: "制造",
  生产入库: "制造",
  发货通知: "仓储",
  销售出库: "仓储",
  应收单: "结算",
  销售发票: "结算",
  采购申请: "采购",
  采购订单: "采购",
  收料通知: "采购",
  采购入库: "采购",
  退货通知: "仓储",
  销售退货: "仓储",
  调拨申请: "仓储",
  直接调拨: "仓储",
};

function otdFlowCount(value) {
  const n = numOr(value, 0);
  if (n >= 100000) return `${(n / 10000).toFixed(1)}万`;
  return fmt(n);
}

function otdFlowNode(row) {
  const name = String(row["节点"] || "");
  const status = String(row["状态"] || "待接入");
  const count = numOr(row["单据数"], 0);
  const dwell = numOr(row["平均停留天数"], 0);
  const stage = OTD_FLOW_STAGE[name];
  const tone = status === "已接入" ? "is-ok" : status === "部分接入" ? "is-partial" : "is-pending";
  const overdue = numOr(row["超期数"], 0);
  return `<button class="otd-flow-node ${tone}" ${stage ? `data-flow-stage="${stage}"` : ""} title="${esc(`超期 ${fmt(overdue)} 张 · 单据 ${fmt(count)} 张 · ${row["口径"] || ""}`)}">
    <span class="fn-name">${esc(name)}</span>
    <b>${count ? otdFlowCount(count) : "—"}</b>
    <span class="fn-meta">${dwell ? `${dwell.toFixed(1)} 天` : "停留 —"}</span>
    <i class="fn-dot"></i>
  </button>`;
}

function otdFlowStrip() {
  const stage = otdRowsToMap(state.data && state.data.otdStage, "阶段");
  const order = ["营销", "计划", "采购", "制造", "仓储", "结算"];
  return `<div class="otd-flow-stages">${order
    .map((name) => {
      const row = stage[name] || {};
      const rate = numOr(row["达成率"], 0);
      const tone = rate < 60 ? "bad" : rate < 90 ? "warn" : "ok";
      return `<span><i>${name}</i><b>${numOr(row["平均天数"], 0).toFixed(1)}天</b><em class="${tone}">${rate.toFixed(0)}%</em></span>`;
    })
    .join("")}</div>`;
}

function otdFlowCard() {
  const rows = ((state.data && state.data.otdFlow) || []).slice().sort((a, b) => numOr(a["排序"], 0) - numOr(b["排序"], 0));
  const lanes = [
    ["主链", "主链", ""],
    ["采购", "采购支链", " is-branch"],
    ["逆向", "逆向", ""],
    ["调拨", "调拨", ""],
  ];
  return `<section class="otd-card otd-flow-card">
    <div class="otd-card-head">
      <h2>订单全流程 <span class="otd-scope">近 12 个月 · 真实单据链路</span></h2>
      <div class="otd-flow-legend">
        <span><i class="ok"></i>已接入</span>
        <span><i class="partial"></i>部分接入</span>
        <span><i class="pending"></i>待接入</span>
      </div>
    </div>
    ${otdFlowStrip()}
    ${
      rows.length
        ? lanes
            .map(([group, label, cls]) => {
              const nodes = rows.filter((row) => String(row["分组"]) === group);
              if (!nodes.length) return "";
              return `<div class="otd-flow-lane${cls}">
                <span class="otd-flow-lane-label">${label}</span>
                <div class="otd-flow-track">${nodes.map(otdFlowNode).join(`<span class="otd-flow-arrow">›</span>`)}</div>
              </div>`;
            })
            .join("")
        : `<div class="otd-empty">流程节点待灌数</div>`
    }
  </section>`;
}

function otdStageCards(metrics) {
  return `<div class="otd-stages">${OTD_STAGE_META.map((meta, index) => {
    const divider = index % 3 === 2 ? "" : " with-divider";
    const value = otdStageValue(meta, metrics);
    if (!value) {
      return `<div class="otd-stage pending${divider}">
        <span class="otd-ico otd-ico-${meta.icon}"></span>
        <div class="otd-stage-main">
          <div class="otd-stage-name">${meta.key}</div>
          <div class="otd-stage-value muted">待接入</div>
        </div>
        <div class="otd-stage-side">
          <div class="otd-stage-target">目标 <b>${meta.target}</b> 天</div>
          <div class="otd-stage-rate muted">数据源未接入</div>
        </div>
      </div>`;
    }
    const tone = value.rate < 60 ? "bad" : value.rate < 90 ? "warn" : "good";
    const rateLabel = meta.rateLabel || "达成率";
    return `<div class="otd-stage${divider}" data-stage="${meta.key}" title="${esc(value.hint || "")}">
      <span class="otd-ico otd-ico-${meta.icon}"></span>
      <div class="otd-stage-main">
        <div class="otd-stage-name">${meta.key}</div>
        <div class="otd-stage-value">${fmtStageDays(value.days)}<small>天</small></div>
      </div>
      <div class="otd-stage-side">
        <div class="otd-stage-target">目标 <b>${value.target}</b> 天</div>
        <div class="otd-stage-rate">${rateLabel} <b class="${tone}">${Math.round(value.rate)}%</b></div>
        ${value.coverage < 80 && meta.key !== "计划" ? `<div class="otd-stage-coverage">覆盖 ${Math.round(value.coverage)}%</div>` : ""}
      </div>
    </div>`;
  }).join("")}<span class="otd-stage-hline"></span></div>`;
}

function otdFunnelSteps(metrics) {
  return [
    { label: "已下单", value: metrics.orders },
    { label: "已出库", value: metrics.delivered },
    { label: "已开票", value: metrics.invoiced },
    { label: "已回款", pending: true },
    { label: "已核销", pending: true },
  ];
}

function otdFunnelBars(metrics) {
  const steps = otdFunnelSteps(metrics);
  const colors = ["#7A73FA", "#3D93FF", "#46B9EB", "#14ADB5", "#13BE46"];
  const shipRate = metrics.orders ? (metrics.delivered / metrics.orders) * 100 : 0;
  const billRate = metrics.delivered ? (metrics.invoiced / metrics.delivered) * 100 : 0;
  return `<div class="otd-funnel">
    <div class="otd-funnel-head">
      <div class="otd-funnel-badge">订单级</div>
      <div class="otd-funnel-note">
        <b>出库转化 ${shipRate.toFixed(1)}% · 开票转化 ${billRate.toFixed(1)}%</b>
        <span>准时率 ${metrics.onTimeRate.toFixed(1)}% · 平均超期 ${metrics.avgDelay.toFixed(1)} 天</span>
      </div>
    </div>
    <div class="otd-funnel-chart">${steps.map((step, index) => {
      const width = 100 - index * 6;
      return `<div class="otd-funnel-row">
        <div class="otd-funnel-track"><i class="${step.pending ? "pending" : ""}" style="width:${width}%;${step.pending ? "" : `background:${colors[index]}`}"></i></div>
        <div class="otd-funnel-label ${step.pending ? "muted" : ""}"><b>${step.label}</b><span>${step.pending ? "待接入" : fmt(step.value)}</span></div>
      </div>`;
    }).join("")}</div>
  </div>`;
}

function otdTableRows(rows) {
  let list = rows.slice();
  const status = state.otdStatusFilter || "";
  if (status === "正常") list = list.filter((row) => row.status === "正常");
  else if (status === "延误") list = list.filter((row) => row.status === "延误");
  else if (status === "未交付") list = list.filter((row) => row.status === "未交付");
  if (state.otdRiskOnly) list = list.filter((row) => row.delay > 0 || row.status === "延误");
  return list;
}

function otdTable(rows, limit = 6) {
  if (!rows.length) return `<div class="otd-empty">暂无符合条件的订单</div>`;
  return `<div class="otd-table-wrap" id="otd-track-scroll"><table class="otd-table otd-table-track">
    <colgroup><col style="width:13%"/><col style="width:12%"/><col style="width:13%"/><col style="width:10%"/><col style="width:10%"/><col style="width:10%"/><col style="width:10%"/><col style="width:8%"/><col style="width:5%"/><col style="width:9%"/></colgroup>
    <thead><tr>
      <th>订单号</th><th>客户</th><th>公司</th><th>订单日期</th><th>承诺交期</th>
      <th>出库日期</th><th>开票日期</th><th>当前节点</th><th>超期</th><th>状态</th>
    </tr></thead>
    <tbody>${rows.slice(0, limit).map((row) => `<tr data-bill="${esc(row.bill)}" class="${row.bill === state.otdSelected ? "selected" : ""}">
      <td class="mono">${esc(row.bill)}</td>
      <td class="ellipsis">${esc(row.customer)}</td>
      <td class="ellipsis">${esc(row.company)}</td>
      <td class="mono">${esc(row.orderDate)}</td>
      <td class="mono">${esc(row.dueDate || "—")}</td>
      <td class="mono">${esc(row.shipDate || "—")}</td>
      <td class="mono">${esc(row.invoiceDate || "—")}</td>
      <td>${esc(row.node || "—")}</td>
      <td class="mono ${row.delay > 0 ? "danger" : ""}">${row.delay > 0 ? `+${row.delay}` : "—"}</td>
      <td class="${row.status === "延误" ? "st-bad" : row.status === "未交付" ? "st-muted" : "st-ok"}">${esc(row.status || "—")}</td>
    </tr>`).join("")}</tbody>
  </table></div>`;
}

function otdLateRows() {
  const f = state.otdFilters || {};
  if (otdHasFilters()) {
    return otdFilteredOrders()
      .filter((row) => row.delay > 0)
      .sort((a, b) => b.delay - a.delay)
      .slice(0, 3)
      .map((row) => ({ bill: row.bill, customer: row.customer, due: row.dueDate, ship: row.shipDate, delay: row.delay }));
  }
  return ((state.data && state.data.otdLate) || [])
    .filter((row) => !f.search || String(row["订单号"] || "").toLowerCase().includes(f.search.toLowerCase()))
    .slice(0, 3)
    .map((row) => ({
      bill: String(row["订单号"] || ""),
      customer: String(row["客户"] || ""),
      due: String(row["承诺交期"] || ""),
      ship: String(row["实际出库"] || ""),
      delay: Number(row["超期天数"]) || 0,
    }));
}

function otdLateTable(rows) {
  if (!rows.length) return `<div class="otd-empty good">当前范围内没有超期订单</div>`;
  return `<div class="otd-table-wrap otd-table-wrap-late"><table class="otd-table otd-table-late">
    <colgroup><col style="width:24%"/><col style="width:20%"/><col style="width:15%"/><col style="width:15%"/><col style="width:12%"/><col style="width:14%"/></colgroup>
    <thead><tr><th>订单号</th><th>客户</th><th>承诺交期</th><th>实际出库</th><th>超期天数</th><th>状态</th></tr></thead>
    <tbody>${rows.map((row) => `<tr>
      <td class="mono">${esc(row.bill)}</td>
      <td class="ellipsis">${esc(row.customer)}</td>
      <td class="mono">${esc(row.due || "—")}</td>
      <td class="mono">${esc(row.ship || "—")}</td>
      <td class="mono danger">${row.delay > 0 ? `+${row.delay}` : "—"}</td>
      <td class="st-bad">延误</td>
    </tr>`).join("")}</tbody>
  </table></div>`;
}

function otdTimelineRow(rows) {
  return (
    rows.find((item) => item.bill === state.otdSelected) ||
    rows.find((item) => item.shipDate && item.invoiceDate) ||
    rows.find((item) => item.shipDate) ||
    rows[0] ||
    null
  );
}

function otdTimeline(rows) {
  const row = otdTimelineRow(rows);
  if (!row) return `<div class="otd-empty">暂无订单</div>`;
  const nodes = [
    { key: "下单", actual: row.orderDate },
    { key: "审核", actual: row.approveDate },
    { key: "出库", plan: row.dueDate, actual: row.shipDate },
    { key: "开票", actual: row.invoiceDate },
  ];
  const active = row.node || "";
  return `<div class="otd-timeline">
    <div class="otd-tl-line"></div>
    ${nodes.map((node) => {
      const done = Boolean(node.actual);
      const late = node.key === "出库" && row.delay > 0;
      const tone = done ? (late ? "warn" : "done") : "todo";
      const tag = (active === "已开票" && node.key === "开票") || (active === "已出库" && node.key === "出库") || (active === "待出库" && node.key === "出库") ? active : "";
      const note = node.key === "出库" && row.delay > 0 ? `超期 ${row.delay} 天` : node.key === "开票" && !node.actual ? "待开票" : "";
      return `<div class="otd-tl-node ${tone}">
        ${tag ? `<span class="otd-tl-tag">${esc(tag)}</span>` : ""}
        <div class="otd-tl-name">${node.key}</div>
        <span class="otd-tl-dot"></span>
        <div class="otd-tl-date"><span class="k">实际</span><b>${esc(node.actual || "—")}</b></div>
        ${node.plan ? `<div class="otd-tl-date"><span class="k">计划</span><b>${esc(node.plan)}</b></div>` : ""}
        ${note ? `<div class="otd-tl-note">${esc(note)}</div>` : ""}
      </div>`;
    }).join("")}
  </div>`;
}

const OTD_ORDER_FLOW = [
  "销售订单",
  "MPS计划",
  "MRP计划",
  "生产订单",
  "生产领料",
  "生产汇报",
  "生产入库",
  "发货通知",
  "销售出库",
  "应收单",
  "销售发票",
];

const OTD_MAP_STAGE = {
  销售订单: "营销",
  MPS计划订单: "计划",
  MRP计划订单: "计划",
  生产订单: "制造",
  生产领料: "制造",
  生产汇报: "制造",
  生产入库: "制造",
  发货通知单: "仓储",
  销售出库单: "仓储",
  应收单: "结算",
  销售增值税专用发票: "结算",
  采购申请单: "采购",
  采购订单: "采购",
  收料通知单: "采购",
  采购入库单: "采购",
  退货通知单: "仓储",
  销售退货单: "仓储",
  调拨申请单: "仓储",
  直接调拨单: "仓储",
};

const OTD_NODE_FLOW_KEY = {
  销售订单: "销售订单",
  MPS计划订单: "MPS计划",
  MRP计划订单: "MRP计划",
  生产订单: "生产订单",
  生产领料: "生产领料",
  生产汇报: "生产汇报",
  生产入库: "生产入库",
  发货通知单: "发货通知",
  销售出库单: "销售出库",
  应收单: "应收单",
  销售增值税专用发票: "销售发票",
  采购申请单: "采购申请",
  采购订单: "采购订单",
  收料通知单: "收料通知",
  采购入库单: "采购入库",
  退货通知单: "退货通知",
  销售退货单: "销售退货",
  调拨申请单: "调拨申请",
  直接调拨单: "直接调拨",
};

const OTD_NODE_DOC_META = {
  销售订单: {
    source: "otdOrder",
    filter: "订单号",
    cols: ["订单号", "客户", "订单日期", "承诺交期", "出库日期", "当前节点", "状态"],
    fields: ["订单号", "客户", "订单日期", "承诺交期", "出库日期", "当前节点", "状态"],
    widths: [18, 20, 12, 12, 12, 14, 12],
  },
  MPS计划订单: {
    source: "planDetail",
    filter: "销售订单号",
    cols: ["生产订单号", "销售订单号", "物料编码", "计划排程数量", "生产订单日期", "交付进度", "预警"],
    fields: ["生产订单号", "销售订单号", "物料编码", "计划排程数量", "生产订单日期", "交付进度", "预警"],
    widths: [17, 17, 14, 12, 14, 14, 12],
  },
  MRP计划订单: {
    source: "planDetail",
    filter: "销售订单号",
    cols: ["生产订单号", "销售订单号", "物料编码", "计划排程数量", "生产订单日期", "交付进度", "预警"],
    fields: ["生产订单号", "销售订单号", "物料编码", "计划排程数量", "生产订单日期", "交付进度", "预警"],
    widths: [17, 17, 14, 12, 14, 14, 12],
  },
  生产订单: {
    source: "productionDetail",
    filter: "销售订单号",
    fallback: true,
    cols: ["生产订单号", "物料编码", "计划数量", "入库数量", "实际开工", "实际完工", "交付进度", "预警"],
    fields: ["生产订单号", "物料编码", "计划数量", "入库数量", "实际开工", "实际完工", "交付进度", "预警"],
    widths: [17, 14, 11, 11, 13, 13, 11, 10],
    note: "生产订单未关联销售订单时，展示最新生产单据",
  },
  生产领料: { source: null, note: "生产领料单明细未接入，当前只统计单据数" },
  生产汇报: { source: null, note: "生产汇报单明细未接入" },
  生产入库: {
    source: "productionDetail",
    filter: "销售订单号",
    fallback: true,
    cols: ["生产订单号", "物料编码", "入库数量", "实际完工", "制造周期天数", "交付进度", "预警"],
    fields: ["生产订单号", "物料编码", "入库数量", "实际完工", "制造周期天数", "交付进度", "预警"],
    widths: [18, 15, 12, 14, 14, 14, 13],
    note: "生产订单未关联销售订单时，展示最新生产单据",
  },
  发货通知单: {
    source: "storageDetail",
    filter: "订单号",
    cols: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
    fields: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
    widths: [20, 22, 16, 14, 12, 16],
    note: "发货/出库明细",
  },
  销售出库单: {
    source: "storageDetail",
    filter: "订单号",
    cols: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
    fields: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
    widths: [20, 22, 16, 14, 12, 16],
  },
  应收单: {
    source: "settlementDetail",
    filter: "销售订单号",
    cols: ["应收单号", "客户", "应收日期", "应收金额", "已收款金额", "回款比例", "状态"],
    fields: ["应收单号", "客户", "应收日期", "应收金额", "已收款金额", "回款比例", "状态"],
    widths: [20, 22, 13, 13, 13, 10, 9],
    money: [3, 4],
  },
  销售增值税专用发票: {
    source: "settlementDetail",
    filter: "销售订单号",
    cols: ["应收单号", "客户", "应收日期", "应收金额", "回款比例", "状态"],
    fields: ["应收单号", "客户", "应收日期", "应收金额", "回款比例", "状态"],
    widths: [22, 24, 14, 14, 12, 14],
    money: [3],
    note: "按应收开票状态展示",
  },
  采购申请单: { source: null, note: "采购申请单明细未接入" },
  采购订单: {
    source: "purchaseDetail",
    cols: ["采购订单号", "供应商", "物料编码", "采购数量", "入库数量", "采购日期", "交付进度", "预警"],
    fields: ["采购订单号", "供应商", "物料编码", "采购数量", "入库数量", "采购日期", "交付进度", "预警"],
    widths: [15, 20, 14, 10, 10, 12, 10, 9],
    note: "按最新采购订单展示",
  },
  收料通知单: { source: null, note: "收料通知单明细未接入" },
  采购入库单: {
    source: "purchaseDetail",
    cols: ["采购订单号", "供应商", "物料编码", "入库数量", "首次入库日期", "交付进度"],
    fields: ["采购订单号", "供应商", "物料编码", "入库数量", "首次入库日期", "交付进度"],
    widths: [20, 24, 16, 12, 15, 13],
    note: "按最新采购订单展示",
  },
  退货通知单: {
    source: "returnDetail",
    cols: ["类型", "单据号", "日期", "往来单位", "物料", "数量", "原因"],
    fields: ["类型", "单据号", "日期", "往来单位", "物料", "数量", "原因"],
    widths: [12, 18, 13, 22, 15, 10, 10],
    note: "按最新退货单据展示",
  },
  销售退货单: {
    source: "returnDetail",
    cols: ["类型", "单据号", "日期", "往来单位", "物料", "数量", "原因"],
    fields: ["类型", "单据号", "日期", "往来单位", "物料", "数量", "原因"],
    widths: [12, 18, 13, 22, 15, 10, 10],
    note: "按最新退货单据展示",
  },
  调拨申请单: { source: null, note: "调拨明细未接入" },
  直接调拨单: { source: null, note: "调拨明细未接入" },
};

function otdDocTable(meta, rows) {
  const showMoney = cfg().showMoney;
  const widths = meta.widths || meta.cols.map(() => 100 / meta.cols.length);
  return `<div class="otd-doc-table-wrap"><table class="otd-table otd-table-doc">
    <colgroup>${widths.map((width) => `<col style="width:${width}%"/>`).join("")}</colgroup>
    <thead><tr>${meta.cols.map((col) => `<th>${col}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .map(
        (row) => `<tr>${meta.fields
          .map((field, index) => {
            let value = row[field];
            if (value === undefined || value === null || value === "") value = "—";
            if (meta.money && meta.money.includes(index) && !showMoney) value = "—";
            if (field === "状态" || field === "预警" || field === "交付进度") {
              const cls = ["延误", "超期", "未交付", "未回款"].includes(String(value))
                ? "st-bad"
                : ["正常", "已完工", "已回款"].includes(String(value))
                  ? "st-ok"
                  : "st-muted";
              return `<td class="${cls}">${esc(value)}</td>`;
            }
            return `<td>${esc(value)}</td>`;
          })
          .join("")}</tr>`
      )
      .join("")}</tbody>
  </table></div>`;
}

async function openOtdNodeDocs(name) {
  const token = ++nodeDocToken;
  const existing = document.getElementById("otd-node-doc");
  if (existing) existing.remove();
  const meta = OTD_NODE_DOC_META[name] || { source: null, note: "该节点明细待接入" };
  const stage = OTD_MAP_STAGE[name] || "";
  const flowKey = OTD_NODE_FLOW_KEY[name];
  const flowRow = ((state.data && state.data.otdFlow) || []).find((row) => String(row["节点"]) === flowKey);
  const count = flowRow ? numOr(flowRow["单据数"], 0) : 0;
  const data = state.data || {};
  const cachedRows = meta.source ? state.nodeDocs[meta.source] : null;
  let sourceRows = cachedRows || (meta.source ? data[meta.source] || [] : []);
  const totalRows = sourceRows.length;
  let rows = sourceRows;
  let matchCount = rows.length;
  let usedFallback = false;
  if (meta.filter && state.otdSelected) {
    const matched = rows.filter((row) => String(row[meta.filter] || "") === state.otdSelected);
    matchCount = matched.length;
    if (matched.length) rows = matched;
    else if (meta.fallback) {
      rows = sourceRows;
      usedFallback = true;
    } else {
      rows = matched;
    }
  }
  rows = rows.slice(0, 20);
  const canLoadMore = Boolean(!cachedRows && meta.source && meta.filter && state.otdSelected && matchCount === 0 && !usedFallback && sdkReady);
  const body = canLoadMore
    ? `<div class="otd-doc-empty">正在加载更多单据明细…</div>`
    : meta.source
      ? rows.length
        ? otdDocTable(meta, rows)
        : `<div class="otd-doc-empty">${state.otdSelected ? `当前订单 ${esc(state.otdSelected)} 在该节点暂无单据` : "当前没有可展示的单据"}</div>`
      : `<div class="otd-doc-empty">${esc(meta.note || "该节点明细待接入")}</div>`;
  const noteText = usedFallback
    ? "当前订单未匹配到明细，已展示最新单据；生产订单与销售订单关联待补"
    : meta.note || "单据明细为当前插件加载的样本，非全量导出";
  const overlay = document.createElement("div");
  overlay.id = "otd-node-doc";
  overlay.className = "otd-drawer-overlay";
  overlay.innerHTML = `<aside class="otd-drawer otd-doc-drawer">
    <div class="otd-drawer-head">
      <h2>${esc(name)} · 单据</h2>
      <button class="otd-drawer-close" id="otd-doc-close">×</button>
    </div>
    <div class="otd-drawer-body">
      <div class="otd-doc-meta">
        <span><i>当前订单</i><b>${esc(state.otdSelected || "全部")}</b></span>
        <span><i>节点全量单据</i><b>${fmt(count)} 张</b></span>
        <span><i>明细样本</i><b>${totalRows} 条${meta.filter && state.otdSelected ? `，匹配 ${matchCount} 条${usedFallback ? "，展示最新" : ""}` : ""}</b></span>
      </div>
      ${body}
      <div class="otd-doc-note">${esc(noteText)}</div>
      <div class="otd-doc-actions">
        ${stage ? `<button class="otd-analysis-btn" id="otd-doc-stage">进入${stage}阶段看板 →</button>` : ""}
      </div>
    </div>
  </aside>`;
  document.body.appendChild(overlay);
  const close = () => overlay.remove();
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.getElementById("otd-doc-close").addEventListener("click", close);
  const stageBtn = document.getElementById("otd-doc-stage");
  if (stageBtn) {
    stageBtn.addEventListener("click", () => {
      close();
      state.otdDrill = stage;
      state.otdAnalysis = "";
      state.otdDrillFilter = "";
      renderCockpit();
    });
  }
  if (canLoadMore) {
    try {
      const more = await readTableByName(cfg().tables[meta.source], 3000);
      if (token !== nodeDocToken) return;
      state.nodeDocs[meta.source] = more;
      openOtdNodeDocs(name);
    } catch (error) {
      if (token !== nodeDocToken) return;
      state.nodeDocs[meta.source] = [];
      openOtdNodeDocs(name);
    }
  }
}

function otdOrderFlow(row) {
  if (!row) return `<div class="otd-empty">暂无订单</div>`;
  const hasShip = Boolean(row.shipDate);
  const hasInvoice = Boolean(row.invoiceDate);
  const approved = Boolean(row.approveDate);
  const status = row.node || "";
  const currentKey = hasInvoice ? "销售增值税专用发票" : hasShip ? "应收单" : status === "待出库" ? "销售出库单" : "销售订单";

  const stateOf = (key) => {
    if (key === "销售订单") return { state: "done", text: row.orderDate };
    if (["MPS计划订单", "生产订单", "生产领料", "生产汇报", "生产入库"].includes(key)) {
      return {
        state: hasShip ? "done" : approved ? "doing" : "todo",
        text: hasShip ? "已流转" : approved ? "进行中" : "未开始",
      };
    }
    if (key === "发货通知单") {
      return {
        state: hasShip ? "done" : approved ? "doing" : "todo",
        text: hasShip ? "已流转" : approved ? "进行中" : "未开始",
      };
    }
    if (key === "销售出库单") {
      return {
        state: hasShip ? "done" : status === "待出库" ? "current" : "todo",
        text: hasShip ? row.shipDate : status === "待出库" ? "待出库" : "未开始",
      };
    }
    if (key === "应收单") {
      return {
        state: hasInvoice ? "done" : hasShip ? "current" : "todo",
        text: hasInvoice ? "已开票" : hasShip ? "待开票" : "未开始",
      };
    }
    if (key === "销售增值税专用发票") {
      return {
        state: hasInvoice ? "done" : "todo",
        text: hasInvoice ? row.invoiceDate : "待开票",
      };
    }
    return { state: "na", text: "按需" };
  };

  const nodes = [
    ["调拨申请单", 100, 40],
    ["直接调拨单", 300, 40],
    ["退货通知单", 700, 40],
    ["销售退货单", 900, 40],
    ["发货通知单", 500, 190],
    ["销售出库单", 700, 190],
    ["应收单", 900, 190],
    ["销售增值税专用发票", 1100, 190],
    ["销售订单", 100, 340],
    ["MPS计划订单", 300, 340],
    ["生产订单", 500, 340],
    ["生产领料", 700, 340],
    ["生产汇报", 900, 340],
    ["生产入库", 1100, 340],
    ["MRP计划订单", 300, 480],
    ["采购申请单", 500, 480],
    ["采购订单", 700, 480],
    ["收料通知单", 900, 480],
    ["采购入库单", 1100, 480],
  ];

  const paths = [
    ["M100 312 V96"],
    ["M100 218 H420"],
    ["M180 68 H220"],
    ["M300 96 V130 H500 V162", true],
    ["M780 68 H820"],
    ["M700 96 V162"],
    ["M700 162 V96"],
    ["M900 96 V162"],
    ["M580 218 H620"],
    ["M780 218 H820"],
    ["M980 218 H1020"],
    ["M180 368 H220"],
    ["M380 368 H420"],
    ["M580 368 H620"],
    ["M780 368 H820"],
    ["M980 368 H1020"],
    ["M300 396 V452"],
    ["M380 508 H420"],
    ["M580 508 H620"],
    ["M780 508 H820"],
    ["M980 508 H1020"],
  ];

  const currentTag = currentKey === "销售增值税专用发票" ? "已开票" : currentKey === "应收单" ? "待开票" : currentKey === "销售出库单" ? "待出库" : status || "当前";
  const chips = [
    ["订单交付", `${row.shipDate ? Math.max(0, Math.round(daysBetween(row.orderDate, row.shipDate) || 0)) : "—"} 天`],
    ["当前节点", currentTag],
    ["承诺交期", row.dueDate || "—"],
    ["客户", row.customer || "—"],
  ];

  return `<div class="otd-map-meta">${chips
    .map(([label, value]) => `<span><i>${label}</i><b>${esc(value)}</b></span>`)
    .join("")}</div>
  <div class="otd-process-map">
    <svg class="otd-map-lines" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <marker id="otd-map-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 z" fill="#98a2b3"></path>
        </marker>
      </defs>
      <line x1="20" y1="272" x2="1180" y2="272" stroke="#d0d5dd" stroke-width="1" stroke-dasharray="2 6" opacity=".55"></line>
      ${paths
        .map(
          ([d, dashed]) =>
            `<path d="${d}" fill="none" stroke="#b8c0cc" stroke-width="1.2"${dashed ? ` stroke-dasharray="4 4"` : ""} marker-end="url(#otd-map-arrow)"></path>`
        )
        .join("")}
    </svg>
    ${nodes
      .map(([key, x, y]) => {
        const item = stateOf(key);
        return `<button type="button" class="otd-map-node is-${item.state}${key === currentKey ? " is-current" : ""}" data-map-node="${key}" title="点击查看对应单据" style="left:${(x / 12).toFixed(2)}%;top:${(y / 5.6).toFixed(2)}%">
          ${key === currentKey ? `<span class="otd-map-badge">${esc(currentTag)}</span>` : ""}
          <div class="otd-map-name">${key}</div>
          <div class="otd-map-state">${esc(item.text)}</div>
        </button>`;
      })
      .join("")}
    <span class="otd-map-label" style="left:24%;top:21.5%">无关联单据</span>
    <span class="otd-map-label is-vertical" style="left:1.2%;top:33%">寄售销售订单</span>
  </div>
  <div class="otd-map-note">主链按当前订单进度着色；采购、退货、调拨分支为按需节点，暂不参与进度计算。</div>`;
}

function otdNodeCard(rows) {
  const row = otdTimelineRow(rows);
  return `<section class="otd-card otd-card-node" id="otd-node-card">
    <div class="otd-card-head">
      <h2>节点追踪 <span class="otd-scope">${row ? esc(row.bill) : "—"}</span></h2>
    </div>
    ${otdOrderFlow(row)}
  </section>`;
}

function startOtdTrackAutoScroll() {
  if (otdTrackTimer) {
    clearInterval(otdTrackTimer);
    otdTrackTimer = null;
  }
  const wrap = document.getElementById("otd-track-scroll");
  if (!wrap) return;
  const rows = Array.from(wrap.querySelectorAll("tbody tr"));
  if (rows.length <= 6) return;
  let index = 0;
  let paused = false;
  const step = () => {
    if (paused || Date.now() < otdTrackPausedUntil) return;
    index = (index + 1) % rows.length;
    const row = rows[index];
    const top = wrap.scrollTop + row.getBoundingClientRect().top - wrap.getBoundingClientRect().top - 34;
    wrap.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };
  otdTrackTimer = setInterval(step, 2800);
  wrap.addEventListener("mouseenter", () => { paused = true; });
  wrap.addEventListener("mouseleave", () => { paused = false; });
  wrap.addEventListener("pointerdown", () => { paused = true; });
  wrap.addEventListener("focusin", () => { paused = true; });
  wrap.addEventListener("focusout", () => { paused = false; });
}

function otdOptions(list, selected, allLabel = "全部") {
  return [`<option value="">${allLabel}</option>`]
    .concat(
      list.map(
        (item) => `<option value="${esc(item)}" ${item === selected ? "selected" : ""}>${esc(item)}</option>`
      )
    )
    .join("");
}

function renderOtdPage() {
  if (otdTrackTimer) {
    clearInterval(otdTrackTimer);
    otdTrackTimer = null;
  }
  window.scrollTo(0, 0);
  const all = state.otdOrders || [];
  const rows = otdFilteredOrders();
  const metrics = otdViewMetrics();
  const filters = state.otdFilters || {};
  const companies = [...new Set(all.map((row) => row.company).filter(Boolean))].slice(0, 40);
  const customers = [...new Set(all.map((row) => row.customer).filter(Boolean))].slice(0, 60);
  const updateDate = state.updatedAt
    ? state.updatedAt.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })
    : "—";
  const targetLead = 45;
  const reach = Math.min(100, Math.round((targetLead / Math.max(metrics.leadDays, 0.1)) * 100));
  const tableRows = otdTableRows(rows);
  const timelineRow = otdTimelineRow(rows);
  const shippedDays = timelineRow && timelineRow.shipDate ? daysBetween(timelineRow.orderDate, timelineRow.shipDate) : null;
  const scope = otdHasFilters() ? "筛选结果 · 订单明细样本" : "近 12 个月";
  const funnel = otdFunnelBars(metrics);
  app.innerHTML = `<div class="otd-app">
    <div class="otd-canvas">
      ${state.error ? `<div class="otd-error">数据读取失败：${esc(state.error)} · 已加载 ${esc((state.tableNames || []).length)} 张表</div>` : ""}
      <header class="otd-header">
        <div class="otd-heading">
          <h1>OTD 全生命周期</h1>
          <div class="otd-updated">数据更新日期：${updateDate}${sdkReady ? "" : `<span class="otd-demo">本地演示</span>`}</div>
        </div>
        <div class="otd-filters">
          <label><span>公司</span><select id="f-company">${otdOptions(companies, filters.company)}</select></label>
          <label><span>客户</span><select id="f-customer">${otdOptions(customers, filters.customer)}</select></label>
          <label><span>订单号</span><input id="f-search" value="${esc(filters.search || "")}" placeholder="输入订单号" /></label>
          <label><span>期间</span><select id="f-period">
            <option value="" ${!filters.period ? "selected" : ""}>近 12 个月</option>
            <option value="180" ${filters.period === "180" ? "selected" : ""}>近 6 个月</option>
            <option value="90" ${filters.period === "90" ? "selected" : ""}>近 3 个月</option>
          </select></label>
          ${otdHasFilters() ? `<button class="otd-reset" id="f-reset">重置</button>` : ""}
        </div>
        <button class="otd-analysis-btn" id="otd-analysis-btn">分析目录</button>
      </header>

      <section class="otd-hero">
        <div class="otd-big">
          <svg class="otd-big-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 3.5h7.2L19 8.2V20.5H7z" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M14 3.8V8.3h4.2M9.6 12h6.2M9.6 15.4h6.2M9.6 18.6h4.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <div class="otd-big-label">订单平均交付天数</div>
          <div class="otd-big-value">${metrics.leadDays.toFixed(1)}<small>天</small></div>
          <div class="otd-big-lines">
            <div>订单数：${fmt(metrics.orders)} 张</div>
            <div>目标：${targetLead} 天</div>
            <div>达成率：${reach}%</div>
          </div>
        </div>
        ${otdStageCards(metrics)}
      </section>

      <section class="otd-row">
        <div class="otd-card otd-card-funnel">
          <div class="otd-card-head"><h2>订单漏斗模型</h2></div>
          ${funnel}
        </div>
        <div class="otd-card otd-card-track">
          <div class="otd-card-head">
            <h2>订单追踪 <span class="otd-scope">${scope}</span></h2>
            <div class="otd-card-tools">
              <label class="otd-mini"><span>状态</span><select id="f-status">
                <option value="" ${!state.otdStatusFilter ? "selected" : ""}>全部</option>
                <option value="正常" ${state.otdStatusFilter === "正常" ? "selected" : ""}>正常</option>
                <option value="延误" ${state.otdStatusFilter === "延误" ? "selected" : ""}>延误</option>
                <option value="未交付" ${state.otdStatusFilter === "未交付" ? "selected" : ""}>未交付</option>
              </select></label>
              <label class="otd-check"><input type="checkbox" id="f-risk" ${state.otdRiskOnly ? "checked" : ""}/><span class="otd-radio"></span>仅看有风险</label>
            </div>
          </div>
          ${otdTable(tableRows, 40)}
        </div>
      </section>

      ${otdNodeCard(rows)}
    </div>
  </div>`;

  const bind = (id, key, parse) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", () => {
      state.otdFilters = { ...(state.otdFilters || {}), [key]: parse ? parse(el.value) : el.value };
      state.otdSelected = "";
      renderOtdPage();
    });
  };
  bind("f-company", "company");
  bind("f-customer", "customer");
  bind("f-period", "period");

  const status = document.getElementById("f-status");
  if (status) {
    status.addEventListener("change", () => {
      state.otdStatusFilter = status.value;
      renderOtdPage();
    });
  }
  const risk = document.getElementById("f-risk");
  if (risk) {
    risk.addEventListener("change", () => {
      state.otdRiskOnly = risk.checked;
      renderOtdPage();
    });
  }
  const reset = document.getElementById("f-reset");
  if (reset) {
    reset.addEventListener("click", () => {
      state.otdFilters = {};
      state.otdStatusFilter = "";
      state.otdRiskOnly = false;
      state.otdSelected = "";
      renderOtdPage();
    });
  }

  const search = document.getElementById("f-search");
  if (search) {
    let timer = null;
    search.addEventListener("input", () => {
      const value = search.value;
      state.otdFilters = { ...(state.otdFilters || {}), search: value };
      clearTimeout(timer);
      timer = setTimeout(() => {
        renderOtdPage();
        const next = document.getElementById("f-search");
        if (next) {
          next.focus();
          next.setSelectionRange(value.length, value.length);
        }
      }, 220);
    });
  }

  app.querySelectorAll("tr[data-bill]").forEach((tr) => {
    tr.addEventListener("click", () => {
      const bill = tr.getAttribute("data-bill") || "";
      state.otdSelected = bill;
      otdTrackPausedUntil = Date.now() + 8000;
      app.querySelectorAll("#otd-track-scroll tbody tr").forEach((row) => {
        row.classList.toggle("selected", row === tr);
      });
      const card = document.getElementById("otd-node-card");
      if (card) {
        card.outerHTML = otdNodeCard(rows);
        const updated = document.getElementById("otd-node-card");
        if (updated) updated.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  app.querySelectorAll("[data-stage]").forEach((el) => {
    el.addEventListener("click", () => {
      state.otdDrill = el.getAttribute("data-stage") || "";
      state.otdDrillFilter = "";
      renderCockpit();
    });
  });

  app.querySelectorAll("[data-flow-stage]").forEach((node) => {
    node.addEventListener("click", () => {
      const stage = node.getAttribute("data-flow-stage");
      if (!stage) return;
      state.otdDrill = stage;
      state.otdAnalysis = "";
      state.otdDrillFilter = "";
      renderCockpit();
    });
  });

  const analysisBtn = document.getElementById("otd-analysis-btn");
  if (analysisBtn) analysisBtn.addEventListener("click", openAnalysisDrawer);

  startOtdTrackAutoScroll();

  if (sdkReady) dash.setRendered().catch(() => {});
}

function mapOtdOrders(rows) {
  return (rows || []).map((row) => ({
    bill: String(row["订单号"] || ""),
    customer: String(row["客户"] || ""),
    company: String(row["公司"] || ""),
    orderDate: normDay(row["订单日期"]),
    dueDate: normDay(row["承诺交期"]),
    approveDate: normDay(row["审核日期"]),
    shipDate: normDay(row["出库日期"]),
    invoiceDate: normDay(row["开票日期"]),
    node: String(row["当前节点"] || ""),
    status: String(row["状态"] || ""),
    delay: Number(row["超期天数"]) || 0,
  }));
}

const OTD_DRILL_META = {
  营销: { cards: ["预测数量和金额", "数量金额占比", "客户金额占比"], table: "营销明细", dataKey: "orders" },
  计划: { cards: ["预测数量和金额", "齐套关键物料", "库存周转天数"], table: "计划明细", dataKey: "orders" },
  采购: { cards: ["采购数量和金额", "准交率", "仓退/验退分布"], table: "采购订单明细", dataKey: "orders" },
  制造: { cards: ["制造达成趋势", "生产进度分布", "损耗分析"], table: "制造明细", dataKey: "delivered" },
  仓储: { cards: ["仓储任务分布", "准交率", "库龄分布"], table: "库存任务明细", dataKey: "delivered" },
  结算: { cards: ["结算金额分布", "销售变现天数", "利润变化趋势"], table: "结算明细", dataKey: "invoiced" },
};

function otdDrillCard(title, body) {
  return `<div class="otd-drill-card"><h3>${esc(title)}</h3>${body}</div>`;
}

function otdDrillMonthly(rows, key) {
  const map = {};
  for (const row of rows) {
    const day = key === "delivered" ? row.shipDate : key === "invoiced" ? row.invoiceDate : row.orderDate;
    if (!day) continue;
    const month = day.slice(0, 7);
    map[month] = (map[month] || 0) + 1;
  }
  const months = Object.keys(map).sort().slice(-10);
  if (!months.length) return `<div class="otd-empty">暂无数据</div>`;
  const max = Math.max(...months.map((month) => map[month]), 1);
  const legend = key === "delivered" ? "出库订单 · 按出库月份" : key === "invoiced" ? "开票订单 · 按开票月份" : "订单数 · 按订单月份";
  return `<div class="otd-drill-chart">${months
    .map((month) => {
      const value = map[month];
      const height = Math.max(7, Math.round((value / max) * 100));
      return `<div class="otd-drill-bar" style="height:${height}%"><b>${value}</b><span>${month.slice(5)}</span></div>`;
    })
    .join("")}</div><div class="otd-drill-legend">${legend}</div>`;
}

function otdDrillStatus(metrics) {
  const total = Math.max(metrics.orders, 1);
  const items = [
    ["待出库", Math.max(metrics.orders - metrics.delivered, 0), "#C9CED6"],
    ["已出库", Math.max(metrics.delivered - metrics.invoiced, 0), "#2B6CFF"],
    ["已开票", metrics.invoiced, "#12A150"],
  ];
  return `<div class="otd-drill-hbars">${items
    .map(
      ([label, value, color]) => `<div class="otd-drill-hbar">
        <span>${label}</span>
        <div class="track"><i style="width:${((value / total) * 100).toFixed(1)}%;background:${color}"></i></div>
        <b>${fmt(value)}</b>
      </div>`
    )
    .join("")}</div><div class="otd-drill-legend">当前节点分布 · 近 12 个月</div>`;
}

function otdDrillCustomers(rows) {
  const map = new Map();
  for (const row of rows) {
    if (!row.customer) continue;
    map.set(row.customer, (map.get(row.customer) || 0) + 1);
  }
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (!top.length) return `<div class="otd-empty">暂无数据</div>`;
  const max = Math.max(...top.map((item) => item[1]), 1);
  return `<div class="otd-drill-hbars">${top
    .map(
      ([name, value]) => `<div class="otd-drill-hbar">
        <span title="${esc(name)}">${esc(name)}</span>
        <div class="track"><i style="width:${((value / max) * 100).toFixed(1)}%;background:#2B6CFF"></i></div>
        <b>${value}</b>
      </div>`
    )
    .join("")}</div><div class="otd-drill-legend">TOP 客户 · 订单样本</div>`;
}

function otdDrillTreemap(rows) {
  const map = new Map();
  for (const row of rows) {
    const customer = row.customer || "其他";
    map.set(customer, (map.get(customer) || 0) + 1);
  }
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (!top.length) return `<div class="otd-empty">暂无数据</div>`;
  const colors = ["#F6C453", "#EFA13C", "#37B7B0", "#3FAE7A", "#7A73FA", "#9C8CF5", "#4A90E2", "#8A94A6"];
  return `<div class="otd-drill-treemap">${top
    .map(
      ([name, value], index) => `<div class="tile" style="background:${colors[index % colors.length]}">
        <b title="${esc(name)}">${esc(name)}</b>
        <span>${value}</span>
      </div>`
    )
    .join("")}</div><div class="otd-drill-legend">客户金额占比 · 订单数（金额已隐藏）</div>`;
}

function otdDrillMonthlyField(rows, field, legend) {
  const map = {};
  for (const row of rows) {
    const day = String(row[field] || "");
    if (!day) continue;
    const month = day.slice(0, 7);
    map[month] = (map[month] || 0) + 1;
  }
  const months = Object.keys(map).sort().slice(-10);
  if (!months.length) return `<div class="otd-empty">暂无数据</div>`;
  const max = Math.max(...months.map((month) => map[month]), 1);
  return `<div class="otd-drill-chart">${months
    .map((month) => {
      const value = map[month];
      const height = Math.max(7, Math.round((value / max) * 100));
      return `<div class="otd-drill-bar" style="height:${height}%"><b>${value}</b><span>${month.slice(5)}</span></div>`;
    })
    .join("")}</div><div class="otd-drill-legend">${legend}</div>`;
}

function otdDrillGauge(value, unit, note, bar) {
  const pct = Math.max(0, Math.min(100, Number(bar) || 0));
  return `<div class="otd-drill-gauge">
    <div class="big">${value}<small>${unit}</small></div>
    <div class="track"><i style="width:${pct.toFixed(1)}%"></i></div>
    <div class="note">${esc(note)}</div>
  </div>`;
}

function otdDrillProgress(rows) {
  const map = {};
  for (const row of rows) {
    const key = String(row["交付进度"] || "待接入");
    map[key] = (map[key] || 0) + 1;
  }
  const items = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (!items.length) return `<div class="otd-empty">暂无数据</div>`;
  const max = Math.max(...items.map((item) => item[1]), 1);
  return `<div class="otd-drill-hbars">${items
    .map(
      ([label, value]) => `<div class="otd-drill-hbar">
        <span>${esc(label)}</span>
        <div class="track"><i style="width:${((value / max) * 100).toFixed(1)}%;background:#2B6CFF"></i></div>
        <b>${value}</b>
      </div>`
    )
    .join("")}</div><div class="otd-drill-legend">生产订单 · 交付进度</div>`;
}

function otdDrillPlaceholder(note) {
  return `<div class="otd-drill-placeholder">
    <div class="mark">◌</div>
    <div class="t">数据源待接入</div>
    <div class="n">${esc(note)}</div>
  </div>`;
}

function otdDrillFirst(stage, baseRows, orderRows) {
  const base = baseRows || [];
  const monthly = (state.data && state.data.salesMonth) || [];
  if (stage === "营销") {
    return monthly.length ? otdDrillComboSeries(monthly, "订单数") : otdDrillCombo(orderRows);
  }
  if (stage === "计划") {
    const rows = ((state.data && state.data.otdMonth) || []).filter((row) => row["阶段"] === "计划");
    if (rows.length) return otdDrillComboSeries(rows, "计划排程");
    return base.length ? otdDrillComboField(base, "生产订单日期", "计划排程") : `<div class="otd-empty">明细表待灌数</div>`;
  }
  if (stage === "采购") {
    const rows = (state.data && state.data.purchaseMonth) || [];
    return rows.length ? otdDrillComboSeries(rows, "采购订单数 · 金额已隐藏") : base.length ? otdDrillComboField(base, "采购日期", "采购订单数 · 金额已隐藏") : `<div class="otd-empty">明细表待灌数</div>`;
  }
  if (stage === "制造") {
    const rows = ((state.data && state.data.otdMonth) || []).filter((row) => row["阶段"] === "制造");
    if (rows.length) return otdDrillComboSeries(rows, "生产订单数");
    return base.length ? otdDrillComboField(base, "生产日期", "生产订单数") : `<div class="otd-empty">明细表待灌数</div>`;
  }
  if (stage === "仓储") {
    const rows = (state.data && state.data.outstockMonth) || [];
    return rows.length ? otdDrillComboSeries(rows, "出库订单数") : base.length ? otdDrillComboField(base, "出库日期", "出库订单数") : `<div class="otd-empty">明细表待灌数</div>`;
  }
  if (stage === "结算") {
    const rows = (state.data && state.data.receivableMonth) || [];
    return rows.length ? otdDrillComboSeries(rows, "应收单数 · 金额已隐藏") : base.length ? otdDrillComboField(base, "应收日期", "应收单数 · 金额已隐藏") : `<div class="otd-empty">明细表待灌数</div>`;
  }
  return otdDrillMonthly(orderRows, "orders");
}

function otdDrillCombo(rows) {
  const map = {};
  for (const row of rows) {
    if (!row.orderDate) continue;
    const month = row.orderDate.slice(0, 7);
    map[month] = (map[month] || 0) + 1;
  }
  const months = Object.keys(map).sort().slice(-10);
  if (!months.length) return `<div class="otd-empty">暂无数据</div>`;
  return otdDrillComboHtml(months, months.map((month) => map[month]), "订单数");
}

function otdDrillComboField(rows, field, label) {
  const map = {};
  for (const row of rows) {
    const day = String(row[field] || "");
    if (!day) continue;
    const month = day.slice(0, 7);
    map[month] = (map[month] || 0) + 1;
  }
  const months = Object.keys(map).sort().slice(-10);
  if (!months.length) return `<div class="otd-empty">暂无数据</div>`;
  return otdDrillComboHtml(months, months.map((month) => map[month]), label);
}

function otdDrillComboHtml(months, values, label) {
  const max = Math.max(...values, 1);
  const total = values.reduce((sum, value) => sum + value, 0) || 1;
  let acc = 0;
  const points = values
    .map((value, index) => {
      acc += value;
      const x = (index / Math.max(months.length - 1, 1)) * 100;
      const y = 100 - (acc / total) * 100;
      return `${x},${y}`;
    })
    .join(" ");
  return `<div class="otd-combo">
    <div class="otd-combo-bars">${values
      .map((value) => `<div class="otd-combo-bar" style="height:${Math.max(6, (value / max) * 100)}%"><b>${value}</b></div>`)
      .join("")}</div>
    <svg class="otd-combo-line" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${points}" fill="none" stroke="#EFA13C" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>
    <div class="otd-combo-x">${months.map((month) => `<span>${month.slice(5)}</span>`).join("")}</div>
  </div><div class="otd-drill-legend"><i style="background:#2B6CFF"></i>${esc(label)} <i style="background:#EFA13C"></i>累计占比</div>`;
}

function otdDrillComboSeries(rows, label) {
  const map = {};
  for (const row of rows) {
    const month = String(row["月份"] || "");
    if (month) map[month] = numOr(row["单量"], 0);
  }
  const months = Object.keys(map).sort().slice(-12);
  if (!months.length) return `<div class="otd-empty">暂无数据</div>`;
  return otdDrillComboHtml(months, months.map((month) => map[month]), label);
}

function otdDrillSecond(stage, stageMap, metrics, baseRows, drillRows) {
  const get = (name) => stageMap[name] || {};
  const rate = (row) => numOr(row["达成率"], 0);
  if (stage === "营销") {
    const monthly = (state.data && state.data.salesMonth) || [];
    return monthly.length ? otdDrillComboSeries(monthly, "订单数") : otdDrillCombo(drillRows);
  }
  if (stage === "计划") return otdDrillPlaceholder("金蝶无齐套/库存水位时间戳");
  if (stage === "采购") {
    return otdDrillGauge(rate(get("采购")).toFixed(1), "%", "≤7天入库 · 采购订单→首次入库", rate(get("采购")));
  }
  if (stage === "制造") return otdDrillProgress(baseRows || []);
  if (stage === "仓储") {
    return otdDrillGauge(rate(get("仓储")).toFixed(1), "%", "≤18天出库 · 订单→出库", rate(get("仓储")));
  }
  if (stage === "结算") {
    const settle = get("结算");
    const days = numOr(settle["平均天数"], 0);
    return otdDrillGauge(days.toFixed(1), "天", "出库→开票 · 金额已隐藏", Math.min(100, (days / 45) * 100));
  }
  return otdDrillStatus(metrics);
}

function otdDrillThird(stage, baseRows, orderRows) {
  if (stage === "营销") return otdDrillTreemap(orderRows);
  if (stage === "计划") {
    const rows = (state.data && state.data.turnover) || [];
    if (rows.length) return otdAnalysisTurnover(rows, true);
  }
  if (stage === "采购") {
    const rows = (state.data && state.data.aggReturn) || [];
    if (rows.length) return otdAnalysisReturn(rows);
  }
  if (stage === "制造") {
    const rows = (state.data && state.data.loss) || [];
    if (rows.length) return otdAnalysisLoss(rows);
  }
  if (stage === "仓储") {
    const rows = (state.data && state.data.inventoryAge) || [];
    if (rows.length) return otdAnalysisAge(rows);
  }
  if (stage === "结算") {
    const sales = (state.data && state.data.salesMonth) || [];
    const purchase = (state.data && state.data.purchaseMonth) || [];
    if (sales.length) return otdAnalysisProfit(sales, purchase);
  }
  const titles = {
    计划: "库存周转天数",
    采购: "仓退/验退分布",
    制造: "损耗分析",
    仓储: "库龄分布",
    结算: "利润变化趋势",
  };
  return otdDrillPlaceholder(`${titles[stage] || "指标"} 当前没有对应数据源`);
}

function otdDrillStatusOptions(stage) {
  if (stage === "营销") return ["全部", "正常", "延误", "未交付"];
  if (stage === "计划" || stage === "采购" || stage === "制造") return ["全部", "正常", "超期"];
  if (stage === "仓储") return ["全部", "正常", "延误"];
  if (stage === "结算") return ["全部", "已回款", "部分回款", "未回款"];
  return ["全部"];
}

function otdDrillBaseTable(stage, rows, filter) {
  const configs = {
    计划: {
      cols: ["销售订单号", "生产订单号", "物料编码", "数量", "销售订单日期", "生产订单日期", "计划周期天数", "预警"],
      fields: ["销售订单号", "生产订单号", "物料编码", "数量", "销售订单日期", "生产订单日期", "计划周期天数", "预警"],
      alert: "预警",
    },
    采购: {
      cols: ["采购订单号", "供应商", "物料编码", "采购日期", "采购数量", "入库数量", "未交量", "采购周期天数", "预警"],
      fields: ["采购订单号", "供应商", "物料编码", "采购日期", "采购数量", "入库数量", "未交量", "采购周期天数", "预警"],
      alert: "预警",
    },
    制造: {
      cols: ["生产订单号", "物料编码", "计划数量", "入库数量", "实际开工", "实际完工", "制造周期天数", "预警"],
      fields: ["生产订单号", "物料编码", "计划数量", "入库数量", "实际开工", "实际完工", "制造周期天数", "预警"],
      alert: "预警",
    },
    仓储: {
      cols: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
      fields: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
      alert: "状态",
    },
    结算: {
      cols: ["应收单号", "客户", "应收日期", "应收金额", "已收款金额", "回款比例", "核销状态"],
      fields: ["应收单号", "客户", "应收日期", "应收金额", "已收款金额", "回款比例", "核销状态"],
      alert: "状态",
      money: [3, 4],
    },
  };
  const config = configs[stage];
  if (!config) return `<div class="otd-empty">暂无明细</div>`;
  let list = rows.slice();
  if (filter && filter !== "全部") {
    list = list.filter((row) => String(row[config.alert] || "") === filter);
  }
  if (!list.length) return `<div class="otd-empty">暂无符合条件的明细</div>`;
  const showMoney = cfg().showMoney;
  const width = (100 / config.cols.length).toFixed(2);
  return `<div class="otd-drill-table-wrap"><table class="otd-table otd-table-drill">
    <colgroup>${config.cols.map(() => `<col style="width:${width}%"/>`).join("")}</colgroup>
    <thead><tr>${config.cols.map((column) => `<th>${column}</th>`).join("")}</tr></thead>
    <tbody>${list
      .slice(0, 20)
      .map((row) => `<tr>${config.fields
        .map((field, index) => {
          let value = row[field];
          if (value === undefined || value === null || value === "") value = "—";
          if (config.money && config.money.includes(index) && !showMoney) value = "—";
          if (field === "预警" || field === "状态" || field === "核销状态" || field === "交付进度") {
            const cls = ["超期", "延误", "未回款"].includes(String(value))
              ? "st-bad"
              : ["正常", "已完工", "已回款"].includes(String(value))
                ? "st-ok"
                : "st-muted";
            return `<td class="${cls}">${esc(value)}</td>`;
          }
          if (index === 0 || /日期|开工|完工/.test(field)) return `<td class="mono">${esc(value)}</td>`;
          return `<td class="ellipsis">${esc(value)}</td>`;
        })
        .join("")}</tr>`)
      .join("")}</tbody>
  </table></div>`;
}

function otdDrillKpi360(stage, stageMap, metrics, updateDate) {
  const get = (name) => stageMap[name] || {};
  const current = get(stage);
  const plan = get("计划");
  const purchase = get("采购");
  const mfg = get("制造");
  const warehouse = get("仓储");
  const settle = get("结算");
  const pct = (row) => `${numOr(row["达成率"], 0).toFixed(1)}%`;
  const days = (row) => numOr(row["平均天数"], 0).toFixed(1);
  const cov = (row) => numOr(row["覆盖率"], 0);
  const base = (row) => numOr(row["基数"], 0);
  const orders = metrics.orders;
  const delivered = metrics.delivered;
  const invoiced = metrics.invoiced;
  const scheduled = base(plan) || Math.round((orders * cov(plan)) / 100);
  const received = Math.round((base(purchase) * cov(purchase)) / 100);
  const completed = Math.round((base(mfg) * cov(mfg)) / 100);
  const tiles = {
    营销: [
      ["销量完成率", pct(current), "", "达标率"],
      ["实际销量", fmt(orders), "张", "近12个月"],
      ["订单数", fmt(orders), "张", "去重"],
      ["收入完成率", `${metrics.onTimeRate.toFixed(1)}%`, "", "准时率"],
      ["已出库", fmt(delivered), "张", ""],
      ["已开票", fmt(invoiced), "张", ""],
      ["销售变现天数", days(settle), "天", "出库→开票"],
      ["回款比例", pct(settle), "", "收款/应收"],
      ["平均交付", metrics.leadDays.toFixed(1), "天", "订单→出库"],
    ],
    计划: [
      ["需求满足率", pct(plan), "", "有生产订单占比"],
      ["需求数量", fmt(orders), "张", ""],
      ["已排程数量", fmt(scheduled), "张", "关联销售订单"],
      ["生产达成率", pct(mfg), "", "≤25天占比"],
      ["实际产出", fmt(delivered), "张", ""],
      ["计划产出", fmt(orders), "张", ""],
      ["平均计划周期", days(plan), "天", "订单→生产"],
      ["齐套率", "待接入", "", ""],
      ["平均库龄", "待接入", "", ""],
    ],
    采购: [
      ["准交率", pct(purchase), "", "≤7天入库"],
      ["采购订单", fmt(base(purchase)), "张", ""],
      ["有入库", fmt(received), "张", "覆盖率 " + cov(purchase).toFixed(1) + "%"],
      ["平均采购天数", days(purchase), "天", "订单→首次入库"],
      ["采购覆盖率", cov(purchase).toFixed(1) + "%", "", "有入库订单"],
      ["平均送货天数", "待接入", "", ""],
      ["合格率", "待接入", "", ""],
      ["应付账款天数", "待接入", "", ""],
      ["合格供方", "待接入", "", ""],
    ],
    制造: [
      ["达成率", pct(mfg), "", "≤25天完工"],
      ["生产订单", fmt(base(mfg)), "张", ""],
      ["完工入库", fmt(completed), "张", "覆盖率 " + cov(mfg).toFixed(1) + "%"],
      ["平均生产天数", days(mfg), "天", "订单→完工"],
      ["产出效率", "待接入", "", ""],
      ["OEE", "待接入", "", ""],
      ["合格率", "待接入", "", ""],
      ["工单异常数量", "待接入", "", ""],
      ["日产量", "待接入", "", ""],
    ],
    仓储: [
      ["出库达成率", pct(warehouse), "", "≤18天出库"],
      ["已出库", fmt(delivered), "张", ""],
      ["仓储覆盖率", cov(warehouse).toFixed(1) + "%", "", "已出库/订单"],
      ["平均发货时长", days(warehouse), "天", "订单→出库"],
      ["库存周转天数", "待接入", "", ""],
      ["库容利用率", "待接入", "", ""],
      ["平均处理时长", "待接入", "", ""],
      ["当日入库量", "待接入", "", ""],
      ["当日出库量", "待接入", "", ""],
    ],
    结算: [
      ["回款比例", pct(settle), "", "收款/应收"],
      ["已开票", fmt(invoiced), "张", ""],
      ["开票覆盖率", cov(settle).toFixed(1) + "%", "", "已开票/已出库"],
      ["平均开票周期", days(settle), "天", "出库→开票"],
      ["销售变现天数", days(settle), "天", ""],
      ["逾期率", "待接入", "", ""],
      ["收入完成率", "待接入", "", ""],
      ["应收回款额", "待接入", "", ""],
      ["退货数量", "待接入", "", ""],
    ],
  };
  const stageNames = ["营销", "计划", "采购", "制造", "仓储", "结算"];
  const matrix = stageNames
    .map((name) => {
      const row = stageMap[name] || {};
      const rate = numOr(row["达成率"], 0);
      return `<div><div class="m-l">${name}</div><div class="m-v">${rate.toFixed(1)}%</div></div>`;
    })
    .join("");
  return `<div class="otd-drill-kpi">
    <div class="otd-drill-kpi-head"><h3>供应链 KPI 360</h3><span class="apqc"><i></i>APQC</span></div>
    <div class="sub">参考 SCOR12.0 与 APQC 行业经验</div>
    <div class="otd-drill-kpi-grid">${tiles[stage]
      .map(([label, value, unit, note]) => {
        const muted = value === "待接入";
        return `<div class="otd-drill-kpi-tile ${muted ? "muted" : ""}">
          <div class="l">${label}</div>
          <div class="v">${value}${unit ? `<small>${unit}</small>` : ""}</div>
          <div class="n">${note || ""}</div>
        </div>`;
      })
      .join("")}</div>
    <div class="otd-drill-matrix">${matrix}</div>
    <div class="otd-drill-kpi-foot">订单去重 ${fmt(orders)} 张 · 已排除作废</div>
  </div>`;
}

function otdDrillStatusBoxes(stage, stageMap, metrics) {
  const get = (name) => stageMap[name] || {};
  const orders = metrics.orders;
  const delivered = metrics.delivered;
  const invoiced = metrics.invoiced;
  let processed;
  let pending;
  let late;
  let labels;
  if (stage === "采购") {
    const row = get("采购");
    const base = numOr(row["基数"], 0);
    processed = Math.round((base * numOr(row["覆盖率"], 0)) / 100);
    pending = Math.max(base - processed, 0);
    late = Math.round(processed * (1 - numOr(row["达成率"], 0) / 100));
    labels = ["已入库数量", "未入库数量", "超期", "例外", "异常"];
  } else if (stage === "计划") {
    const row = get("计划");
    processed = numOr(row["基数"], 0) || Math.round((orders * numOr(row["覆盖率"], 0)) / 100);
    pending = Math.max(orders - processed, 0);
    const hit = String(row["指标口径"] || "").match(/周期≤19天占比\s*([\d.]+)%/);
    const rate = hit ? Number(hit[1]) : numOr(row["达成率"], 0);
    late = Math.round(processed * (1 - rate / 100));
    labels = ["已排程数量", "待排程数量", "超期", "例外", "异常"];
  } else if (stage === "制造") {
    const row = get("制造");
    const base = numOr(row["基数"], 0);
    processed = Math.round((base * numOr(row["覆盖率"], 0)) / 100);
    pending = Math.max(base - processed, 0);
    late = Math.round(processed * (1 - numOr(row["达成率"], 0) / 100));
    labels = ["已完工数量", "在制数量", "超期", "例外", "异常"];
  } else if (stage === "仓储") {
    processed = delivered;
    pending = Math.max(orders - delivered, 0);
    late = Math.round(delivered * (1 - numOr(get("仓储")["达成率"], 0) / 100));
    labels = ["已出库数量", "待出库数量", "超期", "例外", "异常"];
  } else if (stage === "结算") {
    processed = invoiced;
    pending = Math.max(delivered - invoiced, 0);
    late = 0;
    labels = ["已开票数量", "待开票数量", "逾期", "例外", "异常"];
  } else {
    processed = delivered;
    pending = Math.max(orders - delivered, 0);
    late = Math.round(delivered * (1 - metrics.onTimeRate / 100));
    labels = ["已处理数量", "待处理数量", "延期", "例外", "异常"];
  }
  const total = Math.max(processed + pending, 1);
  const boxes = [
    ["已处理数量", fmt(processed), `完成率 ${((processed / total) * 100).toFixed(1)}%`, (processed / total) * 100],
    ["待处理数量", fmt(pending), `占比 ${((pending / total) * 100).toFixed(1)}%`, (pending / total) * 100],
    ["延期", late ? fmt(late) : "—", late ? `占已处理 ${((late / Math.max(processed, 1)) * 100).toFixed(1)}%` : "待接入", late ? (late / Math.max(processed, 1)) * 100 : 0],
    ["例外", "—", "待接入", 0],
  ];
  return boxes
    .map(
      ([label, value, note, pct]) => `<div class="otd-drill-box">
        <div class="k">${label}</div>
        <div class="v">${value}</div>
        <div class="bar"><i style="width:${Math.max(0, Math.min(100, pct)).toFixed(1)}%"></i></div>
        <div class="r">${note}</div>
      </div>`
    )
    .join("");
}

function otdDrillDonut(stage, stageMap, metrics) {
  const ok = Math.max(0, Math.min(100, metrics.onTimeRate));
  const late = Math.round(metrics.delivered * (1 - ok / 100));
  return `<div class="otd-drill-exception">
    <div class="t">订单异常</div>
    <div class="otd-drill-donut" style="--ok:${ok}%"><span>${fmt(late)}</span></div>
    <div class="otd-drill-legend"><i class="ok"></i>准时 ${ok.toFixed(1)}%<br/><i class="bad"></i>超期 ${(100 - ok).toFixed(1)}%</div>
  </div>`;
}

function otdDrillTable(stage, rows, filter) {
  const columns = {
    营销: ["订单号", "客户", "公司", "订单日期", "承诺交期", "当前节点", "状态", "超期"],
    计划: ["订单号", "客户", "公司", "订单日期", "承诺交期", "当前节点", "状态", "超期"],
    采购: ["订单号", "客户", "公司", "订单日期", "承诺交期", "出库日期", "当前节点", "状态"],
    制造: ["订单号", "客户", "公司", "订单日期", "承诺交期", "出库日期", "当前节点", "状态"],
    仓储: ["订单号", "客户", "公司", "订单日期", "承诺交期", "出库日期", "开票日期", "状态"],
    结算: ["订单号", "客户", "公司", "出库日期", "开票日期", "当前节点", "超期", "状态"],
  };
  let list = rows.slice();
  if (filter === "正常" || filter === "延误" || filter === "未交付") {
    list = list.filter((row) => row.status === filter);
  }
  list.sort((a, b) => String(b.orderDate).localeCompare(String(a.orderDate)));
  if (!list.length) return `<div class="otd-empty">暂无符合条件的订单</div>`;
  const cells = (row) => {
    if (stage === "营销" || stage === "计划") {
      return [row.bill, row.customer, row.company, row.orderDate, row.dueDate || "—", row.node || "—", row.status || "—", row.delay > 0 ? `+${row.delay}` : "—"];
    }
    if (stage === "仓储") {
      return [row.bill, row.customer, row.company, row.orderDate, row.dueDate || "—", row.shipDate || "—", row.invoiceDate || "—", row.status || "—"];
    }
    if (stage === "结算") {
      return [row.bill, row.customer, row.company, row.shipDate || "—", row.invoiceDate || "—", row.node || "—", row.delay > 0 ? `+${row.delay}` : "—", row.status || "—"];
    }
    return [row.bill, row.customer, row.company, row.orderDate, row.dueDate || "—", row.shipDate || "—", row.node || "—", row.status || "—"];
  };
  return `<div class="otd-drill-table-wrap"><table class="otd-table otd-table-drill">
    <colgroup><col style="width:16%"/><col style="width:15%"/><col style="width:12%"/><col style="width:11%"/><col style="width:11%"/><col style="width:11%"/><col style="width:11%"/><col style="width:13%"/></colgroup>
    <thead><tr>${columns[stage].map((column) => `<th>${column}</th>`).join("")}</tr></thead>
    <tbody>${list
      .slice(0, 20)
      .map((row) => {
        const values = cells(row);
        return `<tr data-bill="${esc(row.bill)}">${values
          .map((value, index) => {
            if (index === 0 || index === 3 || index === 4 || index === 5) return `<td class="mono">${esc(value)}</td>`;
            if (columns[stage][index] === "状态") {
              const cls = value === "延误" ? "st-bad" : value === "未交付" ? "st-muted" : "st-ok";
              return `<td class="${cls}">${esc(value)}</td>`;
            }
            if (columns[stage][index] === "超期") return `<td class="mono ${value !== "—" ? "danger" : ""}">${esc(value)}</td>`;
            return `<td class="ellipsis">${esc(value)}</td>`;
          })
          .join("")}</tr>`;
      })
      .join("")}</tbody>
  </table></div>`;
}

function renderOtdDrill(stage) {
  window.scrollTo(0, 0);
  const meta = OTD_DRILL_META[stage];
  if (!meta) {
    state.otdDrill = "";
    renderOtdPage();
    return;
  }
  const rows = otdFilteredOrders();
  const metrics = otdViewMetrics();
  const stageMap = otdRowsToMap(state.data && state.data.otdStage, "阶段");
  const drillRows = stage === "仓储" || stage === "结算" ? rows.filter((row) => row.shipDate) : rows;
  const baseMap = {
    计划: state.data && state.data.planDetail,
    采购: state.data && state.data.purchaseDetail,
    制造: state.data && state.data.productionDetail,
    仓储: state.data && state.data.storageDetail,
    结算: state.data && state.data.settlementDetail,
  };
  const baseRows = (baseMap[stage] || []).filter(Boolean);
  const hasBase = baseRows.length > 0;
  const updateDate = state.updatedAt
    ? state.updatedAt.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })
    : "—";

  app.innerHTML = `<div class="otd-app">
    <div class="otd-canvas">
      <div class="otd-drill-band">
        <button class="otd-back" id="otd-back" title="返回 OTD 总览">←</button>
        <h1>OTD 全生命周期 - ${stage}</h1>
        <button class="otd-analysis-btn" id="otd-analysis-btn">分析目录</button>
      </div>

      <div class="otd-drill-layout">
        <div class="otd-drill-left">
          <section class="otd-drill-cards">
            ${otdDrillCard(meta.cards[0], otdDrillFirst(stage, baseRows, drillRows))}
            ${otdDrillCard(meta.cards[1], otdDrillSecond(stage, stageMap, metrics, baseRows, drillRows))}
            ${otdDrillCard(meta.cards[2], otdDrillThird(stage, baseRows, drillRows))}
          </section>

          <section class="otd-card otd-drill-detail">
            <div class="otd-drill-detail-head">
              <div class="otd-drill-detail-title">
                <h2>${meta.table}</h2>
                <span>数据更新日期：${updateDate}</span>
                <span class="otd-drill-link">口径说明</span>
                ${sdkReady ? "" : `<span class="otd-demo">本地演示</span>`}
              </div>
              <div class="otd-card-tools">
                <label class="otd-mini"><span>状态</span><select id="otd-drill-status">
                  ${otdDrillStatusOptions(stage)
                    .map((option) => {
                      const value = option === "全部" ? "" : option;
                      return `<option value="${value}" ${state.otdDrillFilter === value ? "selected" : ""}>${option}</option>`;
                    })
                    .join("")}
                </select></label>
              </div>
            </div>
            <div class="otd-drill-tabs"><span class="active">状态(Status)</span><span>时间(Due)</span><span>异常</span></div>
            <div class="otd-drill-status-row">
              ${otdDrillStatusBoxes(stage, stageMap, metrics)}
              ${otdDrillDonut(stage, stageMap, metrics)}
            </div>
            ${hasBase ? otdDrillBaseTable(stage, baseRows, state.otdDrillFilter) : otdDrillTable(stage, drillRows, state.otdDrillFilter)}
          </section>
        </div>
        ${otdDrillKpi360(stage, stageMap, metrics, updateDate)}
      </div>
    </div>
  </div>`;

  const back = document.getElementById("otd-back");
  if (back) {
    back.addEventListener("click", () => {
      state.otdDrill = "";
      state.otdDrillFilter = "";
      renderCockpit();
    });
  }
  const status = document.getElementById("otd-drill-status");
  if (status) {
    status.addEventListener("change", () => {
      state.otdDrillFilter = status.value;
      renderOtdDrill(stage);
    });
  }
  app.querySelectorAll("tr[data-bill]").forEach((tr) => {
    tr.addEventListener("click", () => {
      state.otdDrill = "";
      state.otdSelected = tr.getAttribute("data-bill") || "";
      renderCockpit();
    });
  });
  const analysisBtn = document.getElementById("otd-analysis-btn");
  if (analysisBtn) analysisBtn.addEventListener("click", openAnalysisDrawer);
  if (sdkReady) dash.setRendered().catch(() => {});
}

const OTD_ANALYSIS_META = {
  仓储任务分布: { group: "仓储", source: "storage", chart: "monthly", field: "出库日期", chartTitle: "出库任务分布", tableTitle: "库存任务明细" },
  库存任务明细: { group: "仓储", source: "storage", chart: "status", chartTitle: "出库状态分布", tableTitle: "库存任务明细" },
  生产进度分布: { group: "制造", source: "production", chart: "progress", chartTitle: "生产进度分布", tableTitle: "制造明细" },
  制造达成趋势: { group: "制造", source: "production", chart: "monthly", field: "生产日期", chartTitle: "月度生产订单", tableTitle: "制造明细" },
  销售变现天数: { group: "财务", source: "settlement", chart: "monthly", field: "应收日期", chartTitle: "月度应收单", tableTitle: "结算明细" },
  不良原因分析: { group: "质量", source: "defect", chart: "defect", chartTitle: "不合格数量分布", tableTitle: "不合格明细" },
  仓退验退分析: { group: "仓储", source: "return", chart: "return", chartTitle: "退货单量趋势", tableTitle: "退货明细" },
  合格率分析: { group: "质量", source: "quality", chart: "quality", chartTitle: "检验合格率", tableTitle: "检验明细" },
  库存水位分析: { group: "库存", source: "inventory", chart: "warehouse", chartTitle: "库存水位分布", tableTitle: "库存明细" },
  库存周转天数: { group: "库存", source: "turnover", chart: "turnover", chartTitle: "库存周转指标", tableTitle: "周转指标明细" },
  库龄分析: { group: "库存", source: "age", chart: "age", chartTitle: "库龄分布", tableTitle: "库龄明细" },
  利润变化趋势: { group: "财务", source: "profit", chart: "profit", chartTitle: "月度销售/采购单量", tableTitle: "月度趋势" },
  平均检验时长: { group: "质量", source: "inspection", chart: "monthly", field: "检验日期", chartTitle: "月度检验单量", tableTitle: "检验明细" },
  齐套关键物料: { group: "计划", source: "kitting", chart: "kitting", chartTitle: "缺料 TOP 物料", tableTitle: "齐套缺口明细" },
  损耗分析: { group: "制造", source: "loss", chart: "loss", chartTitle: "月度损耗趋势", tableTitle: "损耗明细" },
};

function otdAnalysisKpis(meta, stageMap, metrics) {
  const get = (name) => stageMap[name] || {};
  if (meta.source === "storage") {
    const row = get("仓储");
    return [
      ["已出库", fmt(metrics.delivered), "张", "订单去重"],
      ["仓储达成率", numOr(row["达成率"], 0).toFixed(1), "%", "≤18天出库"],
      ["平均仓储天数", numOr(row["平均天数"], 0).toFixed(1), "天", "订单→出库"],
      ["订单覆盖率", numOr(row["覆盖率"], 0).toFixed(1), "%", "已出库/订单"],
    ];
  }
  if (meta.source === "production") {
    const row = get("制造");
    const base = numOr(row["基数"], 0);
    const completed = Math.round((base * numOr(row["覆盖率"], 0)) / 100);
    return [
      ["生产订单", fmt(base), "张", "近12个月"],
      ["完工入库", fmt(completed), "张", "覆盖率 " + numOr(row["覆盖率"], 0).toFixed(1) + "%"],
      ["制造达成率", numOr(row["达成率"], 0).toFixed(1), "%", "≤25天完工"],
      ["平均生产天数", numOr(row["平均天数"], 0).toFixed(1), "天", "订单→完工"],
    ];
  }
  if (meta.source === "settlement") {
    const row = get("结算");
    return [
      ["已开票", fmt(metrics.invoiced), "张", "订单去重"],
      ["开票覆盖率", numOr(row["覆盖率"], 0).toFixed(1), "%", "已开票/已出库"],
      ["平均开票周期", numOr(row["平均天数"], 0).toFixed(1), "天", "出库→开票"],
      ["回款比例", numOr(row["达成率"], 0).toFixed(1), "%", "收款/应收"],
    ];
  }
  if (meta.source === "inventory") {
    const rows = (state.data && state.data.inventory) || [];
    const materials = new Set(rows.map((row) => row["物料"]).filter(Boolean));
    const warehouses = new Set(rows.map((row) => row["仓库"]).filter(Boolean));
    const total = rows.reduce((sum, row) => sum + numOr(row["数量"], 0), 0);
    return [
      ["物料数", fmt(materials.size), "个", "库存快照"],
      ["仓库数", fmt(warehouses.size), "个", ""],
      ["总库存数量", fmt(Math.round(total)), "", "当前快照"],
      ["平均物料库存", materials.size ? fmt(Math.round(total / materials.size)) : "0", "", "总数量/物料数"],
    ];
  }
  if (meta.source === "profit") {
    const sales = (state.data && state.data.salesMonth) || [];
    const purchase = (state.data && state.data.purchaseMonth) || [];
    const salesQty = sales.reduce((sum, row) => sum + numOr(row["单量"], 0), 0);
    const purchaseQty = purchase.reduce((sum, row) => sum + numOr(row["单量"], 0), 0);
    return [
      ["销售单量", fmt(salesQty), "单", "近12个月"],
      ["采购单量", fmt(purchaseQty), "单", ""],
      ["月份数", fmt(Math.max(sales.length, purchase.length)), "个", ""],
      ["单量差", fmt(salesQty - purchaseQty), "单", "销售-采购"],
    ];
  }
  if (meta.source === "inspection") {
    const rows = (state.data && state.data.inspectionDetail) || [];
    const avg = rows.length ? rows.reduce((sum, row) => sum + numOr(row["检验时长天数"], 0), 0) / rows.length : 0;
    const iqc = rows.filter((row) => String(row["业务类型"]).includes("来料")).length;
    const base = numOr((stageMap["制造"] || {})["基数"], 0);
    return [
      ["检验单", fmt(rows.length), "张", "近12个月"],
      ["平均检验时长", avg.toFixed(1), "天", "来料检验"],
      ["来料检验", fmt(iqc), "张", "IQC"],
      ["覆盖率", base ? ((rows.length / base) * 100).toFixed(1) : "0.0", "%", "检验/生产订单"],
    ];
  }
  if (meta.source === "quality") {
    const rows = (state.data && state.data.inspectionDetail) || [];
    const qty = rows.reduce((sum, row) => sum + numOr(row["检验数量"], 0), 0);
    const qualified = rows.reduce((sum, row) => sum + numOr(row["合格数量"], 0), 0);
    const unqualified = rows.reduce((sum, row) => sum + numOr(row["不合格数量"], 0), 0);
    return [
      ["合格率", qty ? ((qualified / qty) * 100).toFixed(1) : "0.0", "%", "合格/检验数量"],
      ["检验数量", fmt(qty), "", "近12个月"],
      ["不合格数量", fmt(unqualified), "", ""],
      ["检验单", fmt(rows.length), "张", ""],
    ];
  }
  if (meta.source === "defect") {
    const rows = (state.data && state.data.inspectionDetail) || [];
    const qty = rows.reduce((sum, row) => sum + numOr(row["检验数量"], 0), 0);
    const unqualified = rows.reduce((sum, row) => sum + numOr(row["不合格数量"], 0), 0);
    const badBills = rows.filter((row) => numOr(row["不合格数量"], 0) > 0 || String(row["检验结果"]) === "不合格").length;
    const suppliers = new Set(rows.map((row) => row["供应商"]).filter(Boolean));
    return [
      ["不合格数量", fmt(unqualified), "", "IQC"],
      ["不合格单", fmt(badBills), "张", ""],
      ["不合格率", qty ? ((unqualified / qty) * 100).toFixed(1) : "0.0", "%", "不合格/检验数量"],
      ["供应商数", fmt(suppliers.size), "家", "涉及供应商"],
    ];
  }
  if (meta.source === "return") {
    const rows = (state.data && state.data.aggReturn) || [];
    const sumBy = (type) => rows.filter((row) => String(row["类型"]) === type).reduce((sum, row) => sum + numOr(row["单量"], 0), 0);
    const total = rows.reduce((sum, row) => sum + numOr(row["单量"], 0), 0);
    return [
      ["退货单量", fmt(total), "张", "近12个月 · 单据去重"],
      ["采购退料", fmt(sumBy("采购退料")), "张", ""],
      ["销售退货", fmt(sumBy("销售退货")), "张", ""],
      ["生产退料", fmt(sumBy("生产退料")), "张", "生产余料退回"],
    ];
  }
  if (meta.source === "turnover") {
    const rows = (state.data && state.data.turnover) || [];
    const map = new Map(rows.map((row) => [String(row["指标"]), numOr(row["数值"], 0)]));
    const days = map.get("成品周转天数（汇总）") || map.get("周转天数（汇总）") || map.get("周转天数（中位）") || 0;
    const turns = map.get("成品周转次数（汇总）") || map.get("周转次数（汇总）") || map.get("周转次数（中位）") || 0;
    return [
      ["成品周转天数", days.toFixed(1), "天", "成品库存/日均出库"],
      ["周转次数", turns.toFixed(2), "次/年", "365 / 周转天数"],
      ["有出库物料", fmt(map.get("有出库物料数") || map.get("可计算物料数") || 0), "个", "当前快照"],
      ["无出库物料", fmt(map.get("无出库物料数") || 0), "个", "近12个月无出库"],
    ];
  }
  if (meta.source === "age") {
    const rows = (state.data && state.data.inventoryAge) || [];
    const total = rows.reduce((sum, row) => sum + numOr(row["数量"], 0), 0);
    const getAge = (bucket) => rows.filter((row) => String(row["库龄段"]) === bucket).reduce((sum, row) => sum + numOr(row["数量"], 0), 0);
    const old = getAge("365天以上");
    return [
      ["库存数量", money(total), "", "即时库存"],
      ["365天以上", money(old), "", total ? ((old / total) * 100).toFixed(1) + "%" : "0.0%"],
      ["181-365天", money(getAge("181-365天")), "", "超半年库存"],
      ["未知入库日期", money(getAge("未知入库日期")), "", "批号缺入库日期"],
    ];
  }
  if (meta.source === "kitting") {
    const rows = (state.data && state.data.kitting) || [];
    const map = new Map(rows.map((row) => [String(row["指标"]), numOr(row["数值"], 0)]));
    return [
      ["齐套率", (map.get("齐套率") || 0).toFixed(1), "%", "无缺口物料占比"],
      ["缺料物料", fmt(map.get("缺料物料数") || 0), "个", "需求 > 已领 + 库存"],
      ["影响工单", fmt(map.get("影响工单数") || 0), "张", "未完工生产订单"],
      ["需求物料", fmt(map.get("需求物料数") || 0), "个", "用料清单物料"],
    ];
  }
  if (meta.source === "loss") {
    const rows = (state.data && state.data.loss) || [];
    const scrap = rows.reduce((sum, row) => sum + numOr(row["报废数量"], 0), 0);
    const defect = rows.reduce((sum, row) => sum + numOr(row["不良退料数量"], 0), 0);
    const mos = rows.reduce((sum, row) => sum + numOr(row["异常工单"], 0), 0);
    const rate = rows.length ? rows.reduce((sum, row) => sum + numOr(row["损耗率"], 0), 0) / rows.length : 0;
    return [
      ["报废数量", fmt(Math.round(scrap)), "", "近12个月 · 用料清单"],
      ["不良退料", fmt(Math.round(defect)), "", "来料 + 作业不良"],
      ["异常工单", fmt(mos), "张", "有报废/不良退料"],
      ["月均损耗率", rate.toFixed(2), "%", "报废+不良退料/需求"],
    ];
  }
  return [];
}

function otdAnalysisChart(meta, rows, metrics) {
  if (meta.chart === "monthly") {
    if (meta.source === "storage" && ((state.data && state.data.outstockMonth) || []).length) {
      return otdDrillComboSeries(state.data.outstockMonth, "出库订单数");
    }
    if (meta.source === "settlement" && ((state.data && state.data.receivableMonth) || []).length) {
      return otdDrillComboSeries(state.data.receivableMonth, "应收单数 · 金额已隐藏");
    }
    if (meta.source === "production") {
      const monthly = ((state.data && state.data.otdMonth) || []).filter((row) => row["阶段"] === "制造");
      if (monthly.length) return otdDrillComboSeries(monthly, "生产订单数");
    }
    const legend = `${meta.chartTitle} · 按${meta.field}`;
    return otdDrillMonthlyField(rows, meta.field, legend);
  }
  if (meta.chart === "progress") return otdDrillProgress(rows);
  if (meta.chart === "status") return otdDrillStatus(metrics);
  if (meta.chart === "return") return otdAnalysisReturn((state.data && state.data.aggReturn) || []);
  if (meta.chart === "turnover") return otdAnalysisTurnover((state.data && state.data.turnover) || []);
  if (meta.chart === "age") return otdAnalysisAge((state.data && state.data.inventoryAge) || []);
  if (meta.chart === "kitting") return otdAnalysisKitting((state.data && state.data.kittingDetail) || []);
  if (meta.chart === "loss") return otdAnalysisLoss((state.data && state.data.loss) || []);
  if (meta.chart === "warehouse") return otdAnalysisWarehouse((state.data && state.data.inventory) || []);
  if (meta.chart === "profit") return otdAnalysisProfit((state.data && state.data.salesMonth) || [], (state.data && state.data.purchaseMonth) || []);
  if (meta.chart === "quality") {
    const rows = (state.data && state.data.inspectionDetail) || [];
    const qty = rows.reduce((sum, row) => sum + numOr(row["检验数量"], 0), 0);
    const qualified = rows.reduce((sum, row) => sum + numOr(row["合格数量"], 0), 0);
    const rate = qty ? (qualified / qty) * 100 : 0;
    return otdDrillGauge(rate.toFixed(1), "%", "合格数量 / 检验数量", rate);
  }
  if (meta.chart === "defect") return otdAnalysisDefect((state.data && state.data.inspectionDetail) || []);
  return `<div class="otd-empty">暂无数据</div>`;
}

function otdAnalysisWarehouse(rows) {
  const map = new Map();
  for (const row of rows) {
    const warehouse = String(row["仓库"] || "未分类");
    map.set(warehouse, (map.get(warehouse) || 0) + numOr(row["数量"], 0));
  }
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (!top.length) return `<div class="otd-empty">暂无库存快照</div>`;
  const max = Math.max(...top.map((item) => item[1]), 1);
  return `<div class="otd-drill-hbars otd-analysis-hbars">${top
    .map(
      ([warehouse, qty]) => `<div class="otd-drill-hbar">
        <span title="${esc(warehouse)}">${esc(warehouse)}</span>
        <div class="track"><i style="width:${((qty / max) * 100).toFixed(1)}%;background:#2B6CFF"></i></div>
        <b>${fmt(qty)}</b>
      </div>`
    )
    .join("")}</div><div class="otd-drill-legend">按仓库汇总 · 当前库存快照</div>`;
}

function otdAnalysisDefect(rows) {
  const bad = rows.filter((row) => numOr(row["不合格数量"], 0) > 0);
  if (!bad.length) {
    return `<div class="otd-drill-placeholder"><div class="mark">✓</div><div class="t">本期无不合格</div><div class="n">IQC 检验全部合格</div></div>`;
  }
  const map = new Map();
  for (const row of bad) {
    const key = String(row["业务类型"] || "未分类");
    map.set(key, (map.get(key) || 0) + numOr(row["不合格数量"], 0));
  }
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]);
  const max = Math.max(...top.map((item) => item[1]), 1);
  return `<div class="otd-drill-hbars">${top
    .map(
      ([label, value]) => `<div class="otd-drill-hbar">
        <span title="${esc(label)}">${esc(label)}</span>
        <div class="track"><i style="width:${((value / max) * 100).toFixed(1)}%;background:#E5484D"></i></div>
        <b>${fmt(value)}</b>
      </div>`
    )
    .join("")}</div><div class="otd-drill-legend">不合格数量 · 金蝶未维护不良原因，按业务类型汇总</div>`;
}

function otdAnalysisReturn(rows) {
  const types = ["采购退料", "销售退货", "生产退料"];
  const colors = { 采购退料: "#2B6CFF", 销售退货: "#F59E0B", 生产退料: "#7C5CFC" };
  const map = new Map();
  for (const row of rows) {
    const month = String(row["月份"] || "");
    if (!month) continue;
    if (!map.has(month)) map.set(month, { 采购退料: 0, 销售退货: 0, 生产退料: 0 });
    const item = map.get(month);
    const type = String(row["类型"] || "");
    item[type] = (item[type] || 0) + numOr(row["单量"], 0);
  }
  const months = [...map.keys()].sort().slice(-12);
  if (!months.length) return `<div class="otd-empty">暂无退货数据</div>`;
  const max = Math.max(...months.map((month) => Math.max(...types.map((type) => map.get(month)[type] || 0))), 1);
  return `<div class="otd-profit-chart">${months
    .map((month) => {
      const item = map.get(month);
      return `<div class="otd-profit-group">
        <div class="otd-profit-bars">${types
          .map((type) => `<i title="${type} ${item[type] || 0}" style="height:${(((item[type] || 0) / max) * 100).toFixed(1)}%;background:${colors[type]}"></i>`)
          .join("")}</div>
        <span>${month.slice(2)}</span>
      </div>`;
    })
    .join("")}</div><div class="otd-drill-legend">${types
    .map((type) => `<i style="background:${colors[type]}"></i>${type}`)
    .join(" ")} · 单量按单据去重</div>`;
}

function otdAnalysisTurnover(rows, compact = false) {
  const map = new Map(rows.map((row) => [String(row["指标"]), numOr(row["数值"], 0)]));
  const days = map.get("成品周转天数（汇总）") || map.get("周转天数（汇总）") || map.get("周转天数（中位）") || 0;
  const materials = map.get("有出库物料数") || map.get("可计算物料数") || 0;
  const noOut = map.get("无出库物料数") || 0;
  const stock = map.get("成品库存数量") || map.get("库存数量") || 0;
  const out = map.get("近12个月出库数量") || 0;
  const coverage = map.get("入库日期覆盖率") || 0;
  const stats = compact
    ? ""
    : `<div class="otd-turnover-stats">
      <div><span>成品库存</span><b>${money(stock)}</b></div>
      <div><span>近12个月出库</span><b>${money(out)}</b></div>
      <div><span>入库日期覆盖</span><b>${coverage.toFixed(1)}%</b></div>
    </div>`;
  return `${otdDrillGauge(days.toFixed(1), "天", "成品库存 / 日均销售出库 · 基本单位汇总", Math.min(100, (days / 365) * 100))}
    ${stats}
    <div class="otd-drill-legend">有出库物料 ${fmt(materials)} 个 · 无出库物料 ${fmt(noOut)} 个 · 明细见「周转指标」</div>`;
}

function otdAnalysisAge(rows) {
  if (!rows.length) return `<div class="otd-empty">暂无库存快照</div>`;
  const colors = { "0-30天": "#12B76A", "31-90天": "#2B6CFF", "91-180天": "#F59E0B", "181-365天": "#F97316", "365天以上": "#E5484D", 未知入库日期: "#98A2B3" };
  const ordered = ["0-30天", "31-90天", "91-180天", "181-365天", "365天以上", "未知入库日期"]
    .map((bucket) => [bucket, rows.filter((row) => String(row["库龄段"]) === bucket)])
    .filter(([, items]) => items.length);
  const total = rows.reduce((sum, row) => sum + numOr(row["数量"], 0), 0) || 1;
  const max = Math.max(...rows.map((row) => numOr(row["数量"], 0)), 1);
  return `<div class="otd-drill-hbars otd-analysis-hbars">${ordered
    .map(([bucket, items]) => {
      const qty = items.reduce((sum, row) => sum + numOr(row["数量"], 0), 0);
      return `<div class="otd-drill-hbar">
        <span title="${esc(bucket)}">${esc(bucket)}</span>
        <div class="track"><i style="width:${((qty / max) * 100).toFixed(1)}%;background:${colors[bucket] || "#2B6CFF"}"></i></div>
        <b>${money(qty)} · ${((qty / total) * 100).toFixed(1)}%</b>
      </div>`;
    })
    .join("")}</div><div class="otd-drill-legend">库存数量按库龄段汇总 · 批号入库日期覆盖不足的部分归入「未知入库日期」</div>`;
}

function otdAnalysisKitting(rows) {
  const top = rows.filter((row) => numOr(row["缺口数量"], 0) > 0).slice(0, 8);
  if (!top.length) return `<div class="otd-empty">当前无缺料物料</div>`;
  const max = Math.max(...top.map((row) => numOr(row["缺口数量"], 0)), 1);
  return `<div class="otd-drill-hbars otd-analysis-hbars">${top
    .map((row) => {
      const shortage = numOr(row["缺口数量"], 0);
      const label = String(row["物料"] || "未命名");
      return `<div class="otd-drill-hbar">
        <span title="${esc(label)}">${esc(label)}</span>
        <div class="track"><i style="width:${((shortage / max) * 100).toFixed(1)}%;background:#E5484D"></i></div>
        <b>${fmt(shortage)}</b>
      </div>`;
    })
    .join("")}</div><div class="otd-drill-legend">缺口数量 TOP 8 · 需求 − 已领 − 当前库存 · 影响 ${fmt(
      top.reduce((sum, row) => sum + numOr(row["影响工单数"], 0), 0)
    )} 张工单（含重复）</div>`;
}

function otdAnalysisLoss(rows) {
  if (!rows.length) return `<div class="otd-empty">暂无损耗数据</div>`;
  const months = rows.map((row) => row["月份"]).filter(Boolean).sort().slice(-12);
  if (!months.length) return `<div class="otd-empty">暂无损耗数据</div>`;
  const map = new Map(rows.map((row) => [String(row["月份"]), row]));
  const max = Math.max(
    ...months.map((month) => {
      const row = map.get(month) || {};
      return Math.max(numOr(row["报废数量"], 0), numOr(row["不良退料数量"], 0));
    }),
    1
  );
  return `<div class="otd-profit-chart">${months
    .map((month) => {
      const row = map.get(month) || {};
      return `<div class="otd-profit-group">
        <div class="otd-profit-bars">
          <i title="报废 ${numOr(row["报废数量"], 0)}" style="height:${((numOr(row["报废数量"], 0) / max) * 100).toFixed(1)}%;background:#E5484D"></i>
          <i title="不良退料 ${numOr(row["不良退料数量"], 0)}" style="height:${((numOr(row["不良退料数量"], 0) / max) * 100).toFixed(1)}%;background:#F59E0B"></i>
        </div>
        <span>${month.slice(2)}</span>
      </div>`;
    })
    .join("")}</div><div class="otd-drill-legend"><i style="background:#E5484D"></i>报废数量 <i style="background:#F59E0B"></i>不良退料数量 · 按用料清单需求日期归月</div>`;
}

function otdAnalysisProfit(sales, purchase) {
  const map = new Map();
  for (const row of sales) {
    const month = String(row["月份"] || "");
    if (month) map.set(month, { sales: numOr(row["单量"], 0), purchase: 0 });
  }
  for (const row of purchase) {
    const month = String(row["月份"] || "");
    if (!month) continue;
    if (!map.has(month)) map.set(month, { sales: 0, purchase: 0 });
    map.get(month).purchase = numOr(row["单量"], 0);
  }
  const months = [...map.keys()].sort().slice(-12);
  if (!months.length) return `<div class="otd-empty">暂无月度数据</div>`;
  const max = Math.max(...months.map((month) => Math.max(map.get(month).sales, map.get(month).purchase)), 1);
  return `<div class="otd-profit-chart">${months
    .map((month) => {
      const item = map.get(month);
      return `<div class="otd-profit-group">
        <div class="otd-profit-bars">
          <i style="height:${((item.sales / max) * 100).toFixed(1)}%;background:#2B6CFF"></i>
          <i style="height:${((item.purchase / max) * 100).toFixed(1)}%;background:#F59E0B"></i>
        </div>
        <span>${month.slice(2)}</span>
      </div>`;
    })
    .join("")}</div><div class="otd-drill-legend"><i style="background:#2B6CFF"></i>销售单量 <i style="background:#F59E0B"></i>采购单量 · 金额已隐藏</div>`;
}

function otdAnalysisTable(type, rows) {
  const configs = {
    storage: {
      cols: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
      fields: ["订单号", "客户", "出库单号", "出库日期", "仓储天数", "状态"],
      widths: [22, 18, 15, 16, 13, 16],
    },
    production: {
      cols: ["生产订单号", "物料编码", "计划数量", "入库数量", "实际开工", "实际完工", "制造周期天数", "预警"],
      fields: ["生产订单号", "物料编码", "计划数量", "入库数量", "实际开工", "实际完工", "制造周期天数", "预警"],
      widths: [18, 14, 12, 12, 14, 14, 8, 8],
    },
    settlement: {
      cols: ["应收单号", "客户", "应收日期", "应收金额", "已收款金额", "回款比例", "状态"],
      fields: ["应收单号", "客户", "应收日期", "应收金额", "已收款金额", "回款比例", "状态"],
      money: [3, 4],
      widths: [18, 18, 14, 14, 14, 10, 12],
    },
    inventory: {
      cols: ["物料", "仓库", "数量"],
      fields: ["物料", "仓库", "数量"],
      widths: [34, 36, 30],
    },
    inspection: {
      cols: ["检验单号", "检验日期", "业务类型", "检验时长天数", "检验结果", "状态"],
      fields: ["检验单号", "检验日期", "业务类型", "检验时长天数", "检验结果", "状态"],
      widths: [20, 14, 16, 16, 16, 18],
    },
    quality: {
      cols: ["检验单号", "检验日期", "业务类型", "检验数量", "合格数量", "不合格数量", "检验结果", "状态"],
      fields: ["检验单号", "检验日期", "业务类型", "检验数量", "合格数量", "不合格数量", "检验结果", "状态"],
      widths: [15, 14, 12, 11, 11, 13, 13, 11],
    },
    defect: {
      cols: ["检验单号", "检验日期", "业务类型", "物料编码", "不合格数量", "供应商", "状态"],
      fields: ["检验单号", "检验日期", "业务类型", "物料编码", "不合格数量", "供应商", "状态"],
      widths: [15, 14, 12, 13, 11, 24, 11],
    },
    profit: {
      cols: ["月份", "销售单量", "采购单量", "差额"],
      fields: ["月份", "销售单量", "采购单量", "差额"],
      widths: [25, 25, 25, 25],
    },
    return: {
      cols: ["类型", "单据号", "日期", "往来单位", "物料", "数量"],
      fields: ["类型", "单据号", "日期", "往来单位", "物料", "数量"],
      widths: [12, 20, 17, 18, 17, 16],
    },
    turnover: {
      cols: ["指标", "数值", "口径"],
      fields: ["指标", "数值", "口径"],
      widths: [24, 18, 58],
    },
    age: {
      cols: ["物料", "仓库", "入库日期", "库龄天数", "库存数量", "库龄段"],
      fields: ["物料", "仓库", "入库日期", "库龄天数", "库存数量", "库龄段"],
      widths: [27, 14, 15, 10, 13, 21],
    },
    kitting: {
      cols: ["物料", "需求数量", "已领数量", "库存数量", "缺口数量", "影响工单数"],
      fields: ["物料", "需求数量", "已领数量", "库存数量", "缺口数量", "影响工单数"],
      widths: [26, 15, 15, 15, 14, 15],
    },
    loss: {
      cols: ["生产订单", "产品", "报废数量", "来料不良退料", "作业不良退料", "损耗率%", "日期"],
      fields: ["生产订单", "产品", "报废数量", "来料不良退料", "作业不良退料", "损耗率", "日期"],
      widths: [23, 15, 11, 13, 13, 10, 15],
    },
  };
  if (type === "defect") {
    rows = rows.filter((row) => numOr(row["不合格数量"], 0) > 0);
  }
  if (type === "turnover") {
    rows = rows.map((row) => ({ ...row, 数值: fmt(row["数值"]) }));
  }
  if (type === "profit") {
    const map = new Map();
    for (const row of (state.data && state.data.salesMonth) || []) {
      map.set(row["月份"], { 月份: row["月份"], 销售单量: numOr(row["单量"], 0), 采购单量: 0 });
    }
    for (const row of (state.data && state.data.purchaseMonth) || []) {
      if (!map.has(row["月份"])) map.set(row["月份"], { 月份: row["月份"], 销售单量: 0, 采购单量: 0 });
      map.get(row["月份"]).采购单量 = numOr(row["单量"], 0);
    }
    rows = [...map.values()]
      .sort((a, b) => String(b["月份"]).localeCompare(String(a["月份"])))
      .slice(0, 12)
      .map((row) => ({ ...row, 差额: row.销售单量 - row.采购单量 }));
  }
  const config = configs[type];
  if (!config) return `<div class="otd-empty">暂无明细</div>`;
  if (!rows.length) return `<div class="otd-empty">明细表待灌数</div>`;
  const showMoney = cfg().showMoney;
  const widths = config.widths || config.cols.map(() => 100 / config.cols.length);
  return `<div class="otd-drill-table-wrap"><table class="otd-table otd-table-drill">
    <colgroup>${widths.map((width) => `<col style="width:${width}%"/>`).join("")}</colgroup>
    <thead><tr>${config.cols.map((column) => `<th>${column}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .slice(0, 20)
      .map((row) => `<tr>${config.fields
        .map((field, index) => {
          let value = row[field];
          if (value === undefined || value === null || value === "") value = "—";
          if (config.money && config.money.includes(index) && !showMoney) value = "—";
          if (field === "状态" || field === "预警" || field === "核销状态" || field === "检验结果") {
            const cls = ["延误", "超期", "未回款", "不合格"].includes(String(value))
              ? "st-bad"
              : ["正常", "已完工", "已回款", "合格"].includes(String(value))
                ? "st-ok"
                : "st-muted";
            return `<td class="${cls}">${esc(value)}</td>`;
          }
          if (index === 0 || /日期|开工|完工/.test(field)) return `<td class="mono">${esc(value)}</td>`;
          return `<td class="ellipsis">${esc(value)}</td>`;
        })
        .join("")}</tr>`)
      .join("")}</tbody>
  </table></div>`;
}

function openAnalysisDrawer() {
  const existing = document.getElementById("otd-drawer");
  if (existing) existing.remove();
  const stageItems = ["营销", "计划", "采购", "制造", "仓储", "结算"];
  const analysisKeys = Object.keys(OTD_ANALYSIS_META);
  const groups = ["仓储", "制造", "财务", "质量", "库存", "计划"];
  const drawer = document.createElement("div");
  drawer.id = "otd-drawer";
  drawer.className = "otd-drawer-overlay";
  drawer.innerHTML = `<aside class="otd-drawer">
    <div class="otd-drawer-head"><h2>分析目录</h2><button class="otd-drawer-close" id="otd-drawer-close">×</button></div>
    <div class="otd-drawer-body">
      <div class="otd-drawer-group"><div class="g">OTD 阶段下钻</div>${stageItems
        .map((stage) => `<button class="otd-drawer-item" data-drawer-stage="${stage}"><span class="dot">↗</span>${stage}</button>`)
        .join("")}</div>
      ${groups
        .map((group) => {
          const items = analysisKeys.filter((key) => OTD_ANALYSIS_META[key].group === group);
          if (!items.length) return "";
          return `<div class="otd-drawer-group"><div class="g">${group}</div>${items
            .map((key) => `<button class="otd-drawer-item" data-drawer-analysis="${key}"><span class="dot">▦</span>${key}</button>`)
            .join("")}</div>`;
        })
        .join("")}
    </div>
  </aside>`;
  document.body.appendChild(drawer);
  const close = () => drawer.remove();
  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) close();
  });
  const closeBtn = document.getElementById("otd-drawer-close");
  if (closeBtn) closeBtn.addEventListener("click", close);
  drawer.querySelectorAll("[data-drawer-stage]").forEach((button) => {
    button.addEventListener("click", () => {
      state.otdDrill = button.getAttribute("data-drawer-stage") || "";
      state.otdAnalysis = "";
      state.otdDrillFilter = "";
      close();
      renderCockpit();
    });
  });
  drawer.querySelectorAll("[data-drawer-analysis]").forEach((button) => {
    button.addEventListener("click", () => {
      state.otdAnalysis = button.getAttribute("data-drawer-analysis") || "";
      state.otdDrill = "";
      state.otdDrillFilter = "";
      close();
      renderCockpit();
    });
  });
}

function renderAnalysis(key) {
  window.scrollTo(0, 0);
  const meta = OTD_ANALYSIS_META[key];
  if (!meta) {
    state.otdAnalysis = "";
    renderCockpit();
    return;
  }
  const stageMap = otdRowsToMap(state.data && state.data.otdStage, "阶段");
  const metrics = otdViewMetrics();
  const updateDate = state.updatedAt
    ? state.updatedAt.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })
    : "—";
  const sourceMap = {
    storage: state.data && state.data.storageDetail,
    production: state.data && state.data.productionDetail,
    settlement: state.data && state.data.settlementDetail,
    inventory: state.data && state.data.inventory,
    inspection: state.data && state.data.inspectionDetail,
    quality: state.data && state.data.inspectionDetail,
    defect: state.data && state.data.inspectionDetail,
    return: state.data && state.data.returnDetail,
    turnover: state.data && state.data.turnover,
    age: state.data && state.data.inventoryAgeDetail,
    kitting: state.data && state.data.kittingDetail,
    loss: state.data && state.data.lossDetail,
  };
  const rows = meta.source === "profit" ? [] : (meta.source ? sourceMap[meta.source] : []) || [];
  const kpis = meta.source ? otdAnalysisKpis(meta, stageMap, metrics) : [];
  const chart = meta.source ? otdAnalysisChart(meta, rows, metrics) : "";
  const table = meta.source ? otdAnalysisTable(meta.source, rows) : "";
  const periodLabel = { kitting: "近 180 天", loss: "近 12 个月", turnover: "当前快照", age: "当前快照" }[meta.source] || "近 12 个月";
  const sampleLabel = meta.source === "turnover" ? `指标 ${rows.length} 项` : `明细样本 ${fmt(rows.length)} 条`;

  app.innerHTML = `<div class="otd-app">
    <div class="otd-canvas">
      <header class="otd-analysis-head">
        <button class="otd-back" id="otd-back" title="返回 OTD">←</button>
        <div class="otd-analysis-title">
          <h1>${esc(key)}</h1>
          <span>数据更新日期：${updateDate}${sdkReady ? "" : `<span class="otd-demo">本地演示</span>`}</span>
        </div>
        <button class="otd-analysis-btn" id="otd-analysis-btn">分析目录</button>
      </header>
      ${
        kpis.length
          ? `<section class="otd-analysis-kpis">${kpis
              .map(
                ([label, value, unit, note]) => `<div class="otd-analysis-kpi">
                  <div class="l">${label}</div>
                  <div class="v">${value}<small>${unit || ""}</small></div>
                  <div class="n">${note || ""}</div>
                </div>`
              )
              .join("")}</section>`
          : ""
      }
      ${
        meta.source
          ? `<section class="otd-analysis-body">
              <div class="otd-analysis-card${meta.chart === "turnover" ? " otd-analysis-card--gauge" : ""}">
                <div class="head"><h3>${meta.chartTitle}</h3><span>${periodLabel} · 明细样本</span></div>
                ${chart}
              </div>
              <div class="otd-analysis-card otd-analysis-table">
                <div class="head"><h3>${meta.tableTitle}</h3><span>${meta.source === "profit" ? "近 12 个月 · 金额已隐藏" : sampleLabel}</span></div>
                ${table}
              </div>
            </section>`
          : `<section class="otd-analysis-placeholder-card">
              <div class="otd-drill-placeholder">
                <div class="mark">◌</div>
                <div class="t">数据源待接入</div>
                <div class="n">${esc(meta.note || "当前没有对应数据源")}</div>
              </div>
            </section>`
      }
    </div>
  </div>`;

  const back = document.getElementById("otd-back");
  if (back) {
    back.addEventListener("click", () => {
      state.otdAnalysis = "";
      state.otdDrill = "";
      renderCockpit();
    });
  }
  const menu = document.getElementById("otd-analysis-btn");
  if (menu) menu.addEventListener("click", openAnalysisDrawer);
  if (sdkReady) dash.setRendered().catch(() => {});
}

function renderCockpit() {
  if (state.otdAnalysis) renderAnalysis(state.otdAnalysis);
  else if (state.otdDrill) renderOtdDrill(state.otdDrill);
  else renderOtdPage();
}

function renderConfig() {
  const c = cfg();
  const tableOptions = (selected) =>
    [selected, ...state.tableNames.filter((n) => n !== selected)]
      .map((name) => `<option value="${esc(name)}" ${name === selected ? "selected" : ""}>${esc(name)}</option>`)
      .join("");

  const check = (key, label) =>
    `<label class="check"><input type="checkbox" data-section="${key}" ${c.sections[key] ? "checked" : ""}/> ${label}</label>`;

  app.innerHTML = `<div class="config-layout">
    <div class="preview"><div class="preview-otd"><div class="preview-otd-title">OTD 全生命周期</div><div class="preview-otd-sub">订单交付周期 · 8 阶段 · 订单漏斗 · 节点追踪</div><div class="preview-otd-note">保存配置后返回仪表盘查看完整看板</div></div></div>
    <aside class="config-form">
      <h2>${t.config}</h2>
      <label>${t.title}<input id="cfg-title" value="${esc(c.title)}" /></label>
      <label>${t.accent}<input id="cfg-accent" type="color" value="${esc(c.accent)}" /></label>
      <label class="check"><input type="checkbox" id="cfg-money" ${c.showMoney ? "checked" : ""}/> ${t.showMoney}</label>

      <h3>${t.tables}</h3>
      <label>${t.userTable}<select id="cfg-table-user">${tableOptions(c.tables.user)}</select></label>
      <label>${t.logTable}<select id="cfg-table-log">${tableOptions(c.tables.log)}</select></label>
      <label>${t.closeTable}<select id="cfg-table-close">${tableOptions(c.tables.close)}</select></label>
      <label>${t.scheduleTable}<select id="cfg-table-schedule">${tableOptions(c.tables.schedule)}</select></label>
      <label>${t.processTable}<select id="cfg-table-process">${tableOptions(c.tables.process)}</select></label>
      <label>${t.businessTable}<select id="cfg-table-business">${tableOptions(c.tables.business)}</select></label>
      <label>日单量表<select id="cfg-table-daily">${tableOptions(c.tables.daily)}</select></label>
      <label>单据状态表<select id="cfg-table-status">${tableOptions(c.tables.status)}</select></label>
      <label>往来单位表<select id="cfg-table-partner">${tableOptions(c.tables.partner)}</select></label>
      <label>审核时长表<select id="cfg-table-audit">${tableOptions(c.tables.audit)}</select></label>
      <label>${t.inventoryTable}<select id="cfg-table-inventory">${tableOptions(c.tables.inventory)}</select></label>
      <label>销售月度表<select id="cfg-table-sales-month">${tableOptions(c.tables.salesMonth)}</select></label>
      <label>销售客户表<select id="cfg-table-sales-customer">${tableOptions(c.tables.salesCustomer)}</select></label>
      <label>采购月度表<select id="cfg-table-purchase-month">${tableOptions(c.tables.purchaseMonth)}</select></label>
      <label>组织月度表<select id="cfg-table-org-month">${tableOptions(c.tables.orgMonth)}</select></label>
      <label>区域聚合表<select id="cfg-table-region">${tableOptions(c.tables.region)}</select></label>
      <label>时段热力表<select id="cfg-table-heat">${tableOptions(c.tables.heat)}</select></label>
      <label>出库月度表<select id="cfg-table-outstock">${tableOptions(c.tables.outstockMonth)}</select></label>
      <label>应收月度表<select id="cfg-table-receivable">${tableOptions(c.tables.receivableMonth)}</select></label>

      <h3>${t.sections}</h3>
      ${check("kpi", t.secKpi)}
      ${check("analytics", t.analytics)}
      ${check("region", t.region)}
      ${check("heat", t.heat)}
      ${check("funnel", t.funnel)}
      ${check("biz", t.secBiz)}
      ${check("mix", t.secMix)}
      ${check("audit", t.secAudit)}
      ${check("org", t.secOrg)}
      ${check("partner", t.secPartner)}
      ${check("stock", t.secStock)}
      ${check("user", t.secUser)}
      ${check("ops", t.secOps)}
      ${check("sub", t.secSub)}
      ${check("trend", t.secTrend)}
      ${check("close", t.secClose)}
      ${check("approval", t.secApproval)}
      ${check("applicant", t.secApplicant)}
      ${check("dept", t.secDept)}
      ${check("year", t.secYear)}
      ${check("system", t.secSystem)}
      ${check("mvp", t.secMvp)}

      <button id="cfg-save" class="primary">${t.save}</button>
      <p class="hint">${t.hint}</p>
    </aside>
  </div>`;
  document.getElementById("cfg-save").addEventListener("click", saveConfig);
}

async function saveConfig() {
  const sections = {};
  for (const input of document.querySelectorAll("input[data-section]")) {
    sections[input.dataset.section] = input.checked;
  }
  const next = {
    ...state.config,
    customConfig: {
      ...(state.config.customConfig || {}),
      title: document.getElementById("cfg-title").value,
      accent: document.getElementById("cfg-accent").value,
      showMoney: document.getElementById("cfg-money").checked,
      tables: {
        user: document.getElementById("cfg-table-user").value,
        log: document.getElementById("cfg-table-log").value,
        close: document.getElementById("cfg-table-close").value,
        schedule: document.getElementById("cfg-table-schedule").value,
        process: document.getElementById("cfg-table-process").value,
        business: document.getElementById("cfg-table-business").value,
        daily: document.getElementById("cfg-table-daily").value,
        status: document.getElementById("cfg-table-status").value,
        partner: document.getElementById("cfg-table-partner").value,
        audit: document.getElementById("cfg-table-audit").value,
        inventory: document.getElementById("cfg-table-inventory").value,
        salesMonth: document.getElementById("cfg-table-sales-month").value,
        salesCustomer: document.getElementById("cfg-table-sales-customer").value,
        purchaseMonth: document.getElementById("cfg-table-purchase-month").value,
        orgMonth: document.getElementById("cfg-table-org-month").value,
        region: document.getElementById("cfg-table-region").value,
        heat: document.getElementById("cfg-table-heat").value,
        outstockMonth: document.getElementById("cfg-table-outstock").value,
        receivableMonth: document.getElementById("cfg-table-receivable").value,
      },
      sections,
    },
  };
  state.config = next;
  if (sdkReady) {
    try {
      await dash.saveConfig(next);
    } catch (error) {
      state.error = String(error);
    }
  }
  applyTheme();
  await loadData();
  render();
}

function applyTheme() {
  const c = cfg();
  const root = document.documentElement;
  const theme = state.theme;
  root.style.setProperty("--accent", c.accent || "#22d3ee");
  if (theme) {
    root.style.setProperty("--bg", theme.chartBgColor || "#0b1220");
    root.style.setProperty("--text", theme.labelColorTokenList?.[0] || "#e6f1ff");
    root.style.setProperty("--muted", theme.labelColorTokenList?.[1] || "#7a92ad");
    root.style.setProperty("--palette-0", theme.themePalette?.[0] || c.accent);
  }
}

function render() {
  document.body.classList.toggle("fullscreen", sdkReady && state.mode === "FullScreen");
  const isConfig = state.mode === "Config" || state.mode === "Create";
  document.body.classList.toggle("otd-light", !isConfig);
  if (isConfig) renderConfig();
  else renderCockpit();
}

app.addEventListener("click", (event) => {
  const node = event.target.closest("[data-map-node]");
  if (!node) return;
  const name = node.getAttribute("data-map-node");
  if (!name) return;
  openOtdNodeDocs(name);
});

function renderBootSkeleton() {
  document.body.classList.add("otd-light");
  app.innerHTML = `<div class="otd-app otd-boot">
    <div class="otd-canvas">
      <header class="otd-header">
        <div class="otd-heading"><h1>OTD 全生命周期</h1></div>
        <div class="otd-skeleton-filters"><i></i><i></i><i></i></div>
      </header>
      <section class="otd-hero">
        <div class="otd-skeleton-hero"></div>
        <div class="otd-skeleton-metrics">${Array.from({ length: 4 }, () => `<i></i>`).join("")}</div>
      </section>
      <section class="otd-skeleton-flow">
        <div class="otd-skeleton-flow-line"></div>
        <div class="otd-skeleton-flow-nodes">${Array.from({ length: 11 }, () => `<i></i>`).join("")}</div>
      </section>
      <section class="otd-row">
        <div class="otd-skeleton-card"></div>
        <div class="otd-skeleton-card"></div>
      </section>
      <section class="otd-skeleton-card otd-skeleton-wide"></section>
    </div>
  </div>`;
}

async function init() {
  if (sdkReady) {
    try {
      state.mode = dash.state;
      state.config = await dash.getConfig();
      state.theme = await dash.getTheme().catch(() => null);
      state.tableNames = await listTableNames().catch(() => []);
      applyTheme();
      dash.onConfigChange(({ data }) => {
        state.config = data;
        applyTheme();
        render();
      });
      dash.onThemeChange(({ data }) => {
        state.theme = data;
        applyTheme();
        render();
      });
      if (state.mode === "Create") state.mode = "Config";
    } catch (error) {
      state.error = String(error);
    }
  }
  if (state.mode === "Config" || state.mode === "Create") {
    await loadData();
  } else {
    renderBootSkeleton();
    const started = Date.now();
    await loadData();
    const remain = 480 - (Date.now() - started);
    if (remain > 0) await new Promise((resolve) => setTimeout(resolve, remain));
  }
  render();
}

init();
window.__otdState = state;
