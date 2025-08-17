import { swapPair } from "./service/swap-service";
import { loadConfig, getRandomInterval } from "./utils/configuration-initializer";

const config = loadConfig();



async function execute() {
    try {
        const buyHash = await swapPair(true, config.settings.amountUSDT);
        console.log('USDT->TOKEN', `https://explorer.solana.com/tx/${buyHash}?cluster=mainnet-beta`);

        // const tokensToSell = await getAmountOfTokensToSell(config.settings.tokenPercentage);
        const sellHash = await swapPair(false, config.settings.tokenAmount);
        console.log('TOKEN->USDT', `https://explorer.solana.com/tx/${sellHash}?cluster=mainnet-beta`);
    } catch (error) {
        console.error('Ошибка выполнения:', error);
    } finally {
        const intervalMs = getRandomInterval(
            config.settings.intervalFrom, 
            config.settings.intervalTo
        ) * 1000

        setTimeout(execute, intervalMs)
    }
}

execute()