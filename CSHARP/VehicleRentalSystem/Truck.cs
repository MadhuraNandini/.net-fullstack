namespace VehicleRentalSystem
{
    public class Truck : Vehicle
    {
        public decimal LoadingCapacity { get; set; }
        public int NumberOfWheels { get; set; }
        public decimal MaximumLoad { get; set; }

        public Truck(int id, string name, decimal price,
                     decimal capacity, int wheels, decimal load,
                     string registration)
            : base(id, name, price)
        {
            LoadingCapacity = capacity;
            NumberOfWheels = wheels;
            MaximumLoad = load;
            RegistrationNumber = registration;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 1000;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            System.Console.WriteLine("Vehicle Type: Truck");
            System.Console.WriteLine("Loading Capacity: " + LoadingCapacity);
            System.Console.WriteLine("Number of Wheels: " + NumberOfWheels);
            System.Console.WriteLine("Maximum Load: " + MaximumLoad);
        }
    }
}