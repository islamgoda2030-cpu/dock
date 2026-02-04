using System.Diagnostics;

namespace linkedlearn
{
    internal class Program
    {
        static void Main(string[] args)
        {
            string[] fruits= ["potatos", "tangreen", "apple", "banana", "mango", "watermelon"];
            Index x = ^3;
            Console.WriteLine(fruits[x]);

        }
    }
}
