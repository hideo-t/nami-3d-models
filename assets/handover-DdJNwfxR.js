import{B as e,G as t,L as n,M as r,N as i,O as a}from"./stage-BcQMQXj9.js";import{i as o,n as s,r as c}from"./studio-w4r_DqVO.js";import{An as l,On as u,kn as d}from"./appearance-By7eHCpO.js";function f(e,t,n){let r=(n,r)=>`<label><input type="checkbox" autocomplete="off"
    data-${n}="${e}" name="${e}-${n}" aria-label="${t}の${r}">${r}</label>`;return`<section><div><strong>${t}</strong>${n}</div>
    <div class="handover-marks">${r(`reentry`,`再入力`)}${r(`verify`,`照合`)}</div></section>`}function p(p,m){let{project:h,book:g,design:_,profile:v}=p.draft,y=a(g,_);if(y.total!==p.amount||y.subtotal!==p.known)throw Error(`発行時の金額と照合できません。元のPDFをご確認ください。`);let b=g.catalog,x=new Map;for(let e of _.placements)x.set(e.id,(x.get(e.id)??0)+1);let S=[...x].map(([e,t])=>{let r=n(b,e),a=r.openingWidth&&r.openingHeight?`　開口 `+r.openingWidth+` × `+r.openingHeight+` mm`:``;return`<li>${u(r.maker)}　${u(r.name)} ／ ${u(r.sku)}　× ${t}
      <small>${u(i(r)+a)} ／ ${u(r.color)}　関連部材　${u(r.parts||`未設定`)}</small></li>`}),C=(r,i)=>{let a=b.prices[r]??e();return`<small>${i}　${u(n(b,r).sku)}　商品 ${t(a.sale)}　工賃 ${t(a.labor)}　付帯 ${t(a.extra)}　価格更新日 ${u(a.updated||`未設定`)}</small>`},w=y.rows.map(e=>{let t=n(b,e.id??e.standard),i=e.id?C(e.id,`採用単価`):``,a=e.standard&&!e.unchanged?C(e.standard,`標準控除`):``,o=e.unchanged?``:`<small>商品差額 ${r(e.equipment)}　工賃差額 ${r(e.labor)}　付帯差額 ${r(e.extra)}</small>`,s=e.unchanged&&e.amount!==null?`本体に含む`:r(e.amount);return`<li>${e.id?``:`取外し　`}${u(t.name)}　${s}
      ${i}${a}${o}</li>`}),T=e=>e.label+` `+(e.included?`本体に含む`:e.excluded?`別途`:r(e.amount)),E=e=>e.key===`transport`||e.key===`install`,D=y.unresolved.length?`<p class="warning">要見積　${u(y.unresolved.join(`、`))}。未確定の設備は工賃・付帯工事費も判明分に含みません。</p>`:``,O=l(`転記チェック`,`
    <header><div>発行番号　${u(p.number)}<small>${u(p.note)}</small></div>
      <strong>${o(y)}</strong></header>
    ${D}
    <p>正式見積は既存の社内手順で作成します。手入力し直した項目は「再入力」、元資料と照らした項目は「照合」に印を付けます。</p>
    <div class="handover-list">
      ${f(`project`,`案件と版`,`<div>${u(h.title)} ／ ${u(s(p.draft))}</div>
        <small>作成日 ${u(h.date)}　有効期限 ${u(h.expires)}</small>`)}
      ${f(`products`,`採用設備と仕上げ`,`<details><summary>型番・数量・規格寸法　${_.placements.length} 点</summary>
        <ul>${S.join(``)}</ul><small>${y.finishes.map(e=>u(e.label+`　`+e.value)+` `+t(e.price)).join(` ／ `)}</small></details>`)}
      ${f(`pricing`,`標準控除・工賃・税`,`<div>標準 ${t(y.standard)}　差額 ${r(y.delta)}　内消費税（${u(y.taxRate)}%）${t(y.tax)}</div>
        <details><summary>価格と工事費の内訳</summary><small>標準本体 ${t(y.base)}　仕上げ・オプション ${t(y.options)}</small>
        <ul>${w.join(``)}</ul><small>${y.other.filter(e=>!E(e)).map(T).join(` ／ `)}</small></details>`)}
      ${f(`site`,`運搬・設置・現場条件`,`<div>${y.other.filter(E).map(T).join(` ／ `)}</div>
        <small>車台　${u(v.title)}　${c}</small>`)}
    </div><small data-handover-status role="status"></small>`,`<b data-handover-count aria-live="polite"></b>
    <button class="border" data-read-pdf="${u(p.key)}">${d(`back`,15)} 提案書に戻る</button>`,!0);O.classList.add(`handover`);let k=O.querySelector(`.handover-list`),A=[...k.querySelectorAll(`input`)],j=O.querySelector(`[data-handover-status]`),M=O.querySelector(`[data-handover-count]`),N=`nami:handover:v1:`+(m?`demo`:`sales`)+`:`+p.key,P=()=>{let e=e=>k.querySelectorAll(`input[data-`+e+`]:checked`).length;M.textContent=`再入力 `+e(`reentry`)+` 件　照合 `+e(`verify`)+` 件`};j.textContent=`印はこのブラウザーに発行版ごとに保存します。元の提案書は変わりません。`;try{let e=JSON.parse(localStorage.getItem(N)??`{}`);for(let t of A)t.checked=e?.[t.name]===!0}catch{j.textContent=`記録を読み込めませんでした。`}P(),k.onchange=()=>{P();try{localStorage.setItem(N,JSON.stringify(Object.fromEntries(A.map(e=>[e.name,e.checked])))),j.textContent=`このブラウザーに印を保存しました。元の提案書は変わりません。`}catch{j.textContent=`保存できません。印はこの画面を閉じると失われます。`}}}export{p as showHandover};