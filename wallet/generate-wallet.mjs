#!/usr/bin/env node
// Локальный генератор кошелька для BNB Smart Chain (BEP20).
// Ничего не отправляет в сеть: ключи создаются из криптостойкого генератора
// случайных чисел Node.js и выводятся только в ваш терминал.
//
// Запуск:
//   node generate-wallet.mjs          — сид-фраза из 12 слов
//   node generate-wallet.mjs --24     — сид-фраза из 24 слов
//   node generate-wallet.mjs --count 3 — показать первые 3 адреса из одной фразы

import { Wallet, HDNodeWallet, Mnemonic, randomBytes } from "ethers";

const args = process.argv.slice(2);
const words = args.includes("--24") ? 24 : 12;
const countIdx = args.indexOf("--count");
const count = countIdx >= 0 ? Math.max(1, Math.min(20, Number(args[countIdx + 1]) || 1)) : 1;

// 16 байт энтропии = 12 слов, 32 байта = 24 слова (BIP-39).
const mnemonic = Mnemonic.fromEntropy(randomBytes(words === 24 ? 32 : 16));

// Стандартный путь Ethereum/BSC: m/44'/60'/0'/0/i — тот же, что в MetaMask и Trust Wallet.
const accounts = [];
for (let i = 0; i < count; i++) {
  const w = HDNodeWallet.fromMnemonic(mnemonic, `m/44'/60'/0'/0/${i}`);
  accounts.push({ path: w.path, address: w.address, privateKey: w.privateKey });
}

const line = "─".repeat(70);
console.log(line);
console.log("  НОВЫЙ КОШЕЛЁК BNB SMART CHAIN (BEP20)");
console.log(line);
console.log(`\n  Сид-фраза (${words} слов):\n`);
mnemonic.phrase.split(" ").forEach((word, i) => {
  process.stdout.write(`  ${String(i + 1).padStart(2)}. ${word.padEnd(10)}${(i + 1) % 4 === 0 ? "\n" : ""}`);
});
for (const a of accounts) {
  console.log(`\n  Путь:            ${a.path}`);
  console.log(`  Адрес:           ${a.address}`);
  console.log(`  Приватный ключ:  ${a.privateKey}`);
}
console.log(`\n${line}`);
console.log("  • Адрес можно давать другим — на него присылают BNB и токены BEP20.");
console.log("  • Сид-фразу и приватный ключ не показывайте никому. Кто их знает,");
console.log("    тот распоряжается деньгами. Восстановить их нельзя.");
console.log("  • Запишите сид-фразу на бумаге, затем очистите терминал (clear).");
console.log("  • Переводя с биржи, выбирайте сеть BSC (BEP20).");
console.log(line);
