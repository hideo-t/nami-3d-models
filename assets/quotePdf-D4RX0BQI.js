function e(e,t){let n=new TextEncoder,r=[],i=[0],a=0;function o(e){let t=typeof e==`string`?n.encode(e):e;r.push(t),a+=t.byteLength}function s(e,n,r,s=!1){i[e]=a,o(e+` 0 obj
`+n),r&&(o(`
stream
`),s&&t?.push({start:a,length:r.byteLength}),o(r),o(`
endstream`)),o(`
endobj
`)}o(`%PDF-1.4
%ëèèè
`),s(1,`<< /Type /Catalog /Pages 2 0 R >>`);let c=e.map((e,t)=>String(3+t*3)+` 0 R`);s(2,`<< /Type /Pages /Count `+e.length+` /Kids [`+c.join(` `)+`] >>`);for(let[t,r]of e.entries()){let e=3+t*3,i=n.encode(`q
595.28 0 0 841.89 0 0 cm
/Estimate Do
Q
`);s(e,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Estimate `+(e+2)+` 0 R >> >> /Contents `+(e+1)+` 0 R >>`),s(e+1,`<< /Length `+i.byteLength+` >>`,i.buffer),s(e+2,`<< /Type /XObject /Subtype /Image /Width `+r.width+` /Height `+r.height+` /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length `+r.jpeg.byteLength+` >>`,r.jpeg,!0)}let l=a;return o(`xref
0 `+i.length+`
0000000000 65535 f 
`),i.slice(1).forEach(e=>o(String(e).padStart(10,`0`)+` 00000 n 
`)),o(`trailer
<< /Size `+i.length+` /Root 1 0 R >>
startxref
`+l+`
%%EOF
`),new Blob(r,{type:`application/pdf`})}export{e as t};