using System;

namespace VehicleRentalSystem
{
    public class Rental
    {
        public int BookingId { get; set; }
        public int VehicleId { get; set; }
        public string VehicleName { get; set; }
        public string CustomerName { get; set; }
        public int RentalDays { get; set; }

        public decimal BaseAmount { get; set; }
        public decimal AdditionalCharges { get; set; }
        public decimal Discount { get; set; }
        public decimal GST { get; set; }
        public decimal FinalAmount { get; set; }

        public DateTime BookingDate { get; set; }
        public bool IsReturned { get; set; }

        public Rental(
            int bookingId,
            Vehicle vehicle,
            string customerName,
            int days,
            decimal discountPercentage)
        {
            BookingId = bookingId;
            VehicleId = vehicle.VehicleId;
            VehicleName = vehicle.VehicleName;
            CustomerName = customerName;
            RentalDays = days;
            BookingDate = DateTime.Now;
            IsReturned = false;

            // Vehicle-specific rental calculation
            BaseAmount = vehicle.CalculateRental(days);

            Discount = BaseAmount * discountPercentage / 100;

            decimal taxableAmount = BaseAmount - Discount;

            GST = Vehicle.CalculateGST(taxableAmount);

            FinalAmount = taxableAmount + GST;
        }

        public void DisplayInvoice()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("            RENTAL INVOICE");
            Console.WriteLine("====================================");

            Console.WriteLine("Booking ID          : " + BookingId);
            Console.WriteLine("Customer Name       : " + CustomerName);
            Console.WriteLine("Vehicle Name        : " + VehicleName);
            Console.WriteLine("Vehicle ID          : " + VehicleId);
            Console.WriteLine("Rental Days         : " + RentalDays);

            Console.WriteLine("------------------------------------");
            Console.WriteLine("Base Rental Amount  : Rs." + BaseAmount);
            Console.WriteLine("Additional Charges  : Included");
            Console.WriteLine("Discount            : Rs." + Discount);
            Console.WriteLine("GST (18%)           : Rs." + GST);
            Console.WriteLine("------------------------------------");
            Console.WriteLine("Final Rental Amount : Rs." + FinalAmount);
            Console.WriteLine("Booking Date        : " + BookingDate);

            Console.WriteLine("====================================");
        }
    }
}