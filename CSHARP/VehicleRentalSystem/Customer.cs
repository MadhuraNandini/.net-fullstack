using System;

namespace VehicleRentalSystem
{
    public class Customer
    {
        // Auto-Implemented Properties
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string PhoneNumber { get; set; }

        public int Age { get; set; }
        public string City { get; set; }

        private int customerPin;

        // Write-Only Property
        public int CustomerPin
        {
            set
            {
                if (value >= 1000 && value <= 9999)
                {
                    customerPin = value;
                }
                else
                {
                    Console.WriteLine("PIN must contain exactly 4 digits.");
                }
            }
        }

        // Register Customer
        public void RegisterCustomer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            CustomerName = customerName;
            CustomerEmail = email;
            PhoneNumber = phoneNumber;
            Age = age;
            City = city;

            Console.WriteLine("\nCustomer Registered Successfully!");
            DisplayCustomerDetails();
        }

        // Verify PIN
        public bool VerifyPin(int enteredPin)
        {
            return customerPin == enteredPin;
        }

        // Display Customer Details
        public void DisplayCustomerDetails()
        {
            Console.WriteLine("\n===== CUSTOMER DETAILS =====");
            Console.WriteLine("Customer Name: " + CustomerName);
            Console.WriteLine("Email: " + CustomerEmail);
            Console.WriteLine("Phone Number: " + PhoneNumber);
            Console.WriteLine("Age: " + Age);
            Console.WriteLine("City: " + City);
        }
    }
}
