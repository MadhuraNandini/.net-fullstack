using System;
using System.Collections.Generic;

namespace VehicleRentalSystem
{
    public class RentalService
    {
        private List<Vehicle> vehicles = new List<Vehicle>();
        private List<Customer> customers = new List<Customer>();
        private List<Rental> bookings = new List<Rental>();

        private int nextBookingId = 1001;

        // Constructor - Add two objects of each type
        public RentalService()
        {
            vehicles.Add(new Car(101, "Hyundai Creta", 1500,
                5, "Petrol", true, "AP39AB1234")
            {
                VehicleColor = "White"
            });

            vehicles.Add(new Car(102, "Maruti Swift", 1200,
                5, "Petrol", false, "AP39AB1235")
            {
                VehicleColor = "Red"
            });

            vehicles.Add(new Bike(201, "Royal Enfield", 500,
                350, true, 35, "AP39CD1234")
            {
                VehicleColor = "Black"
            });

            vehicles.Add(new Bike(202, "Honda Activa", 300,
                110, true, 45, "AP39CD1235")
            {
                VehicleColor = "Blue"
            });

            vehicles.Add(new Truck(301, "Tata Truck", 3000,
                10, 6, 15, "AP39EF1234")
            {
                VehicleColor = "White"
            });

            vehicles.Add(new Truck(302, "Ashok Leyland", 3500,
                12, 10, 20, "AP39EF1235")
            {
                VehicleColor = "Yellow"
            });
        }

        // Add Vehicle
        public void AddVehicle(Vehicle vehicle)
        {
            vehicles.Add(vehicle);
            Console.WriteLine("Vehicle added successfully!");
        }

        // Display All Vehicles
        public void DisplayAllVehicles()
        {
            Console.WriteLine("\n===== ALL VEHICLES =====");

            foreach (Vehicle vehicle in vehicles)
            {
                vehicle.DisplayVehicleDetails();
            }
        }

        // Display Available Vehicles
        public void DisplayAvailableVehicles()
        {
            Console.WriteLine("\n===== AVAILABLE VEHICLES =====");

            foreach (Vehicle vehicle in vehicles)
            {
                if (vehicle.IsAvailable)
                {
                    vehicle.DisplayVehicleDetails();
                }
            }
        }

        // Search Vehicle - int
        public Vehicle SearchVehicle(int vehicleId)
        {
            foreach (Vehicle vehicle in vehicles)
            {
                if (vehicle.VehicleId == vehicleId)
                    return vehicle;
            }

            return null;
        }

        // Search Vehicle - string
        public Vehicle SearchVehicle(string vehicleName)
        {
            foreach (Vehicle vehicle in vehicles)
            {
                if (vehicle.VehicleName.Equals(
                    vehicleName,
                    StringComparison.OrdinalIgnoreCase))
                {
                    return vehicle;
                }
            }

            return null;
        }

        // Search Vehicle - decimal
        public void SearchVehicle(decimal maximumRentalPrice)
        {
            Console.WriteLine("\nVehicles within your price range:");

            foreach (Vehicle vehicle in vehicles)
            {
                if (vehicle.RentalPricePerDay <= maximumRentalPrice)
                {
                    vehicle.DisplayVehicleDetails();
                }
            }
        }

        // Register Customer
        public void RegisterNewCustomer()
        {
            Customer customer = new Customer();

            Console.Write("\nEnter Customer Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Email: ");
            string email = Console.ReadLine() ?? "";

            Console.Write("Enter Phone Number: ");
            string phone = Console.ReadLine() ?? "";

            Console.Write("Enter Age: ");
            if (!int.TryParse(Console.ReadLine(), out int age) || age <= 0)
            {
                Console.WriteLine("Invalid age.");
                return;
            }

            Console.Write("Enter City: ");
            string city = Console.ReadLine() ?? "";

            Console.Write("Create 4-digit Customer PIN: ");
            if (!int.TryParse(Console.ReadLine(), out int pin) ||
                pin < 1000 || pin > 9999)
            {
                Console.WriteLine("Invalid PIN.");
                return;
            }

            customer.CustomerPin = pin;

            // Named arguments in one order
            customer.RegisterCustomer(
                customerName: name,
                email: email,
                phoneNumber: phone,
                age: age,
                city: city
            );

            customers.Add(customer);
        }

        // Calculate Bill - Static Method Overloading
        public static decimal CalculateBill(decimal price)
        {
            return price + Vehicle.CalculateGST(price);
        }

        public static decimal CalculateBill(decimal price, int days)
        {
            decimal amount = price * days;
            return amount + Vehicle.CalculateGST(amount);
        }

        public static decimal CalculateBill(
            decimal price, int days, decimal discount)
        {
            decimal amount = price * days;
            amount -= amount * discount / 100;

            return amount + Vehicle.CalculateGST(amount);
        }

        // Display Booking - Overloading by parameter order
        public void DisplayBooking(int bookingId, string customerName)
        {
            Console.WriteLine("Booking ID: " + bookingId);
            Console.WriteLine("Customer Name: " + customerName);
        }

