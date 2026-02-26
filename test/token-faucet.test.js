import { expect } from "chai";
import { ethers } from "hardhat";

describe("Token & Faucet", function () {
  let Token, Faucet, token, faucet, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();

    // Deploy Token
    Token = await ethers.getContractFactory("Token");
    token = await Token.deploy("TestToken", "TTK", ethers.utils.parseEther("1000"));
    await token.deployed();

    // Deploy Faucet with lifetime limit
    Faucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(token.address, ethers.utils.parseEther("100"));
    await faucet.deployed();

    // Refill Faucet with tokens
    await token.approve(faucet.address, ethers.utils.parseEther("1000"));
    await faucet.refill(ethers.utils.parseEther("1000"));
  });

  it("Should allow claiming within limits", async function () {
    await faucet.connect(addr1).claim(ethers.utils.parseEther("10"));
    expect(await token.balanceOf(addr1.address)).to.equal(ethers.utils.parseEther("10"));
  });

  it("Should enforce cooldown", async function () {
    await faucet.connect(addr1).claim(ethers.utils.parseEther("10"));
    await expect(faucet.connect(addr1).claim(ethers.utils.parseEther("10"))).to.be.revertedWith("Wait 24h");
  });

  it("Should enforce lifetime limit", async function () {
    await faucet.connect(addr1).claim(ethers.utils.parseEther("100"));
    await expect(faucet.connect(addr1).claim(ethers.utils.parseEther("1"))).to.be.revertedWith("Exceeds lifetime limit");
  });

  it("Should allow pause/unpause", async function () {
    await faucet.pause();
    await expect(faucet.connect(addr1).claim(ethers.utils.parseEther("10"))).to.be.revertedWith("Faucet is paused");
    await faucet.unpause();
    await faucet.connect(addr1).claim(ethers.utils.parseEther("10"));
    expect(await token.balanceOf(addr1.address)).to.equal(ethers.utils.parseEther("10"));
  });
});