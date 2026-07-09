(function(){
  "use strict";
  var id = window.YUSCAN_PARTNER_ID || location.pathname.split("/").pop().replace(".html","");
  var app = document.getElementById("app");
  var copy = {
    bigone:{focus:"账户安全协作、认证状态同步、风险提示网络化"},
    dydx:{focus:"合作状态同步、交易场景服务、异常状态网络化"},
    coinex:{focus:"合作状态同步、资料字段整理、合作状态展示"},
    bitmart:{focus:"合作入口服务、资料字段整理、风险字段对齐"},
    lbank:{focus:"合作资料整理、账户状态服务、合作页面展示"},
    xt:{focus:"交易场景资料整理、服务状态映射、合作服务展示"},
    phemex:{focus:"品牌资料整理、合作入口服务、认证状态网络化"},
    bingx:{focus:"合作入口服务、交易资料整理、合作状态展示"},
    woox:{focus:"交易场景资料整理、合作入口服务、合作页面展示"},
    ascendex:{focus:"账户状态服务、合作资料整理、合作状态展示"}
  };
  function esc(v){return String(v==null?"":v).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}
  function fmtDate(ts){var d=new Date(ts);return isNaN(d.getTime())?"待同步":d.toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"});}
  function render(data){
    var sys=(data.systems||[]).find(function(s){return s.id===id;});
    if(!sys){app.innerHTML='<div class="loading">未找到合作页面</div>';return;}
    var records=(data.attestations||[]).filter(function(a){return a.sysId===id;}).sort(function(a,b){return String(a.recordId||"").localeCompare(String(b.recordId||""));});
    var c=copy[id]||{focus:"合作服务、资料整理、风险字段对齐"};
    document.title=sys.name+" · YuScan 合作服务资料";
    app.className="";
    app.innerHTML=
      '<div class="wrap">'+
        '<div class="topbar"><a class="brand" href="../index.html"><span class="mark">Y</span><span>YuScan</span></a><a class="navlink" href="../index.html#systems">返回合作伙伴</a></div>'+
        '<section class="hero" id="overview">'+
          '<div class="panel intro">'+
            '<span class="eyebrow"><span class="dot"></span>YuScan 合作服务资料</span>'+
            '<h1>'+esc(sys.name)+' 合作内容</h1>'+
            '<p class="lead">'+esc(sys.name)+' 已纳入 YuScan 合作服务网络。当前页面用于展示合作服务范围、合作摘要和接入状态。</p>'+
            '<div class="meta"><span class="pill">合作口径：'+esc(sys.accessStatus||"合作服务")+'</span><span class="pill">平台类型：'+esc(sys.type)+'</span><span class="pill">合作批次：'+esc(data.summary&&data.summary.latestBatch||"SRC-EX")+'</span></div>'+
          '</div>'+
          '<aside class="panel side">'+
            '<div class="logoBox">'+esc(sys.in||sys.name.slice(0,2))+'</div>'+
            '<div class="scoreGrid">'+
              '<div class="score"><span>合作记录</span><b>'+records.length+'</b></div>'+
              '<div class="score"><span>资料完整度</span><b>'+esc(sys.intc)+'%</b></div>'+
              '<div class="score"><span>资料评级</span><b>'+esc(sys.grade)+'</b></div>'+
              '<div class="score"><span>字段评分</span><b>'+esc(sys.P)+'</b></div>'+
            '</div>'+
          '</aside>'+
        '</section>'+
        '<section class="panel section" id="scope">'+
          '<h2>合作范围</h2>'+
          '<div class="grid">'+
            '<div class="card"><h3>合作重点</h3><p>'+esc(c.focus)+'。</p></div>'+
            '<div class="card"><h3>当前交付</h3><p>确认合作服务内容，整理服务范围与更新状态。</p></div>'+
            '<div class="card"><h3>后续补充</h3><p>合作说明、联调记录或技术接口说明可继续加入本页。</p></div>'+
          '</div>'+
        '</section>'+
        '<section class="panel section" id="status">'+
          '<h2>合作摘要</h2>'+
          '<div class="timeline">'+records.map(function(r){return '<div class="row"><div class="mono">'+esc(r.recordId)+'</div><div><b>'+esc(r.sourceTitle||r.ev)+'</b><div class="muted">'+esc(r.sourceClaim||"合作服务内容已记录")+'</div></div><div class="status">'+esc(r.evidenceKind||"合作记录")+'</div></div>';}).join("")+'</div>'+
        '</section>'+
        '<section class="section notice">公开说明：本页展示 YuScan 与合作伙伴的服务内容、合作范围与后续补充信息。</section>'+
      '</div>';
  }
  function initialServiceData(){var d=window.YUSCAN_SERVICE_DATA;if(!d)return null;return JSON.parse(JSON.stringify(d));}
  function usableSnapshot(data){if(!(data&&data.operator&&data.operator.name==="Jinyu"&&data.summary&&data.summary.profileModules===3&&Array.isArray(data.systems)&&data.systems.length===10&&Array.isArray(data.attestations)&&data.attestations.length===30))return false;var expected="ascendex,bigone,bingx,bitmart,coinex,dydx,lbank,phemex,woox,xt",ids=data.systems.map(function(s){return s&&s.id;}).sort();if(ids.join(",")!==expected||new Set(ids).size!==10)return false;var seen={},counts={};ids.forEach(function(key){counts[key]=0;});for(var i=0;i<data.attestations.length;i++){var a=data.attestations[i];if(!a||!a.recordId||seen[a.recordId]||!Object.prototype.hasOwnProperty.call(counts,a.sysId))return false;seen[a.recordId]=1;counts[a.sysId]++;}return ids.every(function(key){return counts[key]===3;});}
  var initial=initialServiceData();
  if(usableSnapshot(initial))render(initial);
  function fetchSnapshot(){var c=window.AbortController?new AbortController():null,t=c?setTimeout(function(){c.abort();},5000):null;return fetch("../api/snapshot",{cache:"no-store",signal:c?c.signal:void 0}).then(function(r){if(!r.ok)throw new Error("snapshot failed");return r.json();}).then(function(data){if(!usableSnapshot(data))throw new Error("snapshot incomplete");return data;}).then(function(data){if(t)clearTimeout(t);return data;},function(error){if(t)clearTimeout(t);throw error;});}
  fetchSnapshot().then(function(data){render(data);}).catch(function(){if(!usableSnapshot(initial))app.innerHTML='<div class="loading">无法加载合作页面</div>';});
})();
