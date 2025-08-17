import { Config } from '../types/config';
import { readFileSync } from 'fs';
import { getWallet } from './keypair-creator';
import { PublicKey } from '@solana/web3.js';
import { getMint, getAssociatedTokenAddress, getAccount, getOrCreateAssociatedTokenAccount } from '@solana/spl-token';
import { connection } from './connection-initializer';

const configPath = 'src/config/settings.json';

export function loadConfig(): Config {
    try {
        const data = readFileSync(configPath, 'utf-8');
        return JSON.parse(data) as Config;
    } catch (err) {
        console.error('Error reading config file:', err);
        process.exit(1);
    }
}

export function getRandomInterval(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// export async function getAmountOfTokensToSell(tokenPercentage: number) {
//   try {
//     const wallet = getWallet();
//     const tokenAddress = new PublicKey("ES9vMfTDUPnpwmFBKYGhKun7g34XnFE3G2di8D7VLkke");
    
//     // Получаем или создаем ATA
//     const ata = await getOrCreateAssociatedTokenAccount(
//       connection,
//       wallet.payer,
//       tokenAddress,
//       wallet.publicKey
//     );

//     const decimals = 9;
//     const balanceSpl = Number(ata.amount) / (10 ** decimals);
//     console.log(Math.floor(balanceSpl * (tokenPercentage / 100)));
    
//     // return Math.floor(balanceSpl * (tokenPercentage / 100));
    
//   } catch (error) {
//     console.error("Error in getAmountOfTokensToSell:", error);
//     throw error;
//   }
// }