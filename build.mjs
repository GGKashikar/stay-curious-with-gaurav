import {mkdirSync,copyFileSync} from 'node:fs';
for(const folder of ['public','netlify/functions']) mkdirSync(folder,{recursive:true});
for(const file of ['index.html','content.js']) copyFileSync(file,'public/'+file);
copyFileSync('newsletter.mjs','netlify/functions/newsletter.mjs');