        public void DisplayBooking(string customerName, int bookingId)
        {
            Console.WriteLine("Customer Name: " + customerName);
            Console.WriteLine("Booking ID: " + bookingId);
        }

        // Optional Parameters
        public void BookVehicle(
            int vehicleId,
            string customerName,
            int rentalDays = 1,
            bool insuranceRequired = false,
            decimal discountPercentage = 0)
        {
            Vehicle vehicle = SearchVehicle(vehicleId);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
                return;
            }

            if (!vehicle.IsAvailable)
            {
                Console.WriteLine("Vehicle is not available.");
                return;
            }

            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine("Invalid rental duration. Maximum 30 days.");
                return;
            }

            if (discountPercentage < 0 || discountPercentage > 100)
            {
                Console.WriteLine("Invalid discount percentage.");
                return;
            }

            // Additional insurance charge
            decimal insuranceCharge = insuranceRequired ? 500 : 0;

            // Create rental
            Rental rental = new Rental(
                nextBookingId,
                vehicle,
                customerName,
                rentalDays,
                discountPercentage
            );

            // Add insurance and recalculate GST
            rental.AdditionalCharges = insuranceCharge;

            decimal taxableAmount =
                rental.BaseAmount - rental.Discount + insuranceCharge;

            rental.GST = Vehicle.CalculateGST(taxableAmount);
            rental.FinalAmount = taxableAmount + rental.GST;

            // Update vehicle and statistics
            vehicle.RentVehicle();

            bookings.Add(rental);

            nextBookingId++;

            Vehicle.totalBookings++;
            Vehicle.totalRevenue += rental.FinalAmount;

            Console.WriteLine("\nVehicle Booked Successfully!");

