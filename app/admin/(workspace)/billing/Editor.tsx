'use client';
import Link from 'next/link';
import {useState} from 'react';
import {invoiceTitle,amount,documentLabels,itemLabels,lineMills,newItem,sellerLabels,type Fields,type Invoice,type Item,type Seller} from '@/lib/admin/invoice';
import {saveInvoice} from './save';

export default function Editor({id,revision,initial,openPreview}:{openPreview:boolean;id:string;revision:number;initial:Invoice}) {
  const [doc,setDoc]=useState(initial);
  const [version,setVersion]=useState(revision);
  const [defaults,setDefaults]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const [preview,setPreview]=useState(openPreview);
  const {seller,fields,items}=doc;
  function change(next:Invoice) {setDoc(next);setMessage('Unsaved changes');}
  const updateField=(key:keyof Fields,value:string)=>change({...doc,fields:{...fields,[key]:value}});
  const updateSeller=(key:keyof Seller,value:string)=>change({...doc,seller:{...seller,[key]:value}});
  const total=items.reduce((sum,item)=>sum+lineMills(item),BigInt(0));
  function input(label:string,value:string,onChange:(s:string)=>void,required=false,type='text',long=false) {
    return <label className="inv-control" key={label}>{label}{required?' *':''}{long?
      <textarea value={value} required={required} maxLength={4000} onChange={e=>onChange(e.target.value)}/>:
      <input type={type} value={value} required={required} maxLength={4000} onChange={e=>onChange(e.target.value)}/>}</label>;
  }
  function group(title:string,keys:(keyof Fields)[]) {
    return <fieldset><legend>{title}</legend><div className="inv-grid">{keys.map(k=>input(documentLabels[k],fields[k],v=>updateField(k,v),['reference','date','buyer','billing','consignee','shipping'].includes(k),k==='date'||k.endsWith('Date')?'date':'text',['terms','shipping','billing','instructions'].includes(k)))}</div></fieldset>;
  }
  // Reserve space for the seller and delivery blocks on the first sheet.
  const pages: Item[][] = [items.slice(0, 6)];
  for (let start = 6; start < items.length; start += 12) {
    pages.push(items.slice(start, start + 12));
  }
  const letterhead = <header className="inv-letter">
    <img src="/brand/invoice/header.png" alt="Yuva Global Enterprises letterhead" />
    {seller.company.trim().toUpperCase() !== 'YUVA GLOBAL ENTERPRISES' &&
      <div className="inv-custom-brand"><strong>{seller.company}</strong><em>We believe in trust, transparency, and teamwork.</em></div>}
  </header>;
  const reference = <p className="inv-reference"><span>Reference No: {fields.reference}</span><span>Dated: {fields.date}</span></p>;
  const footer = <footer className="inv-foot">
    <div className="inv-contact"><p>{seller.address}</p><div>{[
      ['☎', seller.landline], ['☏', seller.phone], ['✉', seller.email], ['◎', seller.website]
    ].filter(([,value]) => value).map(([icon,value]) => <span key={icon}><i aria-hidden="true">{icon}</i>{value}</span>)}</div></div>
    <img src="/brand/invoice/certifications.png" alt="ISO, Make in India, GeM, MSME and GST marks" />
  </footer>;
  const details=(keys:(keyof Fields)[])=>keys.map(k=><div key={k}><small>{documentLabels[k]}</small>{fields[k]||'—'}</div>);
  return <section className="wrap section inv-workspace"><div className="inv-tools"><Link href="/admin/billing">← Billing</Link><h1>{version?invoiceTitle(doc.name,fields.buyer):'New invoice'}</h1>
  <div className="flex gap-3 flex-wrap"><button className="btn btn-quiet" onClick={()=>setPreview(!preview)}>{preview?'Edit fields':'Preview invoice'}</button>{preview&&<button className="btn btn-primary" onClick={()=>window.print()}>Print / save PDF</button>}</div></div>
  <form hidden={preview} onSubmit={async e=>{
    e.preventDefault();setBusy(true);
    try {
      const result=await saveInvoice(id,version,doc,defaults);
      if(result.revision){setVersion(result.revision);setDefaults(false);setMessage('Invoice saved.');window.history.replaceState(null,'','/admin/billing?id='+id);}
      else setMessage(result.error||'Save failed.');
    } catch {setMessage('Save failed. Your edits are still here.');} finally {setBusy(false);}
  }}><fieldset disabled={busy} className="inv-body">
  <label className="inv-control">Invoice name<input maxLength={160} value={doc.name ?? ''} placeholder={invoiceTitle(undefined,fields.buyer)} onChange={e=>change({...doc,name:e.target.value})}/></label>
  {group('Invoice details',['reference','date','gem','gemDate','order','orderDate'])}
  <fieldset><legend>Seller details</legend><div className="inv-grid">{(Object.keys(sellerLabels) as (keyof Seller)[]).map(k=>input(sellerLabels[k],seller[k],v=>updateSeller(k,v),k==='company',k==='email'?'email':'text',k==='address'))}</div>
  <label className="inv-check"><input type="checkbox" checked={defaults} onChange={e=>setDefaults(e.target.checked)}/> Use these seller details for future invoices</label></fieldset>
  <div className="inv-parties">{group('Shipping to',['consignee','shipping'])}{group('Bill to',['buyer','billing','buyerGST'])}</div>
  {group('Tax and dispatch',['taxNumber','taxDate','dispatch','dispatchDate','place','state','supply','instructions'])}
  <fieldset><legend>Products</legend>{items.map((item,index)=><div className="inv-item" key={index}><div className="inv-grid">{(Object.keys(itemLabels) as (keyof Item)[]).map(k=>input(itemLabels[k],item[k],v=>change({...doc,items:items.map((it,n)=>n===index?{...it,[k]:v}:it)}),['description','qty','price'].includes(k)))}</div>
  <div className="inv-row"><strong>Line total {amount(lineMills(item))}</strong>{items.length>1&&<button type="button" onClick={()=>change({...doc,items:items.filter((_,n)=>n!==index)})}>Remove item {index+1}</button>}</div></div>)}
  <div className="inv-row"><button type="button" className="btn btn-quiet" disabled={items.length>=100} onClick={()=>change({...doc,items:[...items,newItem()]})}>Add item</button><strong>Grand total {amount(total)}</strong></div></fieldset>
  {group('Terms and conditions',['terms'])}<div className="inv-row"><button className="btn btn-primary" disabled={busy}>{busy?'Saving…':'Save invoice'}</button><span role="status">{message}</span></div></fieldset></form>
  {preview&&<article className="inv-preview">{pages.map((rows,page)=><section key={page}>{letterhead}{reference}<div className="inv-sheet-body"><h2>{page===0 ? "Invoice" : "Invoice (continued)"}</h2>{page===0 && <>
  <div className="inv-boxes"><div><h3>Seller details</h3><b>{seller.company}</b><p>{seller.address}</p><p>{seller.email} · {seller.phone}</p><p>GSTIN {seller.gstin}</p>{(['account','ifsc','holder','branch','bank'] as const).map(k=><p key={k}>{sellerLabels[k]}: {seller[k]}</p>)}</div><div>{details(['gem','gemDate','order','orderDate'])}</div>
  <div><h3>Shipping to</h3><b>{fields.consignee}</b><p>{fields.shipping}</p></div><div><h3>Bill to</h3><b>{fields.buyer}</b><p>{fields.billing}</p></div></div>
  <div className="inv-metadata">{details(['taxNumber','taxDate','dispatch','dispatchDate','place','state','supply','buyerGST','instructions'])}</div></>}
  <table><thead><tr>{Object.values(itemLabels).map(l=><th key={l}>{l}</th>)}<th>Total incl. taxes</th></tr></thead><tbody>{rows.map((item,i)=><tr key={i}>{(Object.keys(itemLabels) as (keyof Item)[]).map(k=><td key={k}>{k==='price'?amount(lineMills({...item,qty:'1'})):item[k]}</td>)}<td>{amount(lineMills(item))}</td></tr>)}</tbody></table>{page===pages.length-1 && <p className="inv-total">Grand total　{amount(total)}</p>}</div>{footer}</section>)}
  <section>{letterhead}{reference}<div className="inv-sheet-body inv-terms"><h2>Terms &amp; Conditions</h2><p>{fields.terms}</p><p>Delivery location: {fields.shipping}</p><p className="inv-sign">{seller.signer}<br/>For {seller.company}</p></div>{footer}</section></article>}</section>;
}
