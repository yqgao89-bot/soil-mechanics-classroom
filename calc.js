"use strict";
function evaluate(v) {
  const {r0,re,H,h,k,q,reserve}=v;
  if (Object.values(v).some(n=>!Number.isFinite(n))) throw Error("请填写所有参数。");
  if (r0<=0||re<=r0||h<=0||H<=h||k<=0||q<=0||reserve<0) throw Error("请满足：外边界半径大于坑边半径、外边界饱和厚度大于坑边厚度，且各量为正，预留比例不可为负。");
  const daily=Math.PI*k*(H*H-h*h)/Math.log(re/r0);
  const flow=daily/24, demand=flow*(1+reserve/100), count=Math.ceil(demand/q);
  if (![daily,flow,demand,count].every(Number.isFinite)) throw Error("参数超出可计算范围，请使用课堂量级。");
  return {daily,flow,demand,count};
}
if (typeof module!=="undefined") module.exports={evaluate};
if(typeof document!=="undefined"){
 const form=document.getElementById("inputs"),err=document.getElementById("error");
 const put=(id,val)=>document.getElementById(id).textContent=val;
 const fmt=(x,d=2)=>x.toLocaleString("zh-CN",{maximumFractionDigits:d});
 function refresh(){
   try{
    const vals=Object.fromEntries([...form.querySelectorAll("input")].map(i=>[i.name,i.valueAsNumber]));
    const r=evaluate(vals);err.textContent="";
    put("flow",fmt(r.flow));put("demand",fmt(r.demand));put("count",fmt(r.count,0));
    put("equation-result","涌水量约"+fmt(r.daily)+"m³/d；"+fmt(r.demand)+"÷"+fmt(vals.q)+"向上取整，初估"+r.count+"口工作井。");
   }catch(e){err.textContent=e.message;for(const i of ["flow","demand","count"])put(i,"—");put("equation-result","");}
 }
 form.addEventListener("submit",e=>{e.preventDefault();refresh();});
 form.addEventListener("reset",()=>setTimeout(refresh,0));refresh();
}
