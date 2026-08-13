"use client";
import { useEffect, useState } from "react";

type Drink={id:number;brand:string;name:string;flavor:string;color:string;x:number;y:number,r:number,s:number};
const seed:Drink[]=[
 {id:1,brand:"喜茶",name:"多肉葡萄",flavor:"葡萄果肉 · 芝士",color:"#a890c8",x:8,y:8,r:-8,s:1},
 {id:2,brand:"茉莉奶白",name:"茉莉奶白",flavor:"三分糖 · 少冰",color:"#d6c8a5",x:51,y:8,r:7,s:.92},
 {id:3,brand:"霸王茶姬",name:"伯牙绝弦",flavor:"五分糖 · 去冰",color:"#b87b58",x:28,y:46,r:-3,s:1.08},
 {id:4,brand:"奈雪的茶",name:"霸气草莓",flavor:"草莓果肉 · 微冰",color:"#ef96a3",x:65,y:48,r:9,s:.86},
];
function Cup({d,onClick}:{d:Drink,onClick?:()=>void}){return <button className="sticker" style={{left:d.x+"%",top:d.y+"%",transform:`rotate(${d.r}deg) scale(${d.s})`}} onClick={onClick} aria-label={d.name}>
 <span className="spark">✦</span><span className="straw" style={{background:d.color}}/><span className="lid"/><span className="cup" style={{background:`linear-gradient(150deg,#fff9,${d.color})`}}><b>{d.brand.slice(0,2)}</b><i>♡</i></span><span className="pearls">● ● ●</span><span className="tag">{d.name}</span></button>}

export default function Home(){
 const [drinks,setDrinks]=useState(seed),[month,setMonth]=useState(8),[edit,setEdit]=useState(false),[sheet,setSheet]=useState<"add"|"detail"|"data"|null>(null),[step,setStep]=useState(1),[picked,setPicked]=useState<Drink|null>(null),[toast,setToast]=useState("");
 useEffect(()=>{const v=localStorage.getItem("milktea-drinks");if(v)try{setDrinks(JSON.parse(v))}catch{}},[]);
 const notify=(s:string)=>{setToast(s);setTimeout(()=>setToast(""),1800)};
 const save=()=>{const n:Drink={id:Date.now(),brand:"茶百道",name:"杨枝甘露",flavor:"五分糖 · 少冰",color:"#f2b85b",x:40,y:23,r:-5,s:.95};const all=[...drinks,n];setDrinks(all);localStorage.setItem("milktea-drinks",JSON.stringify(all));setSheet(null);setStep(1);notify("贴纸已放进 8 月收藏册啦 ✦")};
 return <main>
  <div className="ambient a1"/><div className="ambient a2"/>
  <div className="phone">
   <header><div><p>今天也要甜一点</p><h1>奶茶贴贴 <span>♡</span></h1></div><button className="avatar" onClick={()=>setSheet("data")}>☻</button></header>
   <section className="summary"><div><small>MY SWEET AUGUST</small><strong>{drinks.length}<em> 杯</em></strong><p>比上个月多喝了 2 杯</p></div><div className="mini"><span>本月新贴纸</span><b>+{Math.max(0,drinks.length-2)}</b></div></section>
   <nav className="month"><button onClick={()=>setMonth(m=>m===1?12:m-1)}>‹</button><div><b>2026 年 {month} 月</b><span>我的奶茶收藏册</span></div><button onClick={()=>setMonth(m=>m===12?1:m+1)}>›</button></nav>
   <div className="toolbar"><span>{drinks.length} 张甜蜜记忆</span><button className={edit?"active":""} onClick={()=>{setEdit(!edit);notify(!edit?"自由布置模式：拖一拖你的贴纸吧":"布局已保存")}}>{edit?"完成":"✣ 布置"}</button><button onClick={()=>notify("收藏册图片已生成，可分享给朋友")}>↗ 分享</button></div>
   <section className={`album ${edit?"editing":""}`}>
    <div className="tape t1"/><div className="tape t2"/><span className="doodle d1">♡</span><span className="doodle d2">✿</span>
    {drinks.map(d=><Cup key={d.id} d={d} onClick={()=>{setPicked(d);setSheet("detail")}}/>)}
    {drinks.length===0&&<div className="empty"><b>这个月还是空空的</b><span>第一杯奶茶，会是什么呢？</span></div>}
    <p className="album-note">MILK TEA MAKES<br/>EVERYTHING BETTER</p>
   </section>
   <p className="tip">长按贴纸，可以自由移动、缩放和旋转</p>
   <button className="primary" onClick={()=>setSheet("add")}><span>＋</span> 记录一杯</button>
  </div>
  {sheet&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setSheet(null)}}><section className="sheet">
   <div className="handle"/>
   {sheet==="add"&&<>
    <div className="sheet-title"><div><small>ADD A SWEET MEMORY</small><h2>{step===1?"今天喝了什么？":step===2?"贴纸做好啦！":"补充一点小细节"}</h2></div><button onClick={()=>setSheet(null)}>×</button></div>
    {step===1&&<div className="upload"><div className="photo"><div className="bigcup">🧋</div><span>把奶茶杯拍完整，效果会更好哦</span></div><div className="upload-actions"><button onClick={()=>setStep(2)}>◉ 拍照</button><button onClick={()=>setStep(2)}>▧ 从相册选择</button></div></div>}
    {step===2&&<div className="cutout"><div className="checker"><div className="preview-cup">🧋</div></div><p><b>自动抠图完成</b><span>可以用画笔修整杯身边缘</span></p><div className="tools"><button>⌫ 擦除</button><button>↶ 恢复</button><button>↩ 撤销</button></div><button className="next" onClick={()=>setStep(3)}>看起来不错，继续</button></div>}
    {step===3&&<div className="form"><label>品牌 *<input defaultValue="茶百道"/></label><label>饮品名称 *<input defaultValue="杨枝甘露"/></label><div className="cols"><label>甜度<select defaultValue="五分糖"><option>正常糖</option><option>七分糖</option><option>五分糖</option><option>三分糖</option><option>无糖</option></select></label><label>冰量<select defaultValue="少冰"><option>正常冰</option><option>少冰</option><option>微冰</option><option>去冰</option><option>热饮</option></select></label></div><div className="cols"><label>价格<input placeholder="¥ 18.00"/></label><label>城市<input placeholder="上海"/></label></div><label>门店<input placeholder="门店名称"/></label><label>备注<textarea placeholder="今天的这杯有什么小故事？"/></label><button className="next" onClick={save}>生成贴纸并收藏</button></div>}
   </>}
   {sheet==="detail"&&picked&&<><div className="sheet-title"><div><small>SWEET MEMORY</small><h2>{picked.name}</h2></div><button onClick={()=>setSheet(null)}>×</button></div><div className="detail-card"><div className="detail-cup"><Cup d={{...picked,x:29,y:14,s:1.25,r:0}}/></div><div><small>{picked.brand}</small><h3>{picked.name}</h3><p>{picked.flavor}</p><span>最近一次 · 8月12日</span></div></div><div className="history"><h3>喝过 2 次</h3><div><b>8月12日</b><span>{picked.flavor}</span><em>静安大悦城店</em></div><div><b>7月26日</b><span>三分糖 · 微冰</span><em>徐家汇店</em></div></div><div className="share-row"><button onClick={()=>notify("记录卡已生成")}>▣ 记录卡</button><button onClick={()=>notify("透明贴纸已保存")}>✦ 透明贴纸</button></div></>}
   {sheet==="data"&&<><div className="sheet-title"><div><small>MY MILK TEA ALBUM</small><h2>数据与收藏</h2></div><button onClick={()=>setSheet(null)}>×</button></div><div className="data-list"><button onClick={()=>notify("备份文件已准备好")}>导出完整备份 <span>›</span></button><button onClick={()=>notify("请选择备份文件")}>导入并恢复 <span>›</span></button><button onClick={()=>notify("本月收藏册图片已生成")}>分享本月收藏册 <span>›</span></button></div><p className="privacy">你的记录只保存在当前设备。建议定期备份，换设备或清理浏览器数据前记得导出哦。</p></>}
  </section></div>}
  {toast&&<div className="toast">{toast}</div>}
 </main>
}
