import * as StellarSdk from "@stellar/stellar-sdk";
export const HORIZON="https://horizon-testnet.stellar.org";
export const server=new StellarSdk.Horizon.Server(HORIZON);
export function createInvoice({destination,amountXlm,description=""}){
 if(!StellarSdk.StrKey.isValidEd25519PublicKey(destination)) throw new Error("invalid destination");
 const amount=Number(amountXlm); if(!(amount>0)) throw new Error("amount must be >0");
 const id="OP-"+Math.random().toString(36).slice(2,10).toUpperCase();
 return {id,destination,amountXlm:amount.toFixed(7),memo:id,description,createdAt:new Date().toISOString(),
  paymentUri:`web+stellar:pay?destination=${destination}&amount=${amount}&memo=${id}&memo_type=MEMO_TEXT&network_passphrase=${encodeURIComponent(StellarSdk.Networks.TESTNET)}`};
}
export async function fundTestnet(publicKey){
 const r=await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(publicKey)}`);
 if(!r.ok) throw new Error("friendbot "+r.status); return r.json();
}
export async function payInvoice({secret,invoice}){
 const kp=StellarSdk.Keypair.fromSecret(secret);
 const account=await server.loadAccount(kp.publicKey());
 const tx=new StellarSdk.TransactionBuilder(account,{fee:StellarSdk.BASE_FEE,networkPassphrase:StellarSdk.Networks.TESTNET})
  .addOperation(StellarSdk.Operation.payment({destination:invoice.destination,asset:StellarSdk.Asset.native(),amount:invoice.amountXlm}))
  .addMemo(StellarSdk.Memo.text(invoice.memo)).setTimeout(60).build();
 tx.sign(kp); const res=await server.submitTransaction(tx);
 return {hash:res.hash,ledger:res.ledger,from:kp.publicKey()};
}
export async function verifyPayment(invoice,hash){
 const tx=await server.transactions().transaction(hash).call();
 const ops=await server.operations().forTransaction(hash).call();
 const pay=ops.records.find(o=>o.type==="payment"&&o.to===invoice.destination&&Number(o.amount)>=Number(invoice.amountXlm));
 return {verified:Boolean(pay&&tx.memo===invoice.memo),hash,memo:tx.memo,amount:pay?.amount,from:pay?.from,to:pay?.to,successful:tx.successful,createdAt:tx.created_at};
}
