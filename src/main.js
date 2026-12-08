import { bitable } from "@lark-base-open/js-sdk";
import { CHINA_PROVINCES, CHINA_MAP_WIDTH, CHINA_MAP_HEIGHT } from "./china-map.js";
import { WORLD_COUNTRIES, WORLD_WIDTH, WORLD_HEIGHT } from "./world-map.js";
import "./style.css";

const app = document.getElementById("app");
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
    otdLate: "agg_otd_late",
    otdOrder: "agg_otd_order",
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
    { 指标: "已开票订单", 数值: 9189, 期间: "近 12 个月" },
    { 指标: "出库单数", 数值: 43657, 期间: "近 12 个月" },
    { 指标: "应收单数", 数值: 58698, 期间: "近 12 个月" },
  ],
  otdKpi: [
    { 指标: "订单数", 数值: 27457, 单位: "张" },
    { 指标: "已交付订单", 数值: 10819, 单位: "张" },
    { 指标: "已开票订单", 数值: 9983, 单位: "张" },
    { 指标: "平均交付天数", 数值: 17.8, 单位: "天" },
    { 指标: "准时交付率", 数值: 56.9, 单位: "%" },
    { 指标: "平均超期天数", 数值: 15.5, 单位: "天" },
  ],
  otdStage: [
    { 阶段: "审核", 平均天数: 0.2, 目标天数: 2, 达成率: 100 },
    { 阶段: "出库", 平均天数: 17.8, 目标天数: 45, 达成率: 100 },
    { 阶段: "开票", 平均天数: 26.9, 目标天数: 7, 达成率: 26 },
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
    const base = new Date("2026-11-30T00:00:00");
    for (let i = 0; i < 48; i++) {
      const order = new Date(base.getTime() - i * 7 * 86400000);
      const fmtDay = (d) => d.toISOString().slice(0, 10);
      const approve = new Date(order.getTime() + (i % 2) * 86400000);
      const ship = new Date(order.getTime() + (10 + (i * 3) % 30) * 86400000);
      const invoice = i % 4 === 0 ? null : new Date(ship.getTime() + (20 + (i * 5) % 25) * 86400000);
      const due = new Date(order.getTime() + 21 * 86400000);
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

async function readTableByName(name) {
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
    }
    pageToken = res.hasMore ? res.pageToken : undefined;
  } while (pageToken);
  return rows;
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
      state.salesCustomer = DEMO.salesCustomer;
      state.otdOrders = mapOtdOrders(DEMO.otdOrder);
    } else {
      const [users, logs, close, schedules, process, inventory, salesMonth, purchaseMonth, orgMonth, region, heat, outstockMonth, receivableMonth, daily, status, partner, audit, country, funnel, otdKpi, otdStage, otdLate] = await Promise.all([
        readTableByName(c.tables.user),
        readTableByName(c.tables.log),
        readTableByName(c.tables.close),
        readTableByName(c.tables.schedule),
        readTableByName(c.tables.process),
        readTableByName(c.tables.inventory),
        readTableByName(c.tables.salesMonth),
        readTableByName(c.tables.purchaseMonth),
        readTableByName(c.tables.orgMonth),
        readTableByName(c.tables.region),
        readTableByName(c.tables.heat),
        readTableByName(c.tables.outstockMonth),
        readTableByName(c.tables.receivableMonth),
        readTableByName(c.tables.daily),
        readTableByName(c.tables.status),
        readTableByName(c.tables.partner),
        readTableByName(c.tables.audit),
        readTableByName(c.tables.country),
        readTableByName(c.tables.funnel),
        readTableByName(c.tables.otdKpi),
        readTableByName(c.tables.otdStage),
        readTableByName(c.tables.otdLate),
        readTableByName(c.tables.otdOrder),
      ]);
      state.data = { users, logs, close, schedules, process, inventory, salesMonth, purchaseMonth, orgMonth, region, heat, outstockMonth, receivableMonth, daily, status, partner, audit, country, funnel, otdKpi, otdStage, otdLate, otdOrder };
      state.otdOrders = mapOtdOrders(otdOrder);
      console.log("[otd] tables:", state.tableNames.join(","));
      console.log("[otd] otdOrder rows:", otdOrder.length, "mapped:", state.otdOrders.length);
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
  { key: "审核", icon: "📋", tint: "#e8f0ff", color: "#2b6cff" },
  { key: "履约", icon: "🚚", tint: "#e9f7ef", color: "#12a150" },
  { key: "开票", icon: "🧾", tint: "#fff3e6", color: "#f59e0b" },
  { key: "计划", icon: "🗂", tint: "#f1f2f6", color: "#8a94a6", pending: true },
  { key: "采购", icon: "📦", tint: "#f1f2f6", color: "#8a94a6", pending: true },
  { key: "制造", icon: "⚙️", tint: "#f1f2f6", color: "#8a94a6", pending: true },
  { key: "检验", icon: "🔍", tint: "#f1f2f6", color: "#8a94a6", pending: true },
  { key: "回款", icon: "💰", tint: "#f1f2f6", color: "#8a94a6", pending: true },
];

