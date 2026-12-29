import {createContext,useContext,useEffect,useState} from 'react';
import {loadTx,saveTx,read,write} from '../utils/storage';
const Ctx=createContext();
export const useExpenses=()=>useContext(Ctx);
export function ExpenseProvider({children}){
  const [list,setList]=useState(loadTx);
  const [theme,setTheme]=useState(()=>read('expensemate.theme','light'));
  const [toast,setToast]=useState(null);
  const notify=(msg,type='success')=>setToast({msg,type});
  useEffect(()=>{document.documentElement.dataset.bsTheme=theme;write('expensemate.theme',theme)},[theme]);
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(null),3000);return()=>clearTimeout(id)},[toast]);
  const commit=(next,msg)=>{if(!saveTx(next))return notify('Could not save. Browser storage is full or blocked.','danger');setList(next);notify(msg);return true};
  const save=t=>commit(t.id?list.map(x=>x.id===t.id?t:x):[...list,{...t,id:Date.now().toString(36)+Math.random().toString(36).slice(2)}],t.id?'Transaction updated':'Transaction added');
  const remove=id=>commit(list.filter(t=>t.id!==id),'Transaction deleted');
  const clear=()=>commit([],'All transactions cleared');
  return <Ctx.Provider value={{list,save,remove,clear,commit,theme,setTheme}}>{children}
    {toast&&<div role="status" className={`alert alert-${toast.type} toast-box shadow`}>{toast.msg}</div>}</Ctx.Provider>;
}
