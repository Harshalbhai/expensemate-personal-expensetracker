import {Pencil,Trash2} from 'lucide-react';
import {inr} from '../utils/calculations';
import {Empty} from './ui';
export default function TransactionTable({rows,onEdit,onDelete}){
  if(!rows.length)return <Empty text="No transactions to show."/>;
  return <div className="table-responsive"><table className="table table-hover align-middle mb-0"><thead><tr><th>Title</th><th>Category</th><th>Type</th><th>Date</th><th>Payment</th><th className="text-end">Amount</th>{onEdit&&<th/>}</tr></thead>
  <tbody>{rows.map(t=><tr key={t.id}><td>{t.title}<div className="small text-secondary">{t.description}</div></td><td>{t.category}</td><td className="text-capitalize">{t.type}</td><td className="text-nowrap">{t.date}</td><td>{t.method}</td>
  <td className={`text-end fw-semibold text-nowrap ${t.type==='income'?'text-success':'text-danger'}`}>{t.type==='income'?'+':'−'}{inr(t.amount)}</td>
  {onEdit&&<td className="text-nowrap"><button aria-label="Edit" className="btn btn-sm" onClick={()=>onEdit(t)}><Pencil size={16}/></button><button aria-label="Delete" className="btn btn-sm text-danger" onClick={()=>onDelete(t)}><Trash2 size={16}/></button></td>}</tr>)}</tbody></table></div>;
}
