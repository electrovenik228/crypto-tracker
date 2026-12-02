# Crypto Tracker

Простые статические страницы без сборки и серверной части.

- **[index.html](index.html)** — курсы BTC, SOL, BNB и AVAX (USD / EUR / RUB), изменения за 1ч / 24ч / 7д и график за неделю. Данные: CoinGecko, резерв — Binance.
- **[wallet/wallet.html](wallet/wallet.html)** — кошелёк BNB Smart Chain: баланс BNB, USDT, USDC по адресу, QR-код для пополнения и отправка BNB через MetaMask или Trust Wallet. Страница не хранит и не запрашивает приватный ключ.
- **[wallet/generate-wallet.mjs](wallet/generate-wallet.mjs)** — локальный генератор сид-фразы, адреса и приватного ключа.

## Генератор кошелька

```bash
cd wallet
npm install
node generate-wallet.mjs        # 12 слов
node generate-wallet.mjs --24   # 24 слова
```

Запускайте только на своём компьютере. Сид-фразу и приватный ключ никому не показывайте и не сохраняйте в этом репозитории.

## Локальный запуск

```bash
python3 -m http.server 8000
```

Откройте http://localhost:8000. MetaMask работает только на страницах, открытых по http(s), а не как файл.
