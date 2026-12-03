// Keep deployed artifacts only for active channels. Version history lives in the activity archive.
const fs=require('node:fs'),path=require('node:path');
const quiet={skipLog:{reqBody:true,resBody:true}};
async function retainCurrentHostingVersion(api,site='orbitrail'){
 if(!['orbitrail','orbitrail-c6ff3'].includes(site))throw Error('Unexpected Hosting site');
 const livePath=`/sites/${site}/channels/live`;
 const current=(await api.get(livePath,quiet)).body.release?.version?.name;
 if(!current?.startsWith(`sites/${site}/versions/`))throw Error('Cannot identify current live version; no deletion performed');
 await api.patch(livePath,{retainedReleaseCount:1},{...quiet,queryParams:{updateMask:'retainedReleaseCount'}});
 // Never remove a version actively served by another channel, if previews are introduced later.
 const protectedVersions=new Set([current]);
 let token;
 do{const page=(await api.get(`/sites/${site}/channels`,{...quiet,queryParams:{pageSize:100,...(token?{pageToken:token}:{})}})).body;
  for(const channel of page.channels||[])if(channel.release?.version?.name)protectedVersions.add(channel.release.version.name);
  token=page.nextPageToken;
 }while(token);
 const versions=[];token=undefined;
 do{const page=(await api.get(`/sites/${site}/versions`,{...quiet,queryParams:{pageSize:100,...(token?{pageToken:token}:{})}})).body;
  versions.push(...(page.versions||[]));token=page.nextPageToken;
 }while(token);
 const deleted=[];
 for(const version of versions){
  if(version.status!=='FINALIZED'||protectedVersions.has(version.name))continue;
  if(!new RegExp('^sites/'+site+'/versions/[a-zA-Z0-9_-]+$').test(version.name))throw Error('Unexpected version target');
  const active=(await api.get(livePath,quiet)).body.release?.version?.name;
  if(active!==current)throw Error('Concurrent live release detected; cleanup stopped');
  await api.delete('/'+version.name,quiet);deleted.push(version.name);
 }
 const remaining=(await api.get(`/sites/${site}/versions`,{...quiet,queryParams:{pageSize:100}})).body.versions||[];
 if(remaining.some(v=>v.status==='FINALIZED'&&!protectedVersions.has(v.name)))throw Error('Old finalized versions still remain');
 return {current,deleted,retained:remaining.filter(v=>v.status==='FINALIZED').map(v=>v.name)};
}
async function main(){
 const candidates=[process.env.FIREBASE_TOOLS_PATH,path.join(process.env.APPDATA||'','npm/node_modules/firebase-tools'),'/usr/local/lib/node_modules/firebase-tools','/usr/lib/node_modules/firebase-tools'].filter(Boolean);
 let base;
 try{base=path.dirname(require.resolve('firebase-tools/package.json'));}catch{base=candidates.find(p=>fs.existsSync(path.join(p,'lib/apiv2.js')));}
 if(!base)throw Error('Cannot locate Firebase CLI library. Set FIREBASE_TOOLS_PATH to its package directory.');
 const {configstore}=require(path.join(base,'lib/configstore')),{requireAuth}=require(path.join(base,'lib/requireAuth')),{Client}=require(path.join(base,'lib/apiv2'));
 await requireAuth({project:'orbitrail-c6ff3',user:configstore.get('user'),tokens:configstore.get('tokens')});
 const site=process.argv[2]||'orbitrail';
 const result=await retainCurrentHostingVersion(new Client({urlPrefix:'https://firebasehosting.googleapis.com',apiVersion:'v1beta1'}),site);
 const out=path.join(__dirname,'../outputs');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,site==='orbitrail'?'hosting-retention-result.json':'hosting-retention-legacy-result.json'),JSON.stringify(result,null,2)+'\n');
 console.log(`Hosting retention: ${result.retained.length} active version(s), removed ${result.deleted.length} superseded version(s).`);
}
module.exports={retainCurrentHostingVersion};
if(require.main===module)main().catch(error=>{console.error(error.message);process.exitCode=1;});
