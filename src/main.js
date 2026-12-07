import { bitable } from "@lark-base-open/js-sdk";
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
    approval: "审批效率",
    applicant: "申请人排行",
    dept: "部门排行",
    year: "年度分布",
    mvp: "收益 MVP",
    system: "系统分布",
    avgDays: "平均处理",
    closedRate: "已闭环",
    slowest: "最长处理",
    secApproval: "审批效率",
    secApplicant: "申请人",
    secDept: "部门",
    secYear: "年度",
    secMvp: "收益 MVP",
    secSystem: "系统分布",
    days: "天",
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
    approval: "承認効率",
    applicant: "申請者ランキング",
    dept: "部門ランキング",
    year: "年度分布",
    mvp: "収益 MVP",
    system: "システム分布",
    avgDays: "平均処理",
    closedRate: "完了率",
    slowest: "最長処理",
    secApproval: "承認効率",
    secApplicant: "申請者",
    secDept: "部門",
    secYear: "年度",
    secMvp: "収益 MVP",
    secSystem: "システム",
    days: "日",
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
    approval: "Approval efficiency",
    applicant: "Top applicants",
    dept: "Top departments",
    year: "By year",
    mvp: "Benefit MVP",
    system: "By system",
    avgDays: "Avg days",
    closedRate: "Closed",
    slowest: "Slowest",
    secApproval: "Approval",
    secApplicant: "Applicants",
    secDept: "Departments",
    secYear: "Year",
    secMvp: "Benefit MVP",
    secSystem: "Systems",
    days: "d",
  },
};

const lang = (navigator.language || "zh").slice(0, 2).toLowerCase();
const t = I18N[lang] || I18N.zh;

const DEFAULTS = {
  title: "ERP 运维驾驶舱",
  accent: "#22d3ee",
  tables: {
    user: "dim_user",
    log: "fact_operate_log",
    close: "fact_month_end",
    schedule: "dim_schedule",
    process: "ERP优化记录",
  },
  sections: {
    kpi: true,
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
  config: { dataConditions: [], customConfig: {} },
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

async function loadData() {
  const c = cfg();
  state.loading = true;
  try {
    if (!sdkReady) {
      state.data = DEMO;
    } else {
      const [users, logs, close, schedules, process] = await Promise.all([
        readTableByName(c.tables.user),
        readTableByName(c.tables.log),
        readTableByName(c.tables.close),
        readTableByName(c.tables.schedule),
        readTableByName(c.tables.process),
      ]);
      state.data = { users, logs, close, schedules, process };
    }
    state.updatedAt = new Date();
    state.error = "";
  } catch (error) {
    state.error = String(error && error.message ? error.message : error);
    state.data = DEMO;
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

  return {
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
  return `<div class="trend-wrap">
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="trend">
      <path d="${area}" class="trend-area"></path>
      <path d="${line}" class="trend-line"></path>
    </svg>
    <div class="trend-labels">${points.map((p) => `<span>${esc(p.label)}</span>`).join("")}</div>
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

function cockpitHtml() {
  const c = cfg();
  const m = compute();
  const sections = c.sections;
  const avgCost = m.avgCost >= 1000 ? `${(m.avgCost / 1000).toFixed(1)}s` : `${Math.round(m.avgCost)}ms`;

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

    ${sections.kpi ? `<section class="kpi-strip">
      ${kpiCard(t.users, fmt(m.users), "人", `${t.normal} ${fmt(m.active)} / ${t.disabled} ${fmt(m.disabled)}`)}
      ${kpiCard(t.disabledUsers, fmt(m.disabled), "个")}
      ${kpiCard(t.schedules, fmt(m.schedules), "个")}
      ${kpiCard(t.closeBlocked, fmt(m.closeBlocked), "项")}
      ${kpiCard(t.ops7d, fmt(m.recentLogs), "次")}
      ${kpiCard(t.avgCost, avgCost, "", `${fmt(m.logs)} logs`)}
    </section>` : ""}

    <section class="grid">
      ${sections.user ? panel(t.userStatus, donut(m.active, m.disabled), "span-1") : ""}
      ${sections.ops ? panel(t.topOps, bars(m.topOps, t.empty), "span-2") : ""}
      ${sections.sub ? panel(t.subsystems, bars(m.subsystems, t.empty), "span-2") : ""}
      ${sections.trend ? panel(t.trend, areaChart(m.trend), "span-2") : ""}
      ${sections.close ? panel(t.closeProgress, closeProgress(m.closeModules), "span-2") : ""}
      ${sections.approval ? panel(t.approval, approvalHtml(m), "span-1") : ""}
      ${sections.applicant ? panel(t.applicant, bars(m.applicants, t.empty), "span-2") : ""}
      ${sections.dept ? panel(t.dept, bars(m.depts, t.empty), "span-2") : ""}
      ${sections.year ? panel(t.year, bars(m.years, t.empty), "span-2") : ""}
      ${sections.system ? panel(t.system, bars(m.systems, t.empty), "span-2") : ""}
      ${sections.mvp ? panel(t.mvp, mvpHtml(m.mvps), "span-2") : ""}
    </section>
    ${state.error ? `<div class="error">${esc(state.error)}</div>` : ""}
  </div>`;
}

function renderCockpit() {
  app.innerHTML = cockpitHtml();
  const refresh = document.getElementById("refresh-btn");
  if (refresh) {
    refresh.addEventListener("click", async () => {
      await loadData();
      renderCockpit();
    });
  }
  if (sdkReady) dash.setRendered().catch(() => {});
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

      <h3>${t.tables}</h3>
      <label>${t.userTable}<select id="cfg-table-user">${tableOptions(c.tables.user)}</select></label>
      <label>${t.logTable}<select id="cfg-table-log">${tableOptions(c.tables.log)}</select></label>
      <label>${t.closeTable}<select id="cfg-table-close">${tableOptions(c.tables.close)}</select></label>
      <label>${t.scheduleTable}<select id="cfg-table-schedule">${tableOptions(c.tables.schedule)}</select></label>
      <label>${t.processTable}<select id="cfg-table-process">${tableOptions(c.tables.process)}</select></label>

      <h3>${t.sections}</h3>
      ${check("kpi", t.secKpi)}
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
      tables: {
        user: document.getElementById("cfg-table-user").value,
        log: document.getElementById("cfg-table-log").value,
        close: document.getElementById("cfg-table-close").value,
        schedule: document.getElementById("cfg-table-schedule").value,
        process: document.getElementById("cfg-table-process").value,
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
  if (state.mode === "Config" || state.mode === "Create") renderConfig();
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
}

init();
