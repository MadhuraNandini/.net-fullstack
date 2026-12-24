using System;

namespace VehicleRentalSystem
{
    public class Vehicle
    {
        // Instance Fields
        protected int vehicleId;
        protected string vehicleName;
        protected string registrationNumber;
        protected decimal rentalPricePerDay;
        protected bool isAvailable;

        // Static Fields
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // Constant Fields
        public const decimal GST_RATE = 18;
        public const int MAX_RENTAL_DAYS = 30;

        // Readonly Field
        public readonly DateTime registrationDate;

        // Static Constructor
        static Vehicle()
        {
            companyName = "ABC Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0;

            Console.WriteLine("Vehicle class initialized.");
        }

        // Read-Only Property
        public int VehicleId
        {
            get { return vehicleId; }
        }

        // Read-Write Property
        public decimal RentalPricePerDay
        {
            get { return rentalPricePerDay; }

            set
            {
                if (value > 0)
                    rentalPricePerDay = value;
                else
                    Console.WriteLine("Rental price must be greater than zero.");
            }
        }

        // Auto-Implemented Properties
        public string VehicleName { get; set; }
        public string VehicleColor { get; set; }

        // Init-Only Property
        public string RegistrationNumber
        {
            get { return registrationNumber; }
            init { registrationNumber = value; }
        }

        // Additional Property
        public int RentalDays { get; set; }

        // Computed Properties
        public decimal TotalRentalAmount =>
            RentalPricePerDay * RentalDays;

        public decimal GSTAmount =>
            TotalRentalAmount * GST_RATE / 100;

        // Parameterless Constructor
        public Vehicle() : this(0, "Default Vehicle", 500)
        {
            Console.WriteLine("Parameterless constructor executed.");
        }

        // Constructor with two parameters
        public Vehicle(int vehicleId, string vehicleName)
            : this(vehicleId, vehicleName, 500)
        {
            Console.WriteLine("Two parameter constructor executed.");
        }

        // Parameterized Constructor
        public Vehicle(int vehicleId, string vehicleName,
                       decimal rentalPricePerDay)
        {
            this.vehicleId = vehicleId;
            this.vehicleName = vehicleName;
            this.VehicleName = vehicleName;
            this.rentalPricePerDay = 500;
            this.RentalPricePerDay = rentalPricePerDay;
            this.isAvailable = true;
            this.registrationDate = DateTime.Now;

            totalVehicles++;

            Console.WriteLine("Three parameter constructor executed.");
        }

        // Copy Constructor
        public Vehicle(Vehicle existingVehicle)
            : this(GetNextVehicleId(), existingVehicle.VehicleName,
                   existingVehicle.RentalPricePerDay)
        {
            this.VehicleColor = existingVehicle.VehicleColor;

            Console.WriteLine("Copy constructor executed.");
        }

        private static int nextVehicleId = 100;

        private static int GetNextVehicleId()
        {
            return ++nextVehicleId;
        }

        // Display Company Details
        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("\nCompany Name: " + companyName);
            Console.WriteLine("GST Rate: " + GST_RATE + "%");
            Console.WriteLine("Maximum Rental Days: " + MAX_RENTAL_DAYS);
        }

        // Display Statistics
        public static void DisplayStatistics()
        {
            Console.WriteLine("\n===== COMPANY STATISTICS =====");
            Console.WriteLine("Total Vehicles: " + totalVehicles);
            Console.WriteLine("Total Bookings: " + totalBookings);
            Console.WriteLine("Total Revenue: Rs." + totalRevenue);
        }

        // Calculate GST
        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100;
        }

        // Validate Rental Days
        public static bool ValidateRentalDays(int days)
        {
            return days > 0 && days <= MAX_RENTAL_DAYS;
        }

        // Display Vehicle Details
        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("\n===== VEHICLE DETAILS =====");
            Console.WriteLine("Vehicle ID: " + VehicleId);
            Console.WriteLine("Vehicle Name: " + VehicleName);
            Console.WriteLine("Registration Number: " + RegistrationNumber);
            Console.WriteLine("Rental Price Per Day: Rs." + RentalPricePerDay);
            Console.WriteLine("Vehicle Color: " + VehicleColor);
            Console.WriteLine("Registration Date: " + registrationDate);
            Console.WriteLine("Availability: " +
                              (isAvailable ? "Available" : "Rented"));
        }

        // Rent Vehicle
        public void RentVehicle()
        {
            if (isAvailable)
            {
                isAvailable = false;
                Console.WriteLine("Vehicle rented successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle is already rented.");
            }
        }

        // Return Vehicle
        public void ReturnVehicle()
        {
            if (!isAvailable)
            {
                isAvailable = true;
                Console.WriteLine("Vehicle returned successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle is already available.");
            }
        }

        // Availability Property
        public bool IsAvailable
        {
            get { return isAvailable; }
        }

        // Calculate Rental - Virtual Method
        public virtual decimal CalculateRental(int days)
        {
            return RentalPricePerDay * days;
        }

        // Update Rental Price
        public void UpdateRentalPrice(decimal price)
        {
            RentalPricePerDay = price;
        }

        // Out Parameter
        public static void CalculateRentalBill(
            decimal price, int days,
            out decimal baseAmount,
            out decimal gst,
            out decimal finalAmount)
        {
            baseAmount = price * days;
            gst = CalculateGST(baseAmount);
            finalAmount = baseAmount + gst;
        }

        // In Parameter
        public static void DisplayRentalPrice(in decimal price)
        {
            Console.WriteLine("Rental Price: Rs." + price);

            // price = 1000; // Not allowed because it is an in parameter
        }

        // Params Parameter
        public static decimal CalculateTotalAdditionalCharges(
            params decimal[] charges)
        {
            decimal total = 0;

            foreach (decimal charge in charges)
            {
                total += charge;
            }

            return total;
        }
    }
}