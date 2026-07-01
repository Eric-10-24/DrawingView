using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Drawing;
using System.Drawing.Imaging;

namespace DrawingView.Models
{
    #region PNG Image
    public class PngImage
    {
        public RawDataItem[][] CreateAllColorsImageArray(byte alphaValue)
        {
            var imageArray = new RawDataItem[256][];

            for (var firstColorValueIndex = 0; firstColorValueIndex <= 255; firstColorValueIndex++)
            {
                if (imageArray[firstColorValueIndex] == null)
                {
                    imageArray[firstColorValueIndex] = new RawDataItem[768];
                }
                if (imageArray[255 - firstColorValueIndex] == null)
                {
                    imageArray[255 - firstColorValueIndex] = new RawDataItem[768];
                }
                for (var secondColorValueIndex = 0; secondColorValueIndex <= 255; secondColorValueIndex++)
                {
                    if (imageArray[secondColorValueIndex] == null)
                    {
                        imageArray[secondColorValueIndex] = new RawDataItem[768];
                    }
                    if (imageArray[255 - secondColorValueIndex] == null)
                    {
                        imageArray[255 - secondColorValueIndex] = new RawDataItem[768];
                    }

                    imageArray[secondColorValueIndex][firstColorValueIndex] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)firstColorValueIndex, greenValue = (byte)255, blueValue = (byte)secondColorValueIndex };
                    imageArray[secondColorValueIndex][511 - firstColorValueIndex] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)255, greenValue = (byte)firstColorValueIndex, blueValue = (byte)secondColorValueIndex };
                    imageArray[255 - secondColorValueIndex][767 - firstColorValueIndex] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)firstColorValueIndex, greenValue = (byte)secondColorValueIndex, blueValue = (byte)255 };
                }
            }
            return imageArray;
        }


        public RawDataItem[][] CreateColorImageArray(byte alphaValue)
        {
            var imageArray = new RawDataItem[20][];

            for (var colorValueIndex = 0; colorValueIndex < 256; colorValueIndex++)
            {
                for (var i = 0; i < 20; i++)
                {
                    if (imageArray[i] == null)
                    {
                        imageArray[i] = new RawDataItem[256 * 6];
                    }

                    imageArray[i][colorValueIndex] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)255, greenValue = (byte)colorValueIndex, blueValue = (byte)0 };


                    imageArray[i][colorValueIndex + 256] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)(255 - colorValueIndex), greenValue = (byte)255, blueValue = (byte)0 };


                    imageArray[i][colorValueIndex + 512] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)0, greenValue = (byte)255, blueValue = (byte)colorValueIndex };


                    imageArray[i][colorValueIndex + 768] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)0, greenValue = (byte)(255 - colorValueIndex), blueValue = (byte)255 };


                    imageArray[i][colorValueIndex + 1024] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)colorValueIndex, greenValue = (byte)(255 - colorValueIndex), blueValue = (byte)255 };


                    imageArray[i][colorValueIndex + 1280] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)255, greenValue = (byte)0, blueValue = (byte)(255 - colorValueIndex) };

                }
            }
            return imageArray;
        }

        public RawDataItem[][] CreateColorImageArray1(byte alphaValue)
        {
            var imageArray = new RawDataItem[20][];

            for (var colorValueIndex = 0; colorValueIndex < 256; colorValueIndex++)
            {
                for (var i = 0; i < 20; i++)
                {
                    if (imageArray[i] == null)
                    {
                        imageArray[i] = new RawDataItem[256];
                    }

                    imageArray[i][colorValueIndex] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)200, greenValue = (byte)colorValueIndex, blueValue = (byte)100 };
                }
            }
            return imageArray;
        }

        public RawDataItem[][] CreateColorImageArray2(byte alphaValue)
        {
            var rgbValues = GetRGBValues();
            var imageArray = new RawDataItem[10][];

            for (var colorValueIndex = 0; colorValueIndex < rgbValues.Count; colorValueIndex++)
            {
                var rgb = rgbValues[colorValueIndex];
                for (var i = 0; i < 10; i++)
                {
                    if (imageArray[i] == null)
                    {
                        imageArray[i] = new RawDataItem[rgbValues.Count];
                    }

                    imageArray[i][colorValueIndex] = new RawDataItem() { alphaValue = alphaValue, redValue = (byte)rgb.Item1, greenValue = (byte)rgb.Item2, blueValue = (byte)rgb.Item3 };
                }
            }
            return imageArray;
        }

        public T[][] FlipArrayHorizontally<T>(T[][] array)
        {
            if (array == null || !array.Any())
            {
                return array;
            }
            var resultArray = new List<T[]>();
            var row = new List<T>();

            for (var firstIndex = 0; firstIndex < array.Length; firstIndex++)
            {
                var currentRow = array[firstIndex].Reverse().ToArray();
                resultArray.Add(currentRow);
            }
            return resultArray.ToArray();
        }

        public T[][] FlipArrayVertically<T>(T[][] array)
        {
            if (array == null || !array.Any())
            {
                return array;
            }
            var resultArray = new List<T[]>();
            var row = new List<T>();

            for (var firstIndex = array.Length - 1; firstIndex >= 0; firstIndex--)
            {
                var currentRow = array[firstIndex];
                resultArray.Add(currentRow);
            }
            return resultArray.ToArray();
        }

        public T[][] FlipArrayHorizontallyAndVertically<T>(T[][] array)
        {
            if (array == null || !array.Any())
            {
                return array;
            }
            var resultArray = new List<T[]>();
            var row = new List<T>();

            for (var firstIndex = array.Length - 1; firstIndex >= 0; firstIndex--)
            {
                var currentRow = array[firstIndex].Reverse().ToArray();
                resultArray.Add(currentRow);
            }
            return resultArray.ToArray();
        }

        public T[][] RotateArrayLeft<T>(T[][] array)
        {
            if (array == null || !array.Any())
            {
                return array;
            }

            var resultArray = new T[array.First().Length][];
            var row = new List<T>();

            for (var firstIndex = resultArray.Length - 1; firstIndex >= 0; firstIndex--)
            {
                if (resultArray[firstIndex] == null)
                {
                    resultArray[firstIndex] = new T[array.Length];
                }

                for (var secondIndex = 0; secondIndex < array.Length; secondIndex++)
                {
                    resultArray[firstIndex][secondIndex] = array[secondIndex][firstIndex];
                }
            }
            return resultArray;
        }

        public T[][] CombineArrays<T>(T[][] array1, T[][] array2)
        {
            if (array1 == null || !array1.Any())
            {
                return array2;
            }
            if (array2 == null || !array2.Any())
            {
                return array1;
            }
            var resultArray = new List<T[]>();
            var row = new List<T>();

            for (var firstIndex = 0; firstIndex < array1.Length; firstIndex++)
            {
                var currentRow = array1[firstIndex];
                if (currentRow != null)
                {
                    resultArray.Add(currentRow.ToArray());
                }
            }

            for (var firstIndex = 0; firstIndex < array2.Length; firstIndex++)
            {
                var currentRow = array2[firstIndex];
                if (currentRow != null)
                {
                    resultArray.Add(currentRow.ToArray());
                }
            }
            return resultArray.ToArray();
        }
        public double GetHue(double r, double g, double b)
        {
            var R = r / 255;
            var B = b / 255;
            var G = g / 255;

            var RGB = new[] { R, G, B };

            var m = RGB.Min();
            var M = RGB.Max();
            var c = M - m;

            if (M == R)
            {
                return ((G - B) / c) % 6;
            }


            if (M == G)
            {
                return ((B - R) / c) + 2;
            }


            if (M == B)
            {
                return ((R - G) / c) + 4;
            }

            return 0;
        }

        public double GetHue1(int r, int g, int b)
        {
            var cos = Math.Sqrt(((((r - b) + (r - g)) / 2) / (((r - g) ^ 2) + ((r - b) * (g - b)))));
            var acos = Math.Acos(cos);

            return acos;
        }

        public Tuple<int, int, int> GetRGB(double h, double s, double l)
        {
            var c = (1 - Math.Abs((2 * l) - 1)) * s;
            var h1 = h / 60;

            var x = c * (1 - Math.Abs((h1 % 2) - 1));

            var r1g1b1 = new double[3];

            if (0 <= h1 && 1 >= h1)
            {
                r1g1b1[0] = c;
                r1g1b1[1] = x;
                r1g1b1[2] = 0;
            }

            else if (1 <= h1 && 2 >= h1)
            {
                r1g1b1[0] = x;
                r1g1b1[1] = c;
                r1g1b1[2] = 0;
            }

            else if (2 <= h1 && 3 >= h1)
            {
                r1g1b1[0] = 0;
                r1g1b1[1] = c;
                r1g1b1[2] = x;
            }

            else if (3 <= h1 && 4 >= h1)
            {
                r1g1b1[0] = 0;
                r1g1b1[1] = x;
                r1g1b1[2] = c;
            }

            else if (4 <= h1 && 5 >= h1)
            {
                r1g1b1[0] = x;
                r1g1b1[1] = 0;
                r1g1b1[2] = c;
            }

            else if (5 <= h1 && 6 > h1)
            {
                r1g1b1[0] = c;
                r1g1b1[1] = 0;
                r1g1b1[2] = x;
            }
            else
            {
                r1g1b1[0] = 0;
                r1g1b1[1] = 0;
                r1g1b1[2] = 0;
            }
            var m = l - (0.5 * c);



            var r = (int)Math.Floor((r1g1b1[0] + m) * 255);
            var g = (int)Math.Floor((r1g1b1[1] + m) * 255);
            var b = (int)Math.Floor((r1g1b1[2] + m) * 255);

            if (misMatchingItems.Split(new[] { ";" }, StringSplitOptions.RemoveEmptyEntries).Any(i => (int.Parse(i.Split(new[] { "," }, StringSplitOptions.RemoveEmptyEntries)[0]) == this.i) && (int.Parse(i.Split(new[] { "," }, StringSplitOptions.RemoveEmptyEntries)[1]) == this.j)))
            {
                var misMatchingItemData = new ItemData(this.i, this.j, h, s, l, c, h1, x, m, r, g, b);
                misMatchingItemsData.Add(misMatchingItemData);
            }

            return new Tuple<int, int, int>( r, g, b);
        }

        public List<Tuple<int, int, int>> GetRGBValues()
        {
            var l = 0.5;
            var s = 1;
            var rgbs = Enumerable.Range(0, 360).Select(i => GetRGB((double)i, s, l));

            return rgbs.ToList();
        }

        private static List<ItemData> misMatchingItemsData = new List<ItemData>();
        private string misMatchingItems = "218,2;208,241;202,244;186,2;178,238;170,2;160,241;154,2;136,241;136,5;130,238;122,2;116,235;107,238;101,241;80,235;53,241;51,2;44,235;29,241;19,2;11,238;5,241";
        private int i = 0;
        private int j = 0;

        public RawDataItem[][] GetHueColors(double hue)
        {
            var hueColors = new RawDataItem[239][];

            for (var i = 0; i < 239; i++)
            {
                this.i = 238-i;
                for (var j = 0; j < 360; j++)
                {
                    this.j = 359- j;
                    if (hueColors[238 - i] == null)
                    {
                        hueColors[238 - i] = new RawDataItem[360];
                    }
                    var hueData = GetRGB(hue, ((double)j) / 360, ((double)i) / 239);
                    hueColors[238 - i][359 - j] = new RawDataItem() { alphaValue = 255, redValue = (byte)hueData.Item1, greenValue = (byte)hueData.Item2, blueValue = (byte)hueData.Item3 };
                }
            }

            var misMatchingItemsDataContent = JsonConvert.SerializeObject(misMatchingItemsData.Select(i => new {i.i, i.j, h = i.h, s = i.s, l = i.l, c = i.c, h1 = i.h1, x = i.x, m = i.m, i.r, i.g, i.b }).ToArray());

            System.IO.File.WriteAllText(@"C:\Temp\misMatchingItemsData.txt", misMatchingItemsDataContent);

            return hueColors;
        }

        public RawDataItem[][] GetX11ColorsImageData()
        {
            var colors = new Color[]{  new Color(255,192,203),
                            new Color(255,182,193),
                            new Color(255,105,180),
                            new Color(255,20,147),
                            new Color(219,112,147),
                            new Color(199,21,133),
                            new Color(255,160,122),
                            new Color(250,128,114),
                            new Color(233,150,122),
                            new Color(240,128,128),
                            new Color(205,92,92),
                            new Color(220,20,60),
                            new Color(178,34,34),
                            new Color(139,0,0),
                            new Color(255,0,0),
                            new Color(255,69,0),
                            new Color(255,99,71),
                            new Color(255,127,80),
                            new Color(255,140,0),
                            new Color(255,165,0),
                            new Color(255,255,0),
                            new Color(255,255,224),
                            new Color(255,250,205),
                            new Color(250,250,210),
                            new Color(255,239,213),
                            new Color(255,228,181),
                            new Color(255,218,185),
                            new Color(238,232,170),
                            new Color(240,230,140),
                            new Color(189,183,107),
                            new Color(255,215,0),
                            new Color(255,248,220),
                            new Color(255,235,205),
                            new Color(255,228,196),
                            new Color(255,222,173),
                            new Color(245,222,179),
                            new Color(222,184,135),
                            new Color(210,180,140),
                            new Color(188,143,143),
                            new Color(244,164,96),
                            new Color(218,165,32),
                            new Color(184,134,11),
                            new Color(205,133,63),
                            new Color(210,105,30),
                            new Color(139,69,19),
                            new Color(160,82,45),
                            new Color(165,42,42),
                            new Color(128,0,0),
                            new Color(85,107,47),
                            new Color(128,128,0),
                            new Color(107,142,35),
                            new Color(154,205,50),
                            new Color(50,205,50),
                            new Color(0,255,0),
                            new Color(124,252,0),
                            new Color(127,255,0),
                            new Color(173,255,47),
                            new Color(0,255,127),
                            new Color(0,250,154),
                            new Color(144,238,144),
                            new Color(152,251,152),
                            new Color(143,188,143),
                            new Color(102,205,170),
                            new Color(60,179,113),
                            new Color(46,139,87),
                            new Color(34,139,34),
                            new Color(0,128,0),
                            new Color(0,100,0),
                            new Color(0,255,255),
                            new Color(0,255,255),
                            new Color(224,255,255),
                            new Color(175,238,238),
                            new Color(127,255,212),
                            new Color(64,224,208),
                            new Color(72,209,204),
                            new Color(0,206,209),
                            new Color(32,178,170),
                            new Color(95,158,160),
                            new Color(0,139,139),
                            new Color(0,128,128),
                            new Color(176,196,222),
                            new Color(176,224,230),
                            new Color(173,216,230),
                            new Color(135,206,235),
                            new Color(135,206,250),
                            new Color(0,191,255),
                            new Color(30,144,255),
                            new Color(100,149,237),
                            new Color(70,130,180),
                            new Color(65,105,225),
                            new Color(0,0,255),
                            new Color(0,0,205),
                            new Color(0,0,139),
                            new Color(0,0,128),
                            new Color(25,25,112),
                            new Color(230,230,250),
                            new Color(216,191,216),
                            new Color(221,160,221),
                            new Color(238,130,238),
                            new Color(218,112,214),
                            new Color(255,0,255),
                            new Color(255,0,255),
                            new Color(186,85,211),
                            new Color(147,112,219),
                            new Color(138,43,226),
                            new Color(148,0,211),
                            new Color(153,50,204),
                            new Color(139,0,139),
                            new Color(128,0,128),
                            new Color(75,0,130),
                            new Color(72,61,139),
                            new Color(106,90,205),
                            new Color(123,104,238),
                            new Color(255,255,255),
                            new Color(255,250,250),
                            new Color(240,255,240),
                            new Color(245,255,250),
                            new Color(240,255,255),
                            new Color(240,248,255),
                            new Color(248,248,255),
                            new Color(245,245,245),
                            new Color(255,245,238),
                            new Color(245,245,220),
                            new Color(253,245,230),
                            new Color(255,250,240),
                            new Color(255,255,240),
                            new Color(250,235,215),
                            new Color(250,240,230),
                            new Color(255,240,245),
                            new Color(255,228,225),
                            new Color(220,220,220),
                            new Color(211,211,211),
                            new Color(192,192,192),
                            new Color(169,169,169),
                            new Color(128,128,128),
                            new Color(105,105,105),
                            new Color(119,136,153),
                            new Color(112,128,144),
                            new Color(47,79,79),
                            new Color(0,0,0)};

            var colorsData = new List<List<RawDataItem>>();

            for (var rowIndex = 0; rowIndex < 200; rowIndex++)
            {
                colorsData.Add(new List<RawDataItem>());
                foreach (var color in colors)
                {
                    for (var columnIndex = 0; columnIndex < 20; columnIndex++)
                    {
                        colorsData[rowIndex].Add(new RawDataItem() { alphaValue = 255, redValue = color.redValue, blueValue = color.blueValue, greenValue = color.greenValue });
                    }
                    colorsData[rowIndex].Add(new RawDataItem() { alphaValue = 255, redValue = 255, blueValue = 255, greenValue = 255 });
                }
            }

            return colorsData.Select(i=>i.ToArray()).ToArray();
        }
    }

    public class ItemData
    {
        public ItemData(double i, double j, double h, double s, double l, double c, double h1, double x, double m, double r, double g, double b)
        {
            this.i = i; this.j = j; this.h = h; this.s = s; this.l = l; this.c = c; this.h1 = h1; this.x = x; this.m = m; this.r = r; this.g = g; this.b = b;
        }
        public double i { get; set; }
        public double j { get; set; }
        public double h { get; set; }
        public double s { get; set; }
        public double l { get; set; }
        public double c { get; set; }
        public double h1 { get; set; }
        public double x { get; set; }
        public double m { get; set; }
        public double r { get; set; }
        public double g { get; set; }
        public double b { get; set; }
    }
    #endregion

    #region PNG Converter


    #endregion
}
