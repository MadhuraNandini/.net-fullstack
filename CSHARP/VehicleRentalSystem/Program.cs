using System;

namespace VehicleRentalSystem
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();

            RentalService service = new RentalService();

            Vehicle.DisplayCompanyDetails();

            // Demonstrate Constructors
            DemonstrateConstructors();

            // Demonstrate Type Casting
            DemonstrateTypeCasting();

            // Demonstrate Polymorphism
            DemonstratePolymorphism(service);

            // Demonstrate Method Parameters
            DemonstrateMethodParameters(service);

            int choice;

            do
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
                Console.WriteLine("========================================");
                Console.WriteLine("1. Add Vehicle");
                Console.WriteLine("2. Display All Vehicles");
                Console.WriteLine("3. Display Available Vehicles");
                Console.WriteLine("4. Register Customer");
                Console.WriteLine("5. Search Vehicle");
                Console.WriteLine("6. Book Vehicle");
                Console.WriteLine("7. Return Vehicle");
                Console.WriteLine("8. Calculate Rental Bill");
                Console.WriteLine("9. Display Booking History");
                Console.WriteLine("10. Display Company Statistics");
                Console.WriteLine("11. Exit");
                Console.WriteLine("========================================");

                Console.Write("Enter your choice: ");

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Please enter a valid number.");
                    choice = 0;
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        service.AddVehicleFromMenu();
                        break;

                    case 2:
                        service.DisplayAllVehicles();
                        break;

                    case 3:
                        service.DisplayAvailableVehicles();
                        break;

                    case 4:
                        service.RegisterNewCustomer();
                        break;

                    case 5:
                        service.SearchAndDisplay();
                        break;

                    case 6:
                        service.BookVehicleFromMenu();
                        break;

                    case 7:
                        Console.Write("Enter Vehicle ID to return: ");

                        if (int.TryParse(Console.ReadLine(), out int returnId))
                        {
                            service.ReturnVehicle(returnId);
                        }
                        else
                        {
                            Console.WriteLine("Invalid Vehicle ID.");
                        }
                        break;

                    case 8:
                        CalculateRentalBill();
                        break;

                    case 9:
                        service.DisplayBookingHistory();
                        break;

                    case 10:
                        Vehicle.DisplayStatistics();
                        break;

                    case 11:
                        Console.WriteLine("\nThank you for using ABC Vehicle Rentals!");
                        break;

                    default:
                        Console.WriteLine("Invalid choice. Try again.");
                        break;
                }

            } while (choice != 11);

            Console.WriteLine("\nPress any key to close...");
            Console.ReadKey();
        }

        // Constructor Demonstration
        static void DemonstrateConstructors()
        {
            Console.WriteLine("\n===== CONSTRUCTOR DEMONSTRATION =====");

            Vehicle vehicle1 = new Vehicle();

            Vehicle vehicle2 = new Vehicle(501, "Demo Vehicle");

            Vehicle vehicle3 = new Vehicle(
                502, "Demo Car", 1500);

            Vehicle vehicle4 = new Vehicle(vehicle3);

            Console.WriteLine("\nCreated four Vehicle objects.");

            Console.WriteLine("Vehicle 1: " + vehicle1.VehicleName);
            Console.WriteLine("Vehicle 2: " + vehicle2.VehicleName);
            Console.WriteLine("Vehicle 3: " + vehicle3.VehicleName);
            Console.WriteLine("Vehicle 4: " + vehicle4.VehicleName);

            RentalConfiguration config =
                RentalConfiguration.CreateConfiguration();

            Console.WriteLine("\n===== RENTAL CONFIGURATION =====");
            config.DisplayConfiguration();
        }

        // Type Casting Demonstration
        static void DemonstrateTypeCasting()
        {
            Console.WriteLine("\n===== IMPLICIT TYPE CASTING =====");

            byte byteValue = 100;
            int intValue = byteValue;

            int number = 500;
            long longValue = number;

            int integer = 100;
            double doubleValue = integer;

            char character = 'A';
            int characterValue = character;

            Console.WriteLine("Byte to Int: " + byteValue + " -> " + intValue);
            Console.WriteLine("Int to Long: " + number + " -> " + longValue);
            Console.WriteLine("Int to Double: " + integer + " -> " + doubleValue);
            Console.WriteLine("Char to Int: " + character + " -> " + characterValue);

            Console.WriteLine("\n===== EXPLICIT TYPE CASTING =====");

            double decimalNumber = 123.75;
            int convertedInt = (int)decimalNumber;

            decimal money = 999.99m;
            int convertedMoney = (int)money;

            long bigNumber = 123456;
            int smallNumber = (int)bigNumber;

            int asciiValue = 65;
            char convertedChar = (char)asciiValue;

            Console.WriteLine("Double to Int: " + decimalNumber +
                              " -> " + convertedInt);

            Console.WriteLine("Decimal to Int: " + money +
                              " -> " + convertedMoney);

            Console.WriteLine("Long to Int: " + bigNumber +
                              " -> " + smallNumber);

            Console.WriteLine("Int to Char: " + asciiValue +
                              " -> " + convertedChar);
        }

        // Upcasting and Downcasting
        static void DemonstratePolymorphism(RentalService service)
        {
            Console.WriteLine("\n===== RUNTIME POLYMORPHISM =====");

            Vehicle car = service.SearchVehicle(101);
            Vehicle bike = service.SearchVehicle(201);
            Vehicle truck = service.SearchVehicle(301);

            Vehicle[] vehicles = { car, bike, truck };

            foreach (Vehicle vehicle in vehicles)
            {
                if (vehicle != null)
                {
                    vehicle.DisplayVehicleDetails();

                    Console.WriteLine(
                        "Two Day Rental: Rs." +
                        vehicle.CalculateRental(2));
                }
            }

            Console.WriteLine("\n===== DOWNCASTING =====");

            if (car is Car selectedCar)
            {
                Console.WriteLine("Car Seats: " +
                                  selectedCar.NumberOfSeats);

                Console.WriteLine("Fuel Type: " +
                                  selectedCar.FuelType);
            }

            if (bike is Bike selectedBike)
            {
                Console.WriteLine("Bike Engine: " +
                                  selectedBike.EngineCapacity);
            }

            if (truck is Truck selectedTruck)
            {
                Console.WriteLine("Truck Wheels: " +
                                  selectedTruck.NumberOfWheels);
            }
        }

        // Method Parameters Demonstration
        static void DemonstrateMethodParameters(RentalService service)
        {
            Console.WriteLine("\n===== OUT PARAMETER =====");

            Vehicle.CalculateRentalBill(
                1000,
                5,
                out decimal baseAmount,
                out decimal gst,
                out decimal finalAmount
            );

            Console.WriteLine("Base Amount: Rs." + baseAmount);
            Console.WriteLine("GST Amount: Rs." + gst);
            Console.WriteLine("Final Amount: Rs." + finalAmount);

            Console.WriteLine("\n===== IN PARAMETER =====");

            decimal price = 1500;

            Vehicle.DisplayRentalPrice(in price);

            Console.WriteLine("\n===== PARAMS PARAMETER =====");

            service.DemonstrateParams();

            Console.WriteLine("\n===== METHOD OVERLOADING =====");

            service.DemonstrateOverloading();

            Console.WriteLine("\n===== NAMED ARGUMENTS =====");

            service.DemonstrateNamedArguments();
        }

        // Calculate Rental Bill
        static void CalculateRentalBill()
        {
            Console.WriteLine("\n===== RENTAL BILL CALCULATION =====");

            Console.Write("Enter Rental Price Per Day: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal price) ||
                price <= 0)
            {
                Console.WriteLine("Invalid rental price.");
                return;
            }

            Console.Write("Enter Rental Days: ");

            if (!int.TryParse(Console.ReadLine(), out int days) ||
                !Vehicle.ValidateRentalDays(days))
            {
                Console.WriteLine("Invalid rental days.");
                return;
            }

            Vehicle.CalculateRentalBill(
                price,
                days,
                out decimal baseAmount,
                out decimal gst,
                out decimal finalAmount
            );

            Console.WriteLine("\n===== RENTAL BILL =====");
            Console.WriteLine("Rental Price Per Day: Rs." + price);
            Console.WriteLine("Rental Days: " + days);
            Console.WriteLine("Base Amount: Rs." + baseAmount);
            Console.WriteLine("GST: Rs." + gst);
            Console.WriteLine("Final Amount: Rs." + finalAmount);
        }
    }
}