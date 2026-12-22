// Local prototype. No configuration or provider connection until tested.
export function newLNGSession({endpoint,request=globalThis.fetch,clock=Date.now}) {
 const target=new URL(endpoint);
 if(target.protocol!=='https:'||target.username||target.password||target.pathname!=='/'||target.search||target.hash)throw new Error('Invalid LNG endpoint');
 let active=null;
 function clear(){active=null;}
 async function call(path,data,{authenticated=false}={}){
  const options={method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)};
  if(authenticated){
   if(!active||active.expires<=clock()){clear();throw new Error('Sign in again');}
   options.headers.Authorization=`Bearer ${active.session}`;
  }
  const result=await request(new URL(path,target),options);
  if(!result.ok){if(result.status===401)clear();const err=new Error('LNG request unavailable');err.status=result.status;throw err;}
  if(result.status===204)return null;
  return await result.json();
 }
 async function authorize(path,email,password){
   clear();
   const value=await call(path,{email,password});
   const expires=Math.min(Date.parse(value?.expires),clock()+60*60*1000);
   if(typeof value?.session!=='string'||!/^[A-Za-z0-9+/=._~-]{16,4096}$/.test(value.session)||typeof value.verified!=='boolean'||!Number.isFinite(expires)||expires<=clock())throw new Error('Invalid LNG session');
   active={session:value.session,expires,verified:value.verified};
   return {verified:value.verified};
 }
 function requireVerified(){if(active&&!active.verified)throw new Error('Verify email');}
 return Object.freeze({
  signIn(email,password){return authorize('/auth/sign-in',email,password);},
  signUp(email,password){return authorize('/auth/sign-up',email,password);},
  sendVerification(){return call('/auth/send-verification',{},{authenticated:true});},
  async verify(code){
   const value=await call('/auth/verify',{code},{authenticated:true});
   if(value?.verified!==true)throw new Error('Could not verify email');
   if(active)active.verified=true;
   return {verified:true};
  },
  async signOut(){try{if(active&&active.expires>clock())await call('/auth/sign-out',{},{authenticated:true});}finally{clear();}},
  async listPlanner(){requireVerified();return call('/planner/list',{},{authenticated:true});},
  async createTask(title){requireVerified();return call('/planner/create',{title},{authenticated:true});}
 });
}
