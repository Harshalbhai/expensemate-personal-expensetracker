import {useState} from 'react';
import {useExpenses} from '../context/ExpenseContext';
import {CATS} from '../utils/calculations';
import TransactionTable from '../components/TransactionTable';
import {Card,Confirm} from '../components/ui';
export default function Transactions({query,setQuery,onEdit}){
  const {list,remove}=useExpenses();
  const [f,setF]=useState({cat:'',type:'',from:'',to:'',sort:'new'});
  const [page,setPage]=useState(1),[del,setDel]=useState(null);
  const set=k=>e=>{setF({...f,[k]:e.target.value});setPage(1)};
  const sorts={new:(a,b)=>b.date.localeCompare(a.date),old:(a,b)=>a.date.localeCompare(b.date),high:(a,b)=>b.amount-a.amount,low:(a,b)=>a.amount-b.amount};
  const rows=list.filter(t=>(t.title+' '+(t.description||'')).toLowerCase().includes(query.toLowerCase())&&(!f.cat||t.category===f.cat)&&(!f.type||t.type===f.type)&&(!f.from||t.date>=f.from)&&(!f.to||t.date<=f.to)).sort(sorts[f.sort]);
  const pages=Math.max(1,Math.ceil(rows.length/10)),p=Math.min(page,pages);
  const select=(k,label,opts)=><div className="col-6 col-lg-2"><select aria-label={label} className="form-select" value={f[k]} onChange={set(k)}>{opts.map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></div>;
  return <Card title={`All transactions (${rows.length})`}><div className="row g-2 mb-3">
    <div className="col-12 col-lg-2"><input className="form-control" placeholder="Search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}}/></div>
    {select('cat','Category',[['','All categories'],...[...new Set([...CATS.expense,...CATS.income])].map(c=>[c,c])])}
    {select('type','Type',[['','All types'],['income','Income'],['expense','Expense']])}
    {['from','to'].map(k=><div className="col-6 col-lg-2" key={k}><input type="date" aria-label={`${k} date`} title={`${k} date`} className="form-control" value={f[k]} onChange={set(k)}/></div>)}
    {select('sort','Sort',[['new','Newest'],['old','Oldest'],['high','Highest amount'],['low','Lowest amount']])}</div>
    <TransactionTable rows={rows.slice((p-1)*10,p*10)} onEdit={onEdit} onDelete={setDel}/>
    <div className="d-flex justify-content-end align-items-center gap-2 mt-3"><button className="btn btn-sm btn-outline-primary" disabled={p===1} onClick={()=>setPage(p-1)}>Previous</button><small>Page {p} of {pages}</small><button className="btn btn-sm btn-outline-primary" disabled={p===pages} onClick={()=>setPage(p+1)}>Next</button></div>
    {del&&<Confirm text={`Delete "${del.title}"?`} onNo={()=>setDel(null)} onYes={()=>{remove(del.id);setDel(null)}}/>}</Card>;
}
