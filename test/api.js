const { describe, it } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

const BASE_URL = "https://belajar-bareng.onrender.com/api";


let token;

describe("Module API", function () {
  // Server di Render (free tier) bisa lambat saat pertama kali bangun
  this.timeout(30000);

  // a. POST - Login

  it("POST Login - Valid Login", async function () {
    const response = await fetch(`${BASE_URL}/login`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        username: "belajarbareng",
        password: "belajarbareng",
      }),
    });

    const data = await response.json();
    console.log("Response login:", data);

    // Assert 1: status code
    assert.strictEqual(response.status, 200);

    // Assert 2: response body
    expect(data).to.be.an("object");
    expect(data).to.have.property("token"); 

    // Simpan token untuk request berikutnya
    token = data.token;
  });

  // =====================================================
  // b. GET - User
  // =====================================================
  it("GET User - Berhasil ambil data user", async function () {
    const response = await fetch(`${BASE_URL}/users`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "GET",
    });

    const data = await response.json();
    console.log("Response get user:", data);

    // Assert 1: status code
    assert.strictEqual(response.status, 200);

    // Assert 2: response body
    expect(data).to.be.an("object");
  });

  // c. POST - Add User (Positive Case)
  it("POST Add User - Positive", async function () {
    const username = `user${Date.now()}`; 

    const response = await fetch(`${BASE_URL}/add-user`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: JSON.stringify({
        username: username,
        age: "25",
      }),
    });

    const data = await response.json();
    console.log("Response add user (positive):", data);

    // Assert 1: status code
    assert.strictEqual(response.status, 201);

    // Assert 2: response body
    expect(data.status).to.equal(201);
    expect(data).to.have.property("userId");
    expect(data.username).to.equal(username);
    expect(data.age).to.equal("25");
    expect(data.message).to.equal(`User successfully added, Hi ${username}!`);
  });

  // c. POST - Add User (Negative Case)
  it("POST Add User - Negative (username dan age kosong)", async function () {
    const response = await fetch(`${BASE_URL}/add-user`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: JSON.stringify({
        username: "",
        age: "12",
      }),
    });

    const data = await response.json();
    console.log("Response add user (negative):", data);

    // Assert 1: status code (samakan dengan hasil console.log)
    assert.strictEqual(response.status, 400);

    // Assert 2: response body
    expect(data).to.have.property("error", "Missing username or age");
  });
  });