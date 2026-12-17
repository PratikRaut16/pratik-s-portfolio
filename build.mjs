import {build} from 'esbuild'
import {cpSync,existsSync} from 'node:fs'
if(existsSync('public')) cpSync('public','dist',{recursive:true})
await build({entryPoints:['App.jsx'],bundle:true,minify:true,outfile:existsSync('public')?'dist/app.js':'app.js',define:{'process.env.NODE_ENV':'"production"'}})
