const f=require('fs')
const i=f.readdirSync('/input')[0]
const d=(''+f.readFileSync('/input/'+i)).split('\n')
const o=d.slice(1,+d[0]+1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n'
f.mkdirSync('/output',{recursive:true})
f.writeFileSync('/output/'+i.slice(0,-2)+'out',o)
