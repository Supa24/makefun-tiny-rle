f=require("fs")
f.writeFileSync('/output/'+(i=f.readdirSync(p='/input/')),(''+f.readFileSync(p+i)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))