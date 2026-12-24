namespace VehicleRentalSystem
{
    public class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }
        public bool HelmetAvailable { get; set; }
        public decimal Mileage { get; set; }

        public Bike(int id, string name, decimal price,
                    int engine, bool helmet, decimal mileage,
                    string registration)
            : base(id, name, price)
        {
            EngineCapacity = engine;
            HelmetAvailable = helmet;
            Mileage = mileage;
            RegistrationNumber = registration;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 100;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            System.Console.WriteLine("Vehicle Type: Bike");
            System.Console.WriteLine("Engine Capacity: " + EngineCapacity);
            System.Console.WriteLine("Helmet Available: " + HelmetAvailable);
            System.Console.WriteLine("Mileage: " + Mileage);
        }
    }
}