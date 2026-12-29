export const inr=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n);
export const today=()=>new Date().toLocaleDateString('en-CA');
export const shift=(m,n)=>{const [y,mo]=m.split('-').map(Number);return new Date(y,mo-1+n,1).toLocaleDateString('en-CA').slice(0,7)};
export const inMonth=(l,m)=>l.filter(t=>t.date.startsWith(m));
export const total=(l,type)=>Math.round(l.filter(t=>t.type===type).reduce((s,t)=>s+t.amount*100,0))/100;
export const byCategory=l=>Object.entries(l.filter(t=>t.type==='expense').reduce((a,t)=>({...a,[t.category]:(a[t.category]||0)+t.amount}),{})).map(([name,value])=>({name,value})).sort((a,b)=>b.value-a.value);
export const change=(now,prev)=>prev?`${now>=prev?'▲':'▼'} ${Math.abs((now-prev)/Math.abs(prev)*100).toFixed(1)}% vs previous month`:'No previous month data';
export const CATS={expense:['Food & Dining','Transportation','Shopping','Entertainment','Bills & Utilities','Healthcare','Education','Travel','Personal Care','Other'],income:['Salary','Freelance','Business','Investment','Gift','Other']};
export const METHODS=['Cash','UPI','Debit Card','Credit Card','Bank Transfer'];
