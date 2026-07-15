using System.Text;

namespace LogicalTest
{
    public class Program
    {
        static void Main(string[] args)
        {
            LoopInputString();
        }

        private static void LoopInputString()
        {
            Console.Write("Please enter Char, MaxCount, Rounds (e.g. A,4,3): ");
            string? input = Console.ReadLine();
            if (string.IsNullOrWhiteSpace(input))
            {
                return;
            }

            string[] parts = input.Split(',');
            if (parts.Length != 3)
            {
                Console.WriteLine("Invalid input format");
                return;
            }

            string ch = parts[0].Trim();
            int maxCount;
            int rounds;
            bool ok1 = int.TryParse(parts[1].Trim(), out maxCount);
            bool ok2 = int.TryParse(parts[2].Trim(), out rounds);
            if (!ok1 || !ok2)
            {
                Console.WriteLine("Invalid input format");
                return;
            }

            for (int round = 0; round < rounds; round++)
            {
                for (int i = 1; i <= maxCount; i++)
                {
                    var sb = new StringBuilder();
                    for (int j = 0; j < i; j++)
                    {
                        sb.Append(ch);
                    }
                    Console.WriteLine(sb.ToString());
                }
                for (int i = maxCount - 1; i >= 1; i--)
                {
                    var sb = new StringBuilder();
                    for (int j = 0; j < i; j++)
                    {
                        sb.Append(ch);
                    }
                    Console.WriteLine(sb.ToString());
                }

                if (round < rounds - 1)
                {
                    Console.WriteLine();
                }
            }
        }
    }
}


