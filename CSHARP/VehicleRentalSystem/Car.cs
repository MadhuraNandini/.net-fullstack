namespace VehicleRentalSystem
{
    public class Car : Vehicle
    {
        public int NumberOfSeats { get; set; }
        public string FuelType { get; set; }
        public bool IsACAvailable { get; set; }

        public Car(int id, string name, decimal price,
                   int seats, string fuel, bool ac,
                   string registration)
            : base(id, name, price)
        {
            NumberOfSeats = seats;
            FuelType = fuel;
            IsACAvailable = ac;
            RegistrationNumber = registration;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 500;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            System.Console.WriteLine("Vehicle Type: Car");
            System.Console.WriteLine("Number of Seats: " + NumberOfSeats);
            System.Console.WriteLine("Fuel Type: " + FuelType);
            System.Console.WriteLine("AC Available: " + IsACAvailable);
        }
    }
}