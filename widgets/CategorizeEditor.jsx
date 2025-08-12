import React from 'react'

export default function CategorizeEditor({data, onChange}){
  const { prompt='', categories=[], items=[] } = data

  function setPrompt(v){ onChange({ prompt: v }) }
  function addCategory(){ const id = Date.now().toString()+Math.random(); onChange({ categories: [...categories, {id, label:'New Category'}] }) }
  function updateCategory(idx, patch){ const next = categories.map((c,i)=> i===idx? {...c,...patch}:c); onChange({ categories: next }) }
  function addItem(){ const id = Date.now().toString()+Math.random(); onChange({ items: [...items, {id, text:'Item', correctCategoryId:null}] }) }
  function updateItem(idx, patch){ const next = items.map((it,i)=> i===idx? {...it,...patch}:it); onChange({ items: next }) }

  return (
    <div>
      <input placeholder="Prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} className="border p-1 w-full mb-2"/>
      <div className="mb-2">
        <strong>Categories</strong>
        <div className="space-y-1 mt-1">
          {categories.map((c,idx)=>(
            <div key={c.id} className="flex gap-2">
              <input value={c.label} onChange={e=>updateCategory(idx,{label:e.target.value})} className="border p-1 flex-1"/>
            </div>
          ))}
        </div>
        <button onClick={addCategory} className="mt-2 px-2 py-1 bg-gray-200 rounded">Add category</button>
      </div>

      <div>
        <strong>Items</strong>
        <div className="space-y-1 mt-1">
          {items.map((it,idx)=>(
            <div key={it.id} className="flex gap-2 items-center">
              <input value={it.text} onChange={e=>updateItem(idx,{text:e.target.value})} className="border p-1 flex-1"/>
              <select value={it.correctCategoryId||''} onChange={e=>updateItem(idx,{correctCategoryId:e.target.value||null})} className="border p-1">
                <option value="">-- correct category --</option>
                {categories.map(c=> <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
          ))}
        </div>
        <button onClick={addItem} className="mt-2 px-2 py-1 bg-gray-200 rounded">Add item</button>
      </div>
    </div>
  )
}
