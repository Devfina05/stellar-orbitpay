import http from "node:http"; import {createInvoice} from "./orbitpay.js";
const invoices=new Map();
http.createServer(async(req,res)=>{
 const send=(c,o)=>{res.writeHead(c,{"content-type":"application/json"});res.end(JSON.stringify(o))};
 if(req.method==="POST"&&req.url==="/invoices"){let b="";for await(const c of req)b+=c;
  try{const inv=createInvoice(JSON.parse(b));invoices.set(inv.id,inv);send(201,inv)}catch(e){send(400,{error:e.message})}}
 else if(req.url.startsWith("/invoices/")){const inv=invoices.get(req.url.split("/")[2]);inv?send(200,inv):send(404,{error:"not found"})}
 else send(200,{name:"OrbitPay",network:"Stellar testnet",usage:"POST /invoices {destination,amountXlm,description}"});
}).listen(process.env.PORT||3000,()=>console.log("OrbitPay on",process.env.PORT||3000));