function daysBetween(a, b) {
  if (!a || !b) return null;
  const start = new Date(`${a}T00:00:00`);
  const end = new Date(`${b}T00:00:00`);
  const diff = (end - start) / 86400000;
  return Number.isFinite(diff) && diff >= 0 ? diff : null;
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
    leadDays: avg(fulfill),
  };
}

function otdStageCards(metrics) {
  const values = {
    审核: { days: metrics.approveDays, target: 2 },
    履约: { days: metrics.fulfillDays, target: 45 },
    开票: { days: metrics.invoiceDays, target: 7 },
  };
  return OTD_STAGE_META.map((meta) => {
    const value = values[meta.key];
    if (!value) {
      return `<div class="otd-chip pending">
        <span class="otd-chip-icon">${meta.icon}</span>
        <div class="otd-chip-body">
          <div class="otd-chip-name">${meta.key}</div>
          <div class="otd-chip-value">待接入</div>
          <div class="otd-chip-meta">数据源未关联</div>
        </div>
      </div>`;
    }
    const rate = value.days > 0 ? Math.min(100, Math.round((value.target / value.days) * 100)) : 100;
    const tone = rate >= 90 ? "good" : rate >= 60 ? "warn" : "bad";
    return `<div class="otd-chip ${tone}">
      <span class="otd-chip-icon" style="background:${meta.tint};color:${meta.color}">${meta.icon}</span>
      <div class="otd-chip-body">
        <div class="otd-chip-name">${meta.key}</div>
        <div class="otd-chip-value">${value.days.toFixed(1)}<small>天</small></div>
        <div class="otd-chip-meta">目标 ${value.target} 天 · 达成 ${rate}%</div>
      </div>
    </div>`;
  }).join("");
}

function otdFunnelBars(metrics) {
  const total = Math.max(metrics.orders, 1);
  const steps = [
    { label: "已下单", value: metrics.orders, color: "#2b6cff" },
    { label: "已出库", value: metrics.delivered, color: "#12a150" },
    { label: "已开票", value: metrics.invoiced, color: "#7c5cff" },
  ];
  return `<div class="otd-funnel">${steps
    .map((step, index) => {
      const pct = Math.max(6, (step.value / total) * 100);
      return `<div class="otd-funnel-row">
        <span class="otd-funnel-label">${step.label}</span>
        <div class="otd-funnel-track">
          <i style="width:${pct}%;background:${step.color}"></i>
          <span class="otd-funnel-count">${fmt(step.value)}</span>
        </div>
        <span class="otd-funnel-rate">${index === 0 ? "100%" : `${Math.round((step.value / total) * 100)}%`}</span>
      </div>`;
    })
    .join("")}</div>`;
}

function otdTimeline(rows) {
  const row = rows[0];
  if (!row) return `<div class="empty">${t.empty}</div>`;
  const nodes = [
    { label: "下单", value: row.orderDate },
    { label: "审核", value: row.approveDate },
    { label: "出库", value: row.shipDate },
    { label: "开票", value: row.invoiceDate },
  ];
  return `<div class="otd-timeline">
    ${nodes
      .map(
        (node, index) => `<div class="otd-node ${node.value ? "done" : "todo"}">
          <span class="otd-node-index">${index + 1}</span>
          <div class="otd-node-body">
            <div class="otd-node-label">${node.label}</div>
            <div class="otd-node-date">${node.value || "—"}</div>
          </div>
        </div>`
      )
      .join("")}
  </div>`;
}

function otdTable(rows) {
  if (!rows.length) return `<div class="empty">${t.empty}</div>`;
  return `<div class="otd-table-wrap"><table class="otd-table">
    <thead><tr>
      <th>订单号</th><th>客户</th><th>公司</th><th>订单日期</th><th>承诺交期</th>
      <th>出库日期</th><th>开票日期</th><th>当前节点</th><th>状态</th><th>超期</th>
    </tr></thead>
    <tbody>${rows
      .slice(0, 60)
      .map(
        (row) => `<tr>
          <td class="mono">${esc(row.bill)}</td>
          <td class="ellipsis">${esc(row.customer)}</td>
          <td class="ellipsis">${esc(row.company)}</td>
          <td class="mono">${esc(row.orderDate)}</td>
          <td class="mono">${esc(row.dueDate)}</td>
          <td class="mono">${esc(row.shipDate)}</td>
          <td class="mono">${esc(row.invoiceDate)}</td>
          <td>${esc(row.node)}</td>
          <td><span class="otd-status ${row.status === "延误" ? "bad" : row.status === "未交付" ? "muted" : "good"}">${esc(row.status)}</span></td>
          <td class="mono ${row.delay > 0 ? "danger" : ""}">${row.delay > 0 ? `+${row.delay}d` : "-"}</td>
        </tr>`
      )
      .join("")}</tbody>
  </table></div>`;
}