            rental.DisplayInvoice();
        }

        // Return Vehicle
        public void ReturnVehicle(int vehicleId)
        {
            Vehicle vehicle = SearchVehicle(vehicleId);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
                return;
            }

            if (vehicle.IsAvailable)
            {
                Console.WriteLine("Vehicle is already available.");
                return;
            }

            vehicle.ReturnVehicle();

            foreach (Rental rental in bookings)
            {
                if (rental.VehicleId == vehicleId && !rental.IsReturned)
                {
                    rental.IsReturned = true;
                    break;
                }
            }
        }

        // Display Booking History
        public void DisplayBookingHistory()
        {
            Console.WriteLine("\n===== BOOKING HISTORY =====");

            if (bookings.Count == 0)
            {
                Console.WriteLine("No bookings available.");
                return;
            }

            foreach (Rental rental in bookings)
            {
                rental.DisplayInvoice();

                Console.WriteLine("Returned: " + rental.IsReturned);
            }
        }

        // Search and Display
        public void SearchAndDisplay()
        {
            Console.WriteLine("\n1. Search by Vehicle ID");
            Console.WriteLine("2. Search by Vehicle Name");
            Console.WriteLine("3. Search by Maximum Price");

            Console.Write("Enter choice: ");

            if (!int.TryParse(Console.ReadLine(), out int choice))
            {
                Console.WriteLine("Invalid choice.");
                return;
            }

            Vehicle vehicle;

            switch (choice)
            {
                case 1:
                    Console.Write("Enter Vehicle ID: ");

                    if (int.TryParse(Console.ReadLine(), out int id))
                    {
                        vehicle = SearchVehicle(id);

                        if (vehicle != null)
                            vehicle.DisplayVehicleDetails();
                        else
                            Console.WriteLine("Vehicle not found.");
                    }
                    else
                    {
                        Console.WriteLine("Invalid ID.");
                    }
                    break;

                case 2:
                    Console.Write("Enter Vehicle Name: ");
                    string name = Console.ReadLine() ?? "";

                    vehicle = SearchVehicle(name);

                    if (vehicle != null)
                        vehicle.DisplayVehicleDetails();
                    else
                        Console.WriteLine("Vehicle not found.");
                    break;

                case 3:
                    Console.Write("Enter Maximum Rental Price: ");

                    if (decimal.TryParse(Console.ReadLine(), out decimal price))
                        SearchVehicle(price);
                    else
                        Console.WriteLine("Invalid price.");
                    break;

                default:
                    Console.WriteLine("Invalid choice.");
                    break;
            }
        }

        // Book Vehicle from User Input
        public void BookVehicleFromMenu()
        {
            Console.Write("Enter Vehicle ID: ");

            if (!int.TryParse(Console.ReadLine(), out int id))
            {
                Console.WriteLine("Invalid vehicle ID.");
                return;
            }

            Console.Write("Enter Customer Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Rental Days (default 1): ");
            string daysInput = Console.ReadLine() ?? "";

            int days = 1;

            if (daysInput != "" &&
                !int.TryParse(daysInput, out days))
            {
                Console.WriteLine("Invalid rental days.");
                return;
            }

            Console.Write("Insurance Required? (yes/no): ");
            bool insurance = (Console.ReadLine() ?? "")
                .Equals("yes", StringComparison.OrdinalIgnoreCase);

            Console.Write("Enter Discount Percentage (default 0): ");
            string discountInput = Console.ReadLine() ?? "";

            decimal discount = 0;

            if (discountInput != "" &&
                !decimal.TryParse(discountInput, out discount))
            {
                Console.WriteLine("Invalid discount.");
                return;
            }

            // Optional and named arguments
            BookVehicle(
                vehicleId: id,
                customerName: name,
                rentalDays: days,
                insuranceRequired: insurance,
                discountPercentage: discount
            );
        }

        // Demonstrate Named Arguments in different order
        public void DemonstrateNamedArguments()
        {
            Customer customer = new Customer();

            customer.RegisterCustomer(
                city: "Vijayawada",
                age: 22,
                phoneNumber: "9876543210",
                email: "sample@gmail.com",
                customerName: "Sample Customer"
            );
        }

        // Demonstrate Overloaded Methods
        public void DemonstrateOverloading()
        {
            Console.WriteLine("\n===== METHOD OVERLOADING =====");

            Console.WriteLine("CalculateBill(price): " +
                CalculateBill(1000));

            Console.WriteLine("CalculateBill(price, days): " +
                CalculateBill(1000, 5));

            Console.WriteLine("CalculateBill(price, days, discount): " +
                CalculateBill(1000, 5, 10));

            DisplayBooking(1001, "Ravi Kumar");
            DisplayBooking("Sita", 1002);
        }

        // Demonstrate Params
        public void DemonstrateParams()
        {
            Console.WriteLine("\n===== PARAMS DEMONSTRATION =====");

            Console.WriteLine("Zero arguments: " +
                Vehicle.CalculateTotalAdditionalCharges());

            Console.WriteLine("Two arguments: " +
                Vehicle.CalculateTotalAdditionalCharges(100, 500));

            Console.WriteLine("Three arguments: " +
                Vehicle.CalculateTotalAdditionalCharges(100, 500, 200));

            Console.WriteLine("Five arguments: " +
                Vehicle.CalculateTotalAdditionalCharges(
                    100, 500, 200, 300, 400));
        }

        // Add Vehicle using user input
        public void AddVehicleFromMenu()
        {
            Console.WriteLine("\n1. Car");
            Console.WriteLine("2. Bike");
            Console.WriteLine("3. Truck");

            Console.Write("Select Vehicle Type: ");

            if (!int.TryParse(Console.ReadLine(), out int type))
                return;

            Console.Write("Enter Vehicle ID: ");
            if (!int.TryParse(Console.ReadLine(), out int id))
                return;

            Console.Write("Enter Vehicle Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Rental Price Per Day: ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal price) ||
                price <= 0)
            {
                Console.WriteLine("Invalid price.");
                return;
            }

            Console.Write("Enter Registration Number: ");
            string registration = Console.ReadLine() ?? "";

            Console.Write("Enter Color: ");
            string color = Console.ReadLine() ?? "";

            Vehicle vehicle = null;

            switch (type)
            {
                case 1:
                    Console.Write("Enter Number of Seats: ");
                    if (!int.TryParse(Console.ReadLine(), out int seats))
                        return;

                    Console.Write("Enter Fuel Type: ");
                    string fuel = Console.ReadLine() ?? "";

                    Console.Write("AC Available? (yes/no): ");
                    bool ac = (Console.ReadLine() ?? "")
                        .Equals("yes", StringComparison.OrdinalIgnoreCase);

                    vehicle = new Car(
                        id, name, price, seats, fuel, ac, registration);
                    break;

                case 2:
                    Console.Write("Enter Engine Capacity: ");
                    if (!int.TryParse(Console.ReadLine(), out int engine))
                        return;

                    Console.Write("Helmet Available? (yes/no): ");
                    bool helmet = (Console.ReadLine() ?? "")
                        .Equals("yes", StringComparison.OrdinalIgnoreCase);

                    Console.Write("Enter Mileage: ");
                    if (!decimal.TryParse(Console.ReadLine(), out decimal mileage))
                        return;

                    vehicle = new Bike(
                        id, name, price, engine, helmet, mileage, registration);
                    break;

                case 3:
                    Console.Write("Enter Loading Capacity: ");
                    if (!decimal.TryParse(Console.ReadLine(), out decimal capacity))
                        return;

                    Console.Write("Enter Number of Wheels: ");
                    if (!int.TryParse(Console.ReadLine(), out int wheels))
                        return;

                    Console.Write("Enter Maximum Load: ");
                    if (!decimal.TryParse(Console.ReadLine(), out decimal load))
                        return;

                    vehicle = new Truck(
                        id, name, price, capacity, wheels, load, registration);
                    break;

                default:
                    Console.WriteLine("Invalid vehicle type.");
                    return;
            }

            vehicle.VehicleColor = color;

            if (SearchVehicle(id) != null)
            {
                Console.WriteLine("Vehicle ID already exists.");
                return;
            }

            AddVehicle(vehicle);
        }
    }
}