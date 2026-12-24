using System;
using System.Collections.Generic;

namespace BankingManagement
{
    public class BankAccount
    {
        
        public long accountNumber;
        public string accountHolderName = "";
        public decimal balance;
        public string accountType = "";
        public int age;
        public char gender;
        public bool isActive;
        public int accountPin;

        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        public const decimal MINIMUM_BALANCE = 500;
        public const decimal MAXIMUM_WITHDRAWAL = 25000;

        public readonly DateTime accountCreatedDate = DateTime.Now;

        public List<string> transactions = new List<string>();

      
        public void CreateAccount()
        {
            Console.WriteLine("\n===== CREATE BANK ACCOUNT =====");

            Console.Write("Enter Account Number: ");
            while (!long.TryParse(Console.ReadLine(), out accountNumber) ||
                   !ValidateAccountNumber(accountNumber))
            {
                Console.Write("Invalid account number. Enter again: ");
            }

            Console.Write("Enter Account Holder Name: ");
            accountHolderName = Console.ReadLine() ?? "";

            Console.Write("Enter Age: ");
            while (!int.TryParse(Console.ReadLine(), out age) || age <= 0)
            {
                Console.Write("Enter valid age: ");
            }

            Console.Write("Enter Gender (M/F/O): ");
            char.TryParse(Console.ReadLine(), out gender);

            Console.WriteLine("\nSelect Account Type:");
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");

            Console.Write("Enter choice: ");
            int choice;
            int.TryParse(Console.ReadLine(), out choice);

            switch (choice)
            {
                case 1:
                    accountType = "Savings";
                    break;

                case 2:
                    accountType = "Current";
                    break;

                case 3:
                    accountType = "Salary";
                    break;

                default:
                    accountType = "Other";
                    Console.WriteLine("Other account type selected.");
                    break;
            }

            Console.Write("Enter Initial Deposit: ");
            while (!decimal.TryParse(Console.ReadLine(), out balance) ||
                   balance < MINIMUM_BALANCE)
            {
                Console.Write("Minimum initial balance is Rs.500. Enter again: ");
            }

            Console.Write("Create 4-digit PIN: ");
            while (!int.TryParse(Console.ReadLine(), out accountPin) ||
                   accountPin < 1000 || accountPin > 9999)
            {
                Console.Write("Enter a valid 4-digit PIN: ");
            }

            isActive = true;

            totalAccounts++;

            transactions.Add(
                $"Account Created | Amount: Rs.{balance} | Date: {DateTime.Now}"
            );

            totalTransactions++;

            Console.WriteLine("\nAccount Created Successfully!");
            DisplayAccountDetails();
        }

