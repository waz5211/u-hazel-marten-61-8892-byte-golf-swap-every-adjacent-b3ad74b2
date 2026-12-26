let f=require('fs'),{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,file=f.readdirSync(i)[0];
f.writeFileSync(o+'/'+file.slice(0,-2)+'out',f.readFileSync(i+'/'+file,'utf8').split('\n').map(row=>row.replace(/(.)(.)/gus,'$2$1')).join('\n'));
