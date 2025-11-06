import java.util.Arrays;
import java.util.Comparator;

class Item {
    int value, weight;

    Item(int value, int weight) {
        this.value = value;
        this.weight = weight;
    }
}

public class FractionalKnapsack {

    static double getMaxValue(Item[] items, int capacity) {
        // Sort items by value-to-weight ratio in descending order // custom compator logic calls compare to calucate and sort the ratios // ratios are not stored the array thet are calulated to rearrage the items
       // Each Item object still keeps its own value and weight — we only changed their order in the array.
        Arrays.sort(items, new Comparator<Item>() {

            @Override
            public int compare(Item o1, Item o2) {
                double r1 = (double) o1.value / o1.weight;
                double r2 = (double) o2.value / o2.weight;
                return Double.compare(r2, r1);
            }
        });

        // 60 -> 70 -> 100 -> 120

        double totalValue = 0.0;

        for (Item item : items) {
            if (capacity >= item.weight) {
                // Take the whole item
                capacity -= item.weight;
                totalValue += item.value;
            } else {
                // Take the fractional part of the item
                totalValue += item.value * ((double) capacity / item.weight);
                break;
            }
        }

        return totalValue;
    }

    public static void main(String[] args) {
        Item[] items = {
                new Item(70, 15),
                new Item(100, 25),
                new Item(120, 35),
                new Item(60, 10)
        };

        int capacity = 50;
        double maxValue = getMaxValue(items, capacity);
        System.out.println("Maximum value we can obtain = " + maxValue);
    }
}
