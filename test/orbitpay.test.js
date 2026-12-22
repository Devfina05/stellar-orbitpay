import test from "node:test"; import assert from "node:assert";
import * as StellarSdk from "@stellar/stellar-sdk"; import {createInvoice} from "../src/orbitpay.js";
test("invoice has memo and uri",()=>{const i=createInvoice({destination:StellarSdk.Keypair.random().publicKey(),amountXlm:1});
 assert.match(i.memo,/^OP-/);assert.match(i.paymentUri,/web\+stellar:pay/)});
test("rejects bad address",()=>assert.throws(()=>createInvoice({destination:"bad",amountXlm:1})));
