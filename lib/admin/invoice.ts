export const sellerLabels = {
  company: 'Seller name', address: 'Seller address', email: 'Email', phone: 'Phone',
  landline: 'Landline', gstin: 'Seller GSTIN', account: 'Account number', ifsc: 'IFSC',
  holder: 'Account name', branch: 'Branch', bank: 'Bank', website: 'Website', signer: 'Signatory'
};
export const documentLabels = {
  reference: 'Reference number', date: 'Date', gem: 'GeM invoice number', gemDate: 'GeM invoice date',
  order: 'Order number', orderDate: 'Order date', consignee: 'Consignee name', shipping: 'Shipping address',
  buyer: 'Buyer name', billing: 'Billing address', taxNumber: 'Seller GST tax invoice number',
  taxDate: 'Seller GST tax invoice date', dispatch: 'Dispatch mode', dispatchDate: 'Dispatch date',
  place: 'Place of supply', state: 'State / UT code', supply: 'Supply type', buyerGST: 'Buyer GSTIN',
  instructions: 'Delivery instructions', terms: 'Terms and conditions'
};
export const itemLabels = {description:'Product description', hsn:'HSN code', unit:'Measurement unit', uq:'GST UQ', qty:'Quantity', price:'Tax-inclusive unit price'};
export type Seller = Record<keyof typeof sellerLabels,string>;
export type Fields = Record<keyof typeof documentLabels,string>;
export type Item = Record<keyof typeof itemLabels,string>;
export type Invoice = {name?: string; seller: Seller; fields: Fields; items: Item[]};
export function blank<T extends Record<string,string>>(labels:T) {
  return Object.fromEntries(Object.keys(labels).map(k=>[k,''])) as Record<keyof T,string>;
}
export const newItem = ():Item => ({...blank(itemLabels),qty:'1'});
// Round each line to the invoice's three decimal places before summing.
export function lineMills(item:Item) {
  const fixed = (value:string) => {
    const [whole,fraction=''] = value.split('.');
    return BigInt(whole || '0') * BigInt(1000) + BigInt(fraction.padEnd(3,'0'));
  };
  return numeric(item.qty) && numeric(item.price) ? (fixed(item.qty)*fixed(item.price)+BigInt(500))/BigInt(1000) : BigInt(0);
}
export const numeric = (v:string) => /^\d{1,9}(\.\d{1,3})?$/.test(v);
export function amount(mills:bigint) {
  return '₹' + (mills/BigInt(1000)).toLocaleString('en-IN') + '.' + (mills%BigInt(1000)).toString().padStart(3,'0');
}
function strings(value:unknown,labels:Record<string,string>) {
  if (!value || typeof value!=='object') return false;
  const record=value as Record<string,unknown>;
  return Object.keys(record).length===Object.keys(labels).length && Object.keys(labels).every(key=>typeof record[key]==='string' && (record[key] as string).length<=4000);
}
export function validInvoice(value:Invoice) {
  return value && (value.name === undefined || (typeof value.name === 'string' && value.name.length <= 160)) && strings(value.fields,documentLabels) && strings(value.seller,sellerLabels)
    && [value.fields.reference,value.fields.date,value.fields.buyer,value.fields.billing,value.fields.consignee,value.fields.shipping,value.seller.company].every(s=>s.trim())
    && Array.isArray(value.items) && value.items.length>0 && value.items.length<=100
    && value.items.every(i=>strings(i,itemLabels) && i.description.trim() && numeric(i.qty) && Number(i.qty)>0 && numeric(i.price));
}

export function invoiceTitle(name: string | undefined, buyer: string) {
  return name?.trim() || (buyer.trim() ? buyer.trim() + ' invoice' : 'Untitled invoice');
}