        public static bool ValidateAccountNumber(long number)
        {
            return number > 0;
        }

     
        public void Deposit(decimal amount)
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
            }
            else if (amount > 0)
            {
                decimal previousBalance = balance;

                UpdateBalance(ref balance, amount);

                transactions.Add(
                    $"Deposit | Amount: Rs.{amount} | Date: {DateTime.Now} | Balance: Rs.{balance}"
                );

                totalTransactions++;

                Console.WriteLine("\nDeposit Successful!");
                Console.WriteLine("Previous Balance: Rs." + previousBalance);
                Console.WriteLine("Updated Balance: Rs." + balance);
            }
            else
            {
                Console.WriteLine("Invalid deposit amount.");
            }
        }

        public void Withdraw(decimal amount)
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
            }
            else
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (balance >= amount)
                        {
                            if (balance - amount >= MINIMUM_BALANCE)
                            {
                                decimal previousBalance = balance;

                                balance -= amount;

                                transactions.Add(
                                    $"Withdrawal | Amount: Rs.{amount} | Date: {DateTime.Now} | Balance: Rs.{balance}"
                                );

                                totalTransactions++;

                                Console.WriteLine("\nWithdrawal Successful!");
                                Console.WriteLine("Previous Balance: Rs." + previousBalance);
                                Console.WriteLine("Remaining Balance: Rs." + balance);
                            }
                            else
                            {
                                Console.WriteLine("Minimum balance of Rs.500 must be maintained.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Insufficient balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine("Maximum withdrawal limit is Rs.25000.");
                    }
                }
                else
                {
                    Console.WriteLine("Enter a valid withdrawal amount.");
                }
            }
        }

                public decimal CheckBalance()
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
                return 0;
            }

            return balance;
        }

        public void DisplayAccountDetails()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("         BANK ACCOUNT DETAILS");
            Console.WriteLine("====================================");

            Console.WriteLine("Bank Name       : " + bankName);
            Console.WriteLine("Account Number  : " + accountNumber);
            Console.WriteLine("Account Holder  : " + accountHolderName);
            Console.WriteLine("Age             : " + age);
            Console.WriteLine("Gender          : " + gender);
            Console.WriteLine("Account Type    : " + accountType);
            Console.WriteLine("Balance         : Rs." + balance);
            Console.WriteLine("Account Status  : " + (isActive ? "Active" : "Inactive"));
            Console.WriteLine("Customer Type   : " + GetCustomerCategory());
            Console.WriteLine("Created Date    : " + accountCreatedDate);
            Console.WriteLine("====================================");
        }

       
        public void DisplayTransactions()
        {
            Console.WriteLine("\n===== TRANSACTION HISTORY =====");

            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions available.");
                return;
            }

            foreach (string transaction in transactions)
            {
                Console.WriteLine(transaction);
            }
        }

        public string GetCustomerCategory()
        {
            if (balance >= 100000)
                return "Platinum";
            else if (balance >= 50000)
                return "Gold";
            else if (balance >= 10000)
                return "Silver";
            else
                return "Regular";
        }

        public decimal GetInterestRate()
        {
            return accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };
        }

        
        public void CalculateInterest()
        {
            decimal rate = GetInterestRate();

            
            decimal interest = CalculateAnnualInterest(balance, rate);

            Console.WriteLine("\n===== INTEREST DETAILS =====");
            Console.WriteLine("Current Balance : Rs." + balance);
            Console.WriteLine("Interest Rate   : " + rate + "%");
            Console.WriteLine("Interest Amount : Rs." + interest);
            Console.WriteLine("Original Balance: Rs." + balance);

            
            decimal projectedBalance = balance;

            Console.WriteLine("\n===== NEXT 5 YEARS PROJECTION =====");

            for (int year = 1; year <= 5; year++)
            {
                projectedBalance += projectedBalance * rate / 100;

                Console.WriteLine(
                    "Year " + year + " : Rs." + projectedBalance.ToString("F2")
                );
            }
        }

        
        public static decimal CalculateAnnualInterest(
            decimal amount, decimal rate)
        {
            decimal interest = amount * rate / 100;
            return interest;
        }

        
        public static void UpdateBalance(ref decimal balance, decimal amount)
        {
            balance += amount;
        }

        public bool VerifyPin()
        {
            int attempts = 0;

            while (attempts < 3)
            {
                Console.Write("Enter Account PIN: ");

                int enteredPin;

                if (int.TryParse(Console.ReadLine(), out enteredPin) &&
                    enteredPin == accountPin)
                {
                    Console.WriteLine("PIN Verified Successfully!");
                    return true;
                }

                attempts++;
                Console.WriteLine("Incorrect PIN. Attempts remaining: " +
                                  (3 - attempts));
            }

            Console.WriteLine("Account Temporarily Locked.");
            return false;
        }


        public void TransferAmount(BankAccount receiver, decimal amount)
        {
            if (!isActive || !receiver.isActive)
            {
                Console.WriteLine("Both accounts must be active.");
                return;
            }

            if (amount <= 0)
            {
                Console.WriteLine("Invalid transfer amount.");
                return;
            }

            if (balance - amount < MINIMUM_BALANCE)
            {
                Console.WriteLine("Insufficient balance or minimum balance violation.");
                return;
            }

            decimal previousSenderBalance = balance;

            balance -= amount;
            receiver.balance += amount;

            transactions.Add(
                $"Transfer Sent to {receiver.accountHolderName} | Amount: Rs.{amount} | Date: {DateTime.Now} | Balance: Rs.{balance}"
            );

            receiver.transactions.Add(
                $"Transfer Received from {accountHolderName} | Amount: Rs.{amount} | Date: {DateTime.Now} | Balance: Rs.{receiver.balance}"
            );

            totalTransactions++;

            Console.WriteLine("\nTransfer Successful!");
            Console.WriteLine("Previous Balance: Rs." + previousSenderBalance);
            Console.WriteLine("Sender Balance: Rs." + balance);
            Console.WriteLine("Receiver Balance: Rs." + receiver.balance);
        }

    
        public static void DisplayBankName()
        {
            Console.WriteLine("\nWelcome to " + bankName);
        }


        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n===== BANK STATISTICS =====");
            Console.WriteLine("Bank Name: " + bankName);
            Console.WriteLine("Total Accounts: " + totalAccounts);
            Console.WriteLine("Total Transactions: " + totalTransactions);
        }


        public static void DisplayMenu()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Exit");
            Console.WriteLine("====================================");
        }
    }
}