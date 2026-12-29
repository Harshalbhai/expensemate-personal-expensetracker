import {useState} from 'react';
import {useExpenses} from '../context/ExpenseContext';
import {CATS,METHODS,today} from '../utils/calculations';
import {Card} from './ui';
export default function TransactionForm({initial,done}){
  const {save}=useExpenses();
  const [f,setF]=useState(initial||{title:'',amount:'',type:'expense',category:'',date:today(),method:'UPI',description:''});
  const [err,setErr]=useState({});
  const set=e=>setF({...f,[e.target.name]:e.target.value,...(e.target.name==='type'&&{category:''})});
  const submit=e=>{e.preventDefault();const x={};
    if(!f.title.trim())x.title='Enter a title';
    if(!(Number(f.amount)>0&&Number.isFinite(Number(f.amount))))x.amount='Amount must be greater than zero';
    if(!f.category)x.category='Choose a category';
    if(!f.date)x.date='Choose a date';
    setErr(x); if(!Object.keys(x).length&&save({...f,title:f.title.trim(),amount:Math.round(f.amount*100)/100}))done();
  };
  const field=(name,label,options,type='text')=><div className="col-md-6"><label className="form-label" htmlFor={name}>{label}</label>
    {options?<select id={name} name={name} value={f[name]} onChange={set} className={`form-select ${err[name]?'is-invalid':''}`}><option value="" disabled>Select</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select>
    :<input id={name} name={name} type={type} step="0.01" value={f[name]} onChange={set} className={`form-control ${err[name]?'is-invalid':''}`}/>}
    <div className="invalid-feedback">{err[name]}</div></div>;
  return <Card title={initial?'Edit transaction':'Add transaction'}><form noValidate onSubmit={submit} className="row g-3">
    {field('title','Title')}{field('amount','Amount (₹)',null,'number')}{field('type','Type',['expense','income'])}{field('category','Category',CATS[f.type])}{field('date','Date',null,'date')}{field('method','Payment method',METHODS)}
    <div className="col-12"><label className="form-label" htmlFor="description">Description (optional)</label><textarea id="description" name="description" className="form-control" value={f.description} onChange={set}/></div>
    <div className="col-12 d-flex gap-2"><button className="btn btn-primary">{initial?'Save changes':'Add transaction'}</button><button type="button" className="btn btn-outline-secondary" onClick={done}>Cancel</button></div>
  </form></Card>;
}