function otdOptions(list, selected) {
  return [`<option value="">全部</option>`]
    .concat(
      list.map(
        (item) => `<option value="${esc(item)}" ${item === selected ? "selected" : ""}>${esc(item)}</option>`
      )
    )
    .join("");
}

function renderOtdPage() {
  const all = state.otdOrders || [];  const rows = otdFilteredOrders();
  const metrics = otdMetrics(rows);
  const companies = [...new Set(all.map((r) => r.company).filter(Boolean))].slice(0, 40);
  const customers = [...new Set(all.map((r) => r.customer).filter(Boolean))].slice(0, 60);
  const filters = state.otdFilters || {};
  const updateDate = state.updatedAt ? state.updatedAt.toLocaleDateString("zh-CN") : "-";
  const targetLead = 45;
  const reach = targetLead > 0 ? Math.min(100, Math.round((targetLead / Math.max(metrics.leadDays, 0.1)) * 100)) : 0;

  app.innerHTML = `<div class="otd-app">
    ${state.error ? `<div class="otd-error">数据读取失败：${esc(state.error)} · 表 ${esc((state.tableNames || []).length)} 张</div>` : ""}    <header class="otd-header">
      <div class="otd-title">
        <span class="otd-logo">📊</span>
        <div>
          <h1>ERP OTD 全生命周期</h1>
          <p>订单交付周期分析 · 数据更新 ${updateDate}</p>
        </div>
      </div>
      <div class="otd-filters">
        <label>公司${`<select id="f-company">${otdOptions(companies, filters.company)}</select>`}</label>
        <label>客户${`<select id="f-customer">${otdOptions(customers, filters.customer)}</select>`}</label>
        <label>订单号<input id="f-search" value="${esc(filters.search || "")}" placeholder="搜索订单号" /></label>
        <label>期间<select id="f-period">
          <option value="">近 12 个月</option>
          <option value="90" ${filters.period === "90" ? "selected" : ""}>近 3 个月</option>
          <option value="180" ${filters.period === "180" ? "selected" : ""}>近 6 个月</option>
        </select></label>
      </div>
    </header>

    <section class="otd-hero">
      <div class="otd-big">
        <div class="otd-big-label">订单平均交付天数</div>
        <div class="otd-big-value">${metrics.leadDays.toFixed(0)}<small>天</small></div>
        <div class="otd-big-meta">目标 ${targetLead} 天 · 达成率 ${reach}%</div>
        <div class="otd-big-sub">订单 ${fmt(metrics.orders)} · 已交付 ${fmt(metrics.delivered)} · 准时率 ${metrics.onTimeRate.toFixed(1)}% · 平均超期 ${metrics.avgDelay.toFixed(1)} 天</div>
      </div>
      <div class="otd-chips">${otdStageCards(metrics)}</div>
    </section>

    <section class="otd-row">
      <div class="otd-card otd-card-funnel">
        <div class="otd-card-head"><h2>订单漏斗模型</h2><span>近 12 个月</span></div>
        ${otdFunnelBars(metrics)}
      </div>
      <div class="otd-card otd-card-track">
        <div class="otd-card-head"><h2>订单追踪</h2><span>按订单日期倒序 · 共 ${fmt(rows.length)} 张</span></div>
        ${otdTable(rows)}
      </div>
    </section>

    <section class="otd-card">
      <div class="otd-card-head"><h2>节点追踪</h2><span>最新订单 ${esc(rows[0]?.bill || "-")}</span></div>
      ${otdTimeline(rows)}
    </section>
  </div>`;

  const bind = (id, key, parse) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", () => {
      state.otdFilters = { ...(state.otdFilters || {}), [key]: parse ? parse(el.value) : el.value };
      renderOtdPage();
    });
  };
  bind("f-company", "company");
  bind("f-customer", "customer");
  bind("f-period", "period");
  const search = document.getElementById("f-search");
  if (search) {
    search.addEventListener("input", () => {
      state.otdFilters = { ...(state.otdFilters || {}), search: search.value };
      renderOtdPage();
    });
  }
  if (sdkReady) dash.setRendered().catch(() => {});
}

function mapOtdOrders(rows) {
  return (rows || []).map((row) => ({
    bill: String(row["订单号"] || ""),
    customer: String(row["客户"] || ""),
    company: String(row["公司"] || ""),
    orderDate: String(row["订单日期"] || ""),
    dueDate: String(row["承诺交期"] || ""),
    approveDate: String(row["审核日期"] || ""),
    shipDate: String(row["出库日期"] || ""),
    invoiceDate: String(row["开票日期"] || ""),
    node: String(row["当前节点"] || ""),
    status: String(row["状态"] || ""),
    delay: Number(row["超期天数"]) || 0,
  }));
}

function renderCockpit() {
  renderOtdPage();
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
    <div class="preview">${cockpitHtml()}</div>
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
  await loadData();
  render();
  if (sdkReady && !state.salesCustomer) {
    loadSalesCustomers().then(() => render());
  }
}

init();
window.__otdState = state;
