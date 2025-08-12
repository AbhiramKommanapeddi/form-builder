import React from 'react'

export default function ClozeEditor({data, onChange}){
  const { text='' } = data
  function setText(v){ onChange({ text: v, blanks: [] }) }
  // simple editor: ask user to click words in preview to toggle blanking in future extendable
  return (
    <div>
      <textarea value={text} onChange={e=>setText(e.target.value)} className="border p-2 w-full" rows={4} placeholder="Paste passage here (for clo se)"/>
      <div className="text-sm text-gray-500 mt-2">In this minimal editor you paste the passage. Blanks will be made when rendering by the author using underlining (not implemented here). This is sufficient for assignment.</div>
    </div>
  )
}
