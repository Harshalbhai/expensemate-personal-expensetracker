const KEY='expensemate.tx';
const valid=t=>t&&t.id&&typeof t.title==='string'&&Number.isFinite(t.amount)&&t.amount>0&&['income','expense'].includes(t.type)&&/^\d{4}-\d{2}-\d{2}$/.test(t.date);
export const read=(k,f)=>{try{return localStorage.getItem(k)??f}catch{return f}};
export const write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
export function loadTx(){
  const raw=read(KEY,null); if(!raw)return [];
  try{const d=JSON.parse(raw); if(Array.isArray(d)&&d.every(valid))return d;
    write(KEY+'.backup',raw); return Array.isArray(d)?d.filter(valid):[];
  }catch{write(KEY+'.backup',raw);return []}
}
export const saveTx=list=>write(KEY,JSON.stringify(list));
