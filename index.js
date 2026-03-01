require('dotenv').config();
const fs = require('fs');
const bs58 = require('bs58');
const {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
} = require('@solana/web3.js');

const CONFIG_FILE = './config.json';

if (!process.env.MASTER_PRIVATE_KEY) {
  console.error('MASTER_PRIVATE_KEY missing in .env');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));

const connection = new Connection(config.RPC_URL, 'confirmed');

let masterKeypair;
try {
  masterKeypair = Keypair.fromSecretKey(
    bs58.decode(process.env.MASTER_PRIVATE_KEY)
  );
} catch (err) {
  console.error('Invalid MASTER_PRIVATE_KEY');
  process.exit(1);
}

console.log("Production-ready Solana Maker Generator initialized.");
console.log("Master wallet:", masterKeypair.publicKey.toString());
