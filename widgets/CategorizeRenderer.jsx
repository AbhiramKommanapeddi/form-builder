import React, {useState} from 'react'

export default function CategorizeRenderer({question}){
  const { prompt, categories=[], items=[] } = question
  const [mapping, setMapping] = useState({}) // itemId -> categoryId
  const [pool, setPool] = useState(items.map(it=>it.id))

  function onDragStart(e, itemId){ e.dataTransfer.setData('text/plain', itemId) }
  function onDrop(e, categoryId){
    const itemId = e.dataTransfer.getData('text/plain')
    if(!itemId) return
    setMapping(prev=>({...prev, [itemId]: categoryId}))
    setPool(prev=>prev.filter(id=>id!==itemId))
    e.preventDefault()
  }
  function onAllowDrop(e){ e.preventDefault() }
  return (
    <div className="p-3 border rounded">
      <div className="mb-2 font-semibold">{prompt}</div>
      <div className="flex gap-4">
        <div className="w-1/3">
          <div className="mb-2 font-medium">Pool</div>
          <div className="space-y-2">
            {pool.map(id=>{
              const it = items.find(x=>x.id===id)
              return <div key={id} draggable onDragStart={(e)=>onDragStart(e,id)} className="p-2 border rounded cursor-grab">{it.text}</div>
            })}
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4">
          {categories.map(c=>(
            <div key={c.id} onDrop={(e)=>onDrop(e,c.id)} onDragOver={onAllowDrop} className="min-h-[120px] border p-2 rounded">
              <div className="font-medium mb-2">{c.label}</div>
              <div className="space-y-2">
                {Object.entries(mapping).filter(([itemId,catId])=>catId===c.id).map(([itemId])=>{
                  const it = items.find(x=>x.id===itemId)
                  return <div key={itemId} className="p-2 border rounded">{it.text}</div>
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
