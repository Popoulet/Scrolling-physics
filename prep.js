const fs=require('fs');fs.rmSync('www/katex',{recursive:true,force:true});fs.cpSync('node_modules/katex/dist','www/katex',{recursive:true});console.log('KaTeX copié dans www/katex');
