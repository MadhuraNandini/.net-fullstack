
interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    makeCall(): void {
        console.log("Making Call using", this.brand);
    }

    takePhoto(): void {
        console.log("Photo Captured");
    }

    recordVideo(): void {
        console.log("Video Recording");
    }

    playMusic(): void {
        console.log("Music Playing");
    }

    stopMusic(): void {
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



interface Printable {
    printReceipt(): void;
}

interface Refundable {
    processRefund(): void;
}

class Payment implements Printable, Refundable {
    amount: number;
    transactionId: string;

    constructor(amount: number, transactionId: string) {
        this.amount = amount;
        this.transactionId = transactionId;
    }

    makePayment(): void {
        console.log("Payment Amount:", this.amount);
        console.log("Transaction ID:", this.transactionId);
    }

    printReceipt(): void {
        console.log("Receipt Generated");
    }

    processRefund(): void {
        console.log("Refund Processed");
    }
}


const payment = new Payment(5000, "TXN101");

console.log("----- Payment Details -----");
payment.makePayment();
payment.printReceipt();
payment.processRefund();

export {};
