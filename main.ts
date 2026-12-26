let f=require('fs'),{MAKEFUN_INPUT_DIR:src='/input',MAKEFUN_OUTPUT_DIR:dst='/output'}=process.env,file=f.readdirSync(src)[0];
f.writeFileSync(dst+'/'+file.slice(0,-2)+'out',f.readFileSync(src+'/'+file,'utf8').split('\n').map(row=>row.replace(/(.)(.)/gus,'$2$1')).join('\n'));
