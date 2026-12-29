import {Wallet,TrendingUp,TrendingDown,PiggyBank} from 'lucide-react';
import {useExpenses} from '../context/ExpenseContext';
import {inr,inMonth,total,shift,change} from '../utils/calculations';
import {Card,Empty} from '../components/ui';
import {IncomeExpenseChart,CategoryChart} from '../components/Charts';
import TransactionTable from '../components/TransactionTable';
export default function Dashboard({month,viewAll}){
  const {list}=useExpenses();
  const cur=inMonth(list,month),prev=inMonth(list,shift(month,-1));
  const net=l=>total(l,'income')-total(l,'expense');
  const upto=m=>list.filter(t=>t.date.slice(0,7)<=m);
  const cards=[['Total balance',net(upto(month)),net(upto(shift(month,-1))),Wallet],['Income',total(cur,'income'),total(prev,'income'),TrendingUp],['Expenses',total(cur,'expense'),total(prev,'expense'),TrendingDown],['Savings',net(cur),net(prev),PiggyBank]];
  const recent=[...list].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  return <div className="row g-3">{cards.map(([n,v,p,I])=><div className="col-sm-6 col-xl-3" key={n}><Card className="h-100"><I className="accent"/><div className="small text-secondary mt-2">{n}</div><div className="h4 fw-bold">{inr(v)}</div><small className="text-secondary">{change(v,p)}</small></Card></div>)}
    <div className="col-xl-8"><Card title="Income and expenses, last 6 months" className="h-100"><IncomeExpenseChart list={list} month={month}/></Card></div>
    <div className="col-xl-4"><Card title="Expense breakdown" className="h-100"><CategoryChart list={cur}/></Card></div>
    <div className="col-12"><Card title="Recent transactions">{recent.length?<TransactionTable rows={recent}/>:<Empty/>}<button className="btn btn-link px-0" onClick={viewAll}>View all transactions</button></Card></div></div>;
}
