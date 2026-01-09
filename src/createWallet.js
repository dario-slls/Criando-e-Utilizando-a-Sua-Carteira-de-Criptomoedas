// importing dependencies
const bip32 = require('bip32');
const bip39 = require('bip39');
const bitcoin = require('bitcoinjs-lib');

// defining the network
const network = bitcoin.networks.testnet; // for testnet

// wallet aderivation HD
const path = `m/49'/1'/0'/0'`; // path for testnet

// creating the mnemonic to the seed (keywords)
let mnemonic = bip39.generateMnemonic();
const seed = bip39.mnemonicToSeedSync(mnemonic);

// creating the root for the wallet HD
let root = bip32.fromSeed(seed, network);

// creating an account -> pvt-pub keys pair
let account = root.derivePath(path);
let node = account.derive(0).derive(0);

let btcAdress = bitcoin.payments.p2pkh({
  pubkey: node.publicKey,
  network: network,
}).address;

console.log("Wallet Generated Successfully!");
console.log("Adress: ", btcAdress);
console.log("Private Key: ", node.toWIF());
console.log("Seed: ", mnemonic);
