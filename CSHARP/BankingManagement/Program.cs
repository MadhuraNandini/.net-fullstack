using System;
using System.Collections.Generic;

namespace BankingManagement
{
    class Program
    {
        static List<BankAccount> accounts = new List<BankAccount>();

        static void Main(string[] args)
        {
            Console.Clear();

            BankAccount.DisplayBankName();

            int choice;

            do
            {
                BankAccount.DisplayMenu();

                Console.Write("\nEnter your choice: ");

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Please enter a valid number.");
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        CreateNewAccount();
                        break;

                    case 2:
                        DepositAmount();
                        break;

                    case 3:
                        WithdrawAmount();
                        break;

                    case 4:
                        CheckBalance();
                        break;

                    case 5:
                        DisplayAccountDetails();
                        break;

                    case 6:
                        DisplayTransactionHistory();
                        break;

                    case 7:
                        CalculateInterest();
                        break;

                    case 8:
                        TransferMoney();
                        break;

                    case 9:
                        BankAccount.DisplayBankStatistics();
                        break;

                    case 10:
                        Console.WriteLine("\nThank you for using ABC Bank!");
                        break;

                    default:
                        Console.WriteLine("Invalid menu option. Try again.");
                        break;
                }

            } while (choice != 10);

            Console.Write("\nEnter any character to display its integer value: ");

            int characterValue = Console.Read();

            Console.WriteLine("\nInteger value: " + characterValue);

            Console.ReadLine();

            Console.WriteLine("Press any key to close application...");
            Console.ReadKey();
        }

    
        static void CreateNewAccount()
        {
            BankAccount account = new BankAccount();

            account.CreateAccount();

            foreach (BankAccount existing in accounts)
            {
                if (existing.accountNumber == account.accountNumber)
                {
                    Console.WriteLine("Account number already exists!");
                    BankAccount.totalAccounts--;
                    return;
                }
            }

            accounts.Add(account);

            Console.WriteLine("\nAccount added to bank records.");
            Console.WriteLine("Total Accounts: " + accounts.Count);
        }
        static BankAccount FindAccount()
        {
            Console.Write("\nEnter Account Number: ");

            long number;

            if (!long.TryParse(Console.ReadLine(), out number))
            {
                Console.WriteLine("Invalid account number.");
                return null;
            }

            foreach (BankAccount account in accounts)
            {
                if (account.accountNumber == number)
                {
                    return account;
                }
            }

            Console.WriteLine("Account not found.");

            return null;
        }

        static void DepositAmount()
        {
            BankAccount account = FindAccount();

            if (account == null)
                return;

            if (!account.VerifyPin())
                return;

            Console.Write("Enter number of deposits: ");

            if (!int.TryParse(Console.ReadLine(), out int count) || count <= 0)
            {
                Console.WriteLine("Invalid count.");
                return;
            }

            for (int i = 1; i <= count; i++)
            {
                Console.Write("Enter deposit amount " + i + ": ");

                if (!decimal.TryParse(Console.ReadLine(), out decimal amount) ||
                    amount <= 0)
                {
                    Console.WriteLine("Invalid amount. Skipping this transaction.");
                    continue;
                }

                account.Deposit(amount);
            }
        }


        static void WithdrawAmount()
        {
            BankAccount account = FindAccount();

            if (account == null)
                return;

            if (!account.VerifyPin())
                return;

            Console.Write("Enter withdrawal amount: ");

            if (decimal.TryParse(Console.ReadLine(), out decimal amount))
            {
                account.Withdraw(amount);
            }
            else
            {
                Console.WriteLine("Invalid amount.");
            }
        }


        static void CheckBalance()
        {
            BankAccount account = FindAccount();

            if (account == null)
                return;

            if (!account.VerifyPin())
                return;

            Console.WriteLine("\nAvailable Balance: Rs." +
                              account.CheckBalance());
        }

        static void DisplayAccountDetails()
        {
            BankAccount account = FindAccount();

            if (account == null)
                return;

            if (!account.VerifyPin())
                return;

            account.DisplayAccountDetails();
        }

        static void DisplayTransactionHistory()
        {
            BankAccount account = FindAccount();

            if (account == null)
                return;

            if (!account.VerifyPin())
                return;

            account.DisplayTransactions();
        }
        static void CalculateInterest()
        {
            BankAccount account = FindAccount();

            if (account == null)
                return;

            if (!account.VerifyPin())
                return;

            account.CalculateInterest();

            Console.WriteLine("\n===== LOAN DETAILS CALCULATION =====");

            Console.Write("Enter Loan Amount: ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal loanAmount) ||
                loanAmount <= 0)
            {
                Console.WriteLine("Invalid loan amount.");
                return;
            }

            Console.Write("Enter Annual Interest Rate: ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal rate) ||
                rate < 0)
            {
                Console.WriteLine("Invalid interest rate.");
                return;
            }

            Console.Write("Enter Loan Duration in Years: ");
            if (!int.TryParse(Console.ReadLine(), out int years) ||
                years <= 0)
            {
                Console.WriteLine("Invalid loan duration.");
                return;
            }

            CalculateLoanDetails(
                loanAmount,
                rate,
                years,
                out decimal interest,
                out decimal repayment,
                out decimal monthlyInstallment
            );

            Console.WriteLine("\nTotal Interest: Rs." + interest);
            Console.WriteLine("Total Repayment: Rs." + repayment);
            Console.WriteLine("Monthly Installment: Rs." +
                              monthlyInstallment);
        }
        static void CalculateLoanDetails(
            decimal principal,
            decimal rate,
            int years,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest = (principal * rate * years) / 100;

            totalRepayment = principal + totalInterest;

            monthlyInstallment = totalRepayment / (years * 12);
        }

        // Transfer Amount
        static void TransferMoney()
        {
            Console.WriteLine("\n===== FUND TRANSFER =====");

            Console.WriteLine("Sender Account:");

            BankAccount sender = FindAccount();

            if (sender == null)
                return;

            if (!sender.VerifyPin())
                return;

            Console.WriteLine("\nReceiver Account:");

            BankAccount receiver = FindAccount();

            if (receiver == null)
                return;

            if (sender == receiver)
            {
                Console.WriteLine("Cannot transfer to the same account.");
                return;
            }

            Console.Write("Enter transfer amount: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal amount))
            {
                Console.WriteLine("Invalid amount.");
                return;
            }

            sender.TransferAmount(receiver, amount);
        }
    }
}