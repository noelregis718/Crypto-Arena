# ☕ CryptoBrew - Web3 Coffee Support Platform

<div align="center">
  <img src="https://cdn.discordapp.com/attachments/918024642860548126/1123089434007580713/mobile_4.png" width="800" alt="CryptoBrew Banner">
  
  <p align="center">
    <img src="https://img.shields.io/github/stars/noelregis718/cryptoBrew?style=for-the-badge&color=806DFF" alt="GitHub stars">
    <img src="https://img.shields.io/github/forks/noelregis718/cryptoBrew?style=for-the-badge&color=806DFF" alt="GitHub forks">
    <img src="https://img.shields.io/github/license/noelregis718/cryptoBrew?style=for-the-badge&color=806DFF" alt="License">
  </p>
  
  <p align="center">
    <strong>Revolutionizing creator support through seamless Web3 coffee purchases.</strong>
  </p>

  <p align="center">
    <a href="https://cryptobrew.noelregis.xyz/">View Live Demo</a>
    ·
    <a href="https://github.com/noelregis718/cryptoBrew/issues">Report Bug</a>
    ·
    <a href="https://github.com/noelregis718/cryptoBrew/pulls">Request Feature</a>
  </p>
</div>

---

## 🌟 Overview

**CryptoBrew** is a high-performance Web3 platform that allows creators to receive support from their community in the form of crypto-based coffee purchases. Built with a modern tech stack including **Next.js**, **Solidity**, and **Wagmi**, it ensures a transparent, immutable, and user-friendly experience for both creators and supporters.

### Key Features
- ⚡ **Crypto Coffee Purchases**: Support creators using Mumbai (Polygon) network assets.
- 🎨 **Premium UI/UX**: Sleek, responsive design built with Tailwind CSS and Nunito Sans.
- 🔐 **Web3 Native**: Seamless wallet connectivity via RainbowKit.
- 📜 **On-Chain Transparency**: All transactions are verified and stored on the blockchain.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile viewing.

---

## 🛠 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js 13, TypeScript, Tailwind CSS |
| **Blockchain** | Solidity, Ethers.js, Hardhat |
| **Web3 Hooks** | Wagmi, RainbowKit |
| **Storage** | Polygon Mumbai Testnet |

---

## 📸 Screenshots

<table align="center">
  <tr>
    <td align="center"><b>Landing Page</b></td>
    <td align="center"><b>Past Brews</b></td>
    <td align="center"><b>Connect Wallet</b></td>
  </tr>
  <tr>
    <td><img src="https://cdn.discordapp.com/attachments/918024642860548126/1123089434007580713/mobile_4.png" width="300"></td>
    <td><img src="https://cdn.discordapp.com/attachments/918024642860548126/1123089433617514609/mobile_5.png" width="300"></td>
    <td><img src="https://cdn.discordapp.com/attachments/918024642860548126/1123089433344872458/mobile_6.png" width="300"></td>
  </tr>
</table>

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v16.x or later)
- pnpm (`npm install -g pnpm`)
- Metamask or any Web3 Wallet

### Environment Variables
Create a `.env` file in the root directory and add the following:

```env
NEXT_PUBLIC_ALCHEMY_MUMBAI_API_KEY=your_alchemy_key
NEXT_PUBLIC_ALCHEMY_MUMBAI_RPC_ENDPOINT=your_rpc_url
NEXT_PUBLIC_PRIVATE_KEY=your_wallet_private_key
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/noelregis718/cryptoBrew
   cd cryptoBrew
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm run dev
   ```

4. **Navigate to the App**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📜 Smart Contract

The core logic resides in the `CryptoBrew.sol` contract deployed on the Polygon Mumbai testnet. It handles the coffee transactions and ensures funds are transferred securely to the creator.

```solidity
// Main function for purchasing coffee
function brewCoffee(string memory name, string memory message, string memory amount) public payable {
    require(msg.value > 0, "Please buy me a coffee greater than 0 ether.");
    owner.transfer(msg.value);
    brews.push(Brew(name, message, amount, block.timestamp, msg.sender));
}
```

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📬 Contact

**Noel Regis**  
- **GitHub**: [noelregis718](https://github.com/noelregis718)  
- **Email**: [noelregis718@gmail.com](mailto:noelregis718@gmail.com)  
- **Project Link**: [https://github.com/noelregis718/cryptoBrew](https://github.com/noelregis718/cryptoBrew)

---

## ⚖️ License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  Made with ❤️ by <a href="https://github.com/noelregis718">Noel Regis</a>
</div>
