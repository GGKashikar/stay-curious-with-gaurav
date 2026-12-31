export default async function api(req) {
 const endpoint='https://script.google.com/macros/s/AKfycbxES6yhTYjZqmGdyi0PpPDLvm99aAYBiRV3G-xUTQ37UTjx5fCneABPx2XPW1Fiig9b/exec';
 try{
 const opts={signal:AbortSignal.timeout(18000)};
 if(req.method==='POST'){
   if(!req.headers.get('content-type')?.startsWith('application/json'))return new Response(null,{status:415});
   const {email}=await req.json();
   if(typeof email!=='string'||email.length>254||!email.includes('@'))return new Response(null,{status:400});
   opts.method='POST';opts.body=new URLSearchParams({email});
 }else if(req.method!=='GET')return new Response(null,{status:405});
 const res=await fetch(endpoint+'?view=stories',opts);
 const data=await res.json();
 if(!res.ok||(!data.ok&&!(req.method==='GET'&&Array.isArray(data.rows))))throw Error();
 return Response.json(data,{headers:{'Cache-Control':req.method==='GET'?'public, max-age=120':'no-store'}});
 }catch{return Response.json({ok:false},{status:502})}
}
