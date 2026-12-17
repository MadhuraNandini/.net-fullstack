"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SmartPhone {
    constructor(brand) {
        this.brand = brand;
    }
    makeCall() {
        console.log("Making Call using", this.brand);
    }
    takePhoto() {
        console.log("Photo Captured");
    }
    recordVideo() {
        console.log("Video Recording");
    }
    playMusic() {
        console.log("Music Playing");
    }
    stopMusic() {
        console.log("Music Stopped");
    }
}
const phone = new SmartPhone("Samsung");
console.log("----- SmartPhone Details -----");
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
class Payment {
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment() {
        console.log("Payment Amount:", this.amount);
        console.log("Transaction ID:", this.transactionId);
    }
    printReceipt() {
        console.log("Receipt Generated");
    }
    processRefund() {
        console.log("Refund Processed");
    }
}
const payment = new Payment(5000, "TXN101");
console.log("----- Payment Details -----");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
