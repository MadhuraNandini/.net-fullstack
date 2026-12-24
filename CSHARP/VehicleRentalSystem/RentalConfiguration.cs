namespace VehicleRentalSystem
{
    public class RentalConfiguration
    {
        public decimal DefaultGST { get; private set; }
        public int MaximumDays { get; private set; }

        private RentalConfiguration()
        {
            DefaultGST = 18;
            MaximumDays = 30;
        }

        public static RentalConfiguration CreateConfiguration()
        {
            return new RentalConfiguration();
        }

        public void DisplayConfiguration()
        {
            System.Console.WriteLine("GST Rate: " + DefaultGST + "%");
            System.Console.WriteLine("Maximum Rental Days: " + MaximumDays);
        }
    }
}