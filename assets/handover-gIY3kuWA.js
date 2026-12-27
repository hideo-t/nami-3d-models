import{J as e,U as t,W as n,Z as r,nt as i,z as a}from"./stage-DVRsYLDd.js";import{i as o,n as s,r as c}from"./studio-C9hF2gJA.js";import{Mn as l,Nn as u,jn as d}from"./appearance-KS5EnHHM.js";function f(e,t,n){let r=(n,r)=>`<label><input type="checkbox" autocomplete="off"
    data-${n}="${e}" name="${e}-${n}" aria-label="${t}の${r}">${r}</label>`;return`<section><div><strong>${t}</strong>${n}</div>
    <div class="handover-marks">${r(`reentry`,`再入力`)}${r(`verify`,`照合`)}</div></section>`}function p(p,m){let{project:h,book:g,design:_,profile:v}=p.draft,y=a(g,_);if(y.total!==p.amount||y.subtotal!==p.known)throw Error(`発行時の金額と照合できません。元のPDFをご確認ください。`);let b=g.catalog,x=new Map;for(let e of _.placements)x.set(e.id,(x.get(e.id)??0)+1);let S=[...x].map(([t,r])=>{let i=e(b,t),a=i.openingWidth&&i.openingHeight?`　開口 `+i.openingWidth+` × `+i.openingHeight+` mm`:``;return`<li>${d(i.maker)}　${d(i.name)} ／ ${d(i.sku)}　× ${r}
      <small>${d(n(i)+a)} ／ ${d(i.color)}　関連部材　${d(i.parts||`未設定`)}</small></li>`}),C=(t,n)=>{let a=b.prices[t]??r();return`<small>${n}　${d(e(b,t).sku)}　商品 ${i(a.sale)}　工賃 ${i(a.labor)}　付帯 ${i(a.extra)}　価格更新日 ${d(a.updated||`未設定`)}</small>`},w=y.rows.map(n=>{let r=e(b,n.id??n.standard),i=n.id?C(n.id,`採用単価`):``,a=n.standard&&!n.unchanged?C(n.standard,`標準控除`):``,o=n.unchanged?``:`<small>商品差額 ${t(n.equipment)}　工賃差額 ${t(n.labor)}　付帯差額 ${t(n.extra)}</small>`,s=n.unchanged&&n.amount!==null?`本体に含む`:t(n.amount);return`<li>${n.id?``:`取外し　`}${d(r.name)}　${s}
      ${i}${a}${o}</li>`}),T=e=>e.label+` `+(e.included?`本体に含む`:e.excluded?`別途`:t(e.amount)),E=e=>e.key===`transport`||e.key===`install`,D=y.unresolved.length?`<p class="warning">要見積　${d(y.unresolved.join(`、`))}。未確定の設備は工賃・付帯工事費も判明分に含みません。</p>`:``,O=u(`転記チェック`,`
    <header><div>発行番号　${d(p.number)}<small>${d(p.note)}</small></div>
      <strong>${o(y)}</strong></header>
    ${D}
    <p>正式見積は既存の社内手順で作成します。手入力し直した項目は「再入力」、元資料と照らした項目は「照合」に印を付けます。</p>
    <div class="handover-list">
      ${f(`project`,`案件と版`,`<div>${d(h.title)} ／ ${d(s(p.draft))}</div>
        <small>作成日 ${d(h.date)}　有効期限 ${d(h.expires)}</small>`)}
      ${f(`products`,`採用設備と仕上げ`,`<details><summary>型番・数量・規格寸法　${_.placements.length} 点</summary>
        <ul>${S.join(``)}</ul><small>${y.finishes.map(e=>d(e.label+`　`+e.value)+` `+i(e.price)).join(` ／ `)}</small></details>`)}
      ${f(`pricing`,`標準控除・工賃・税`,`<div>標準 ${i(y.standard)}　差額 ${t(y.delta)}　内消費税（${d(y.taxRate)}%）${i(y.tax)}</div>
        <details><summary>価格と工事費の内訳</summary><small>標準本体 ${i(y.base)}　仕上げ・オプション ${i(y.options)}</small>
        <ul>${w.join(``)}</ul><small>${y.other.filter(e=>!E(e)).map(T).join(` ／ `)}</small></details>`)}
      ${f(`site`,`運搬・設置・現場条件`,`<div>${y.other.filter(E).map(T).join(` ／ `)}</div>
        <small>車台　${d(v.title)}　${c}</small>`)}
    </div><small data-handover-status role="status"></small>`,`<b data-handover-count aria-live="polite"></b>
    <button class="border" data-read-pdf="${d(p.key)}">${l(`back`,15)} 提案書に戻る</button>`,!0);O.classList.add(`handover`);let k=O.querySelector(`.handover-list`),A=[...k.querySelectorAll(`input`)],j=O.querySelector(`[data-handover-status]`),M=O.querySelector(`[data-handover-count]`),N=`nami:handover:v1:`+(m?`demo`:`sales`)+`:`+p.key,P=()=>{let e=e=>k.querySelectorAll(`input[data-`+e+`]:checked`).length;M.textContent=`再入力 `+e(`reentry`)+` 件　照合 `+e(`verify`)+` 件`};j.textContent=`印はこのブラウザーに発行版ごとに保存します。元の提案書は変わりません。`;try{let e=JSON.parse(localStorage.getItem(N)??`{}`);for(let t of A)t.checked=e?.[t.name]===!0}catch{j.textContent=`記録を読み込めませんでした。`}P(),k.onchange=()=>{P();try{localStorage.setItem(N,JSON.stringify(Object.fromEntries(A.map(e=>[e.name,e.checked])))),j.textContent=`このブラウザーに印を保存しました。元の提案書は変わりません。`}catch{j.textContent=`保存できません。印はこの画面を閉じると失われます。`}}}export{p as showHandover};