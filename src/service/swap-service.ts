import { PublicKey } from "@solana/web3.js";
import { connection, cpAmm } from "../utils/connection-initializer";
import { BN } from "bn.js";
import { getWallet } from "../utils/keypair-creator";
import { TOKEN_PROGRAM_ID} from "@solana/spl-token";

const POOL_ADDRESS = "CmdTkD2CNHwsSTGxXe8YP3iMD5j6grW5esMvEXkxhi1S";
const wallet = getWallet();

const TOKEN_A_DECIMAL = 6;
const TOKEN_B_DECIMAL = 9;

const TOKEN_B_PROGRAM = new PublicKey("TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb");


export async function swapPair(isBuying: boolean, amount:number ): Promise<string>{
    try {
        const poolState = await cpAmm.fetchPoolState(new PublicKey(POOL_ADDRESS));
        const currentSlot = await connection.getSlot();
        const blockTime = await connection.getBlockTime(currentSlot) as number;

        const tokenAMint = poolState.tokenAMint;
        const tokenBMint = poolState.tokenBMint;
        
        
        


        // const tokenAMintInfo = await getMint(connection, tokenAMint)
        // const tokenBMintInfo = await getMint(connection, tokenBMint)


        const inputTokenMint = isBuying?tokenAMint:tokenBMint;
        const outputTokenMint = isBuying?tokenBMint:tokenAMint;
        const decimal = isBuying?TOKEN_A_DECIMAL:TOKEN_B_DECIMAL
        const amountInput = new BN(amount * 10**decimal);

        const quote = cpAmm.getQuote({
            inAmount: amountInput, 
            inputTokenMint,
            slippage: 0.5,
            poolState,
            currentTime: blockTime,
            currentSlot,
            tokenADecimal: TOKEN_A_DECIMAL, 
            tokenBDecimal: TOKEN_B_DECIMAL, 
        });

        const transaction = await cpAmm.swap({
            payer: wallet.publicKey,
            pool: new PublicKey(POOL_ADDRESS),
            inputTokenMint,
            outputTokenMint,
            amountIn: amountInput,
            minimumAmountOut: quote.minSwapOutAmount,
            tokenAVault: poolState.tokenAVault,
            tokenBVault: poolState.tokenBVault,
            tokenAMint,
            tokenBMint,
            tokenAProgram: TOKEN_PROGRAM_ID,
            tokenBProgram: TOKEN_B_PROGRAM,
            referralTokenAccount: null
        })

        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
        transaction.sign(wallet.payer);
        const txHash = await connection.sendRawTransaction(
            transaction.serialize(),
            { skipPreflight: false}
        );

        await connection.confirmTransaction(
            txHash,
            'confirmed'
        )
        
        return txHash
        } catch (error) {
            throw error
        }
    
}