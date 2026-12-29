import {useState} from 'react';
import {LayoutDashboard,List,PlusCircle,BarChart3,Settings as Cog,Menu,CircleUser,Wallet} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import TransactionForm from './components/TransactionForm';
import {today} from './utils/calculations';
const NAV=[['dashboard','Dashboard',LayoutDashboard],['transactions','All Transactions',List],['add','Add Expense',PlusCircle],['analytics','Analytics',BarChart3],['settings','Settings',Cog]];
export default function App(){
  const [page,setPage]=useState('dashboard'),[open,setOpen]=useState(false),[edit,setEdit]=useState(null),[query,setQuery]=useState(''),[month,setMonth]=useState(today().slice(0,7));
  const go=p=>{setPage(p);setEdit(null);setOpen(false)};
  return <div className="shell"><aside className={open?'side open':'side'}><div className="h5 fw-bold mb-4"><Wallet className="accent"/> ExpenseMate</div>{NAV.map(([id,name,I])=><button key={id} className={`nav-btn ${page===id?'active':''}`} onClick={()=>go(id)}><I size={18}/>{name}</button>)}</aside>
  {open&&<div className="scrim" onClick={()=>setOpen(false)}/>}
  <main><header className="d-flex flex-wrap align-items-center gap-2 mb-4"><button aria-label="Menu" className="btn d-lg-none" onClick={()=>setOpen(true)}><Menu/></button>
    <div className="me-auto"><h1 className="h4 fw-bold mb-0">Welcome back!</h1><small className="text-secondary">{new Date().toLocaleDateString('en-IN',{dateStyle:'full'})}</small></div>
    <input className="form-control w-auto" placeholder="Search transactions" value={query} onChange={e=>{setQuery(e.target.value);if(page!=='transactions')go('transactions')}}/>
    {['dashboard','analytics'].includes(page)&&<input type="month" aria-label="Month" className="form-control w-auto" value={month} onChange={e=>e.target.value&&setMonth(e.target.value)}/>}<CircleUser aria-label="Profile"/></header>
    {page==='dashboard'&&<Dashboard month={month} viewAll={()=>go('transactions')}/>}
    {page==='transactions'&&<Transactions query={query} setQuery={setQuery} onEdit={t=>{setEdit(t);setPage('add')}}/>}
    {page==='add'&&<TransactionForm key={edit?.id||'new'} initial={edit} done={()=>go(edit?'transactions':'dashboard')}/>}
    {page==='analytics'&&<Analytics month={month}/>}
    {page==='settings'&&<Settings/>}
  </main></div>;
}
