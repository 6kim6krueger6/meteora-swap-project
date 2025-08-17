import { Connection } from "@solana/web3.js";
import { CpAmm } from "@meteora-ag/cp-amm-sdk";


const SOLANA_URL = "https://api.mainnet-beta.solana.com";

export const connection = new Connection(SOLANA_URL);

export const cpAmm = new CpAmm(connection);

