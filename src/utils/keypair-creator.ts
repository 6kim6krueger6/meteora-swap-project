import { Keypair } from "@solana/web3.js";
import bs58 from 'bs58';
import { Wallet } from '@project-serum/anchor';
import dotenv from 'dotenv';

dotenv.config();

export function getWallet(): Wallet{
    return new Wallet(
        Keypair.fromSecretKey(bs58.decode(process.env.PRIVATE_KEY as string))
    )
}
