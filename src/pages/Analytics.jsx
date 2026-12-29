import {useExpenses} from '../context/ExpenseContext';
import {inr,inMonth,total,byCategory,today,shift,change} from '../utils/calculations';
import {Card} from '../components/ui';
import {IncomeExpenseChart,CategoryChart,DailyChart} from '../components/Charts';
export default function Analytics({month}){
  const {list}=useExpenses();
  const cur=inMonth(list,month),cats=byCategory(cur),spent=total(cur,'expense'),income=total(cur,'income');
  const [y,m]=month.split('-').map(Number);
  const days=month===today().slice(0,7)?+today().slice(8):new Date(y,m,0).getDate();
  const top=cur.filter(t=>t.type==='expense').sort((a,b)=>b.amount-a.amount)[0];
  const stats=[['Income',inr(income)],['Expenses',inr(spent)],['Savings',inr(income-spent)],['Transactions',cur.length],['Top category',cats[0]?.name||'None'],['Highest expense',top?`${top.title}, ${inr(top.amount)}`:'None'],['Average daily spend',inr(spent/days)],['Expense change',change(spent,total(inMonth(list,shift(month,-1)),'expense'))]];
  return <div className="row g-3">{stats.map(([k,v])=><div className="col-6 col-lg-3" key={k}><Card className="h-100"><small className="text-secondary">{k}</small><div className="fw-bold">{v}</div></Card></div>)}
    <div className="col-lg-6"><Card title="Monthly income vs expense"><IncomeExpenseChart list={list} month={month}/></Card></div>
    <div className="col-lg-6"><Card title="Daily expense trend"><DailyChart list={cur} month={month}/></Card></div>
    <div className="col-lg-6"><Card title="Expenses by category" className="h-100"><CategoryChart list={cur}/></Card></div>
    <div className="col-lg-6"><Card title="Top 5 spending categories" className="h-100">{cats.slice(0,5).map(c=><div key={c.name} className="mb-3"><div className="d-flex justify-content-between"><span>{c.name}</span><b>{inr(c.value)}</b></div><div className="progress"><div className="progress-bar" style={{width:`${c.value/cats[0].value*100}%`}}/></div></div>)}</Card></div></div>;
}
