import {ResponsiveContainer,BarChart,Bar,LineChart,Line,PieChart,Pie,Cell,XAxis,YAxis,Tooltip,Legend,CartesianGrid} from 'recharts';
import {inr,inMonth,total,shift,byCategory} from '../utils/calculations';
import {Empty} from './ui';
const COLORS=['#5b4bdb','#8b7cf6','#e5679a','#f2a63b','#2fb39a','#3b9ee8','#b565d8','#d9604c','#7a9e3f','#8890a4'];
const Box=({children})=><ResponsiveContainer width="100%" height={270}>{children}</ResponsiveContainer>;
export function IncomeExpenseChart({list,month}){
  const data=[-5,-4,-3,-2,-1,0].map(n=>{const m=shift(month,n),l=inMonth(list,m);return {m,Income:total(l,'income'),Expenses:total(l,'expense')}});
  return <Box><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" fontSize={11}/><YAxis fontSize={11} width={55}/><Tooltip formatter={inr}/><Legend/><Bar dataKey="Income" fill="#2fb39a" radius={4}/><Bar dataKey="Expenses" fill="#5b4bdb" radius={4}/></BarChart></Box>;
}
export function CategoryChart({list}){
  const data=byCategory(list),sum=total(list,'expense');
  if(!data.length)return <Empty text="No expenses this month."/>;
  return <><Box><PieChart><Pie data={data} dataKey="value" innerRadius={70} outerRadius={110}>{data.map((d,i)=><Cell key={d.name} fill={COLORS[i%10]}/>)}</Pie><Tooltip formatter={inr}/></PieChart></Box>
  {data.map((d,i)=><div key={d.name} className="d-flex justify-content-between small py-1"><span><i className="dot" style={{background:COLORS[i%10]}}/>{d.name}</span><span>{inr(d.value)} ({(d.value/sum*100).toFixed(1)}%)</span></div>)}</>;
}
export function DailyChart({list,month}){
  const [y,m]=month.split('-').map(Number);
  const data=Array.from({length:new Date(y,m,0).getDate()},(_,i)=>({day:i+1,Expenses:total(list.filter(t=>+t.date.slice(8)===i+1),'expense')}));
  return <Box><LineChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="day" fontSize={11}/><YAxis fontSize={11} width={55}/><Tooltip formatter={inr} labelFormatter={d=>`Day ${d}`}/><Line dataKey="Expenses" stroke="#5b4bdb" strokeWidth={2} dot={false}/></LineChart></Box>;
}
