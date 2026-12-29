import {useState} from 'react';
import {useExpenses} from '../context/ExpenseContext';
import {today,shift} from '../utils/calculations';
import {Card,Confirm} from '../components/ui';
export default function Settings(){
  const {list,clear,commit,theme,setTheme}=useExpenses();
  const [ask,setAsk]=useState(false);
  const demo=()=>{const rows=[];[0,-1,-2].forEach(n=>[['Salary',65000,'income','Salary'],['Rent and bills',18000,'expense','Bills & Utilities'],['Groceries',6200+n*400,'expense','Food & Dining'],['Fuel',2500,'expense','Transportation']].forEach(([title,amount,type,category],i)=>rows.push({id:`demo${n}${i}`,title,amount,type,category,date:`${shift(today().slice(0,7),n)}-01`,method:'UPI',description:'Sample'})));commit(rows,'Sample data loaded')};
  return <Card title="Settings"><p>Currency: <b>INR (₹)</b></p>
    <div className="form-check form-switch mb-3"><input className="form-check-input" type="checkbox" id="dark" checked={theme==='dark'} onChange={e=>setTheme(e.target.checked?'dark':'light')}/><label htmlFor="dark">Dark theme</label></div>
    <div className="d-flex gap-2 mb-4"><button className="btn btn-outline-primary" disabled={!!list.length} onClick={demo}>Load sample data</button><button className="btn btn-outline-danger" disabled={!list.length} onClick={()=>setAsk(true)}>Clear all data</button></div>
    <small className="text-secondary">ExpenseMate 1.0.0. Your data stays in this browser.</small>
    {ask&&<Confirm text="Delete all transactions? This cannot be undone." onNo={()=>setAsk(false)} onYes={()=>{clear();setAsk(false)}}/>}</Card>;
}
