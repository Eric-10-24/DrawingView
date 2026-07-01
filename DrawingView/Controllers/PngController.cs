using System.Drawing;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Runtime.InteropServices;
using DrawingView.Models;

namespace DrawingView.Controllers
{
    public class PngController : Controller
    {
        private static Guid FolderDownloads = new Guid("374DE290-123F-4565-9164-39C4925E467B");

        [DllImport("shell32.dll", CharSet = CharSet.Auto)]
        private static extern int SHGetKnownFolderPath(ref Guid id, int flags, IntPtr token, out IntPtr path);

        public static string GetDownloadsFolderPath()
        {
            if (Environment.OSVersion.Version.Major < 6) throw new NotSupportedException();

            IntPtr pathPtr = IntPtr.Zero;

            try
            {
                SHGetKnownFolderPath(ref FolderDownloads, 0, IntPtr.Zero, out pathPtr);
                return Marshal.PtrToStringUni(pathPtr);
            }
            finally
            {
                Marshal.FreeCoTaskMem(pathPtr);
            }
        }
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public JsonResult CompareImageData(string imageData, int type)
        {
            if(type == 1)
            {
                CompareHueColorsRawData(imageData);
            }

            if (type == 2)
            {
                CompareCompressedData(imageData);
            }

            if (type == 3)
            {
                CompareInterlacedData(imageData);
            }

            if (type == 4)
            {
                CompareSerializedScanLinesData(imageData);
            }
            return Json(new { resultData = "" });
        }

        [HttpPost]
        public JsonResult GetImageData(string imageContentData, string filename)
        {
            if(string.IsNullOrEmpty(imageContentData) ||string.IsNullOrEmpty(filename))
            {
                return Json(new { resultData = "", result="invalid image." });
            }
            ConverterDataItem[][] imageData = null;

            try
            {
                var imageContentDataBytes = Convert.FromBase64String(imageContentData);
                imageData = ImageDataConverter.GetImageData(imageContentDataBytes, filename);
            }
            catch(Exception ex)
            {
                return Json(new { resultData = "", result = "invalid image." });
            }

            return Json(new { resultData = imageData });
        }

        [HttpPost]
        public FileResult DownloadImage([FromForm] string imageData, [FromForm] string fileName )
        {
            return File(Convert.FromBase64String(imageData), "image/png", fileName);
        }


        private bool CompareHueColorsRawData(string imageData)
        {
            var imageRawData = JsonConvert.DeserializeObject<RawDataItem[][]>(imageData);
            var colorsImage = new PngImage();
            var imageRawDataLocal = colorsImage.GetHueColors(200);
            var itemsWithDiffernces = new List<Tuple<int, int>>();

            var rawDataSimilar = true;

            if(imageRawDataLocal.Length!= imageRawData.Length)
            {
                return false;
            }

            for(var rowIndex = imageRawData.Length-1; rowIndex>=0; rowIndex--)
            {
                var row = imageRawData[rowIndex];
                var rowLocal = imageRawDataLocal[rowIndex];

                if(row.Length!= rowLocal.Length)
                {
                    return false;
                }
                for(var columnIndex= row.Length-1; columnIndex>=0; columnIndex--)
                {
                    if((row[columnIndex].alphaValue!= rowLocal[columnIndex].alphaValue) || (row[columnIndex].redValue != rowLocal[columnIndex].redValue) || (row[columnIndex].greenValue != rowLocal[columnIndex].greenValue) || (row[columnIndex].blueValue != rowLocal[columnIndex].blueValue))
                    {
                        return false;
                    }
                }
            }

            var itemswithDifferencesString = string.Join(";", itemsWithDiffernces.Select(i => string.Format("{0},{1}", i.Item1, i.Item2)));

            return rawDataSimilar;
        }

        private bool CompareCompressedData(string imageData)
        {
            var imageByteData = JsonConvert.DeserializeObject<byte[]>(imageData);
            var colorsImage = new PngImage();
            var pngEncoder = new PngEncoder();
            var imageRawDataLocal = colorsImage.GetHueColors(200);
            var imageDataLocal = pngEncoder.compressPngImage(new RawData() { referenceImage = imageRawDataLocal },239,360);

            var itemsWithDiffernces = new List<Tuple<int, int>>();

            var dataSimilar = true;

            if (imageDataLocal.Length != imageByteData.Length)
            {
                return false;
            }

            for(var i=0; i< imageDataLocal.Length; i++)
            {
                if(imageDataLocal[i]!= imageByteData[i])
                {
                    return false;
                }
            }

            return dataSimilar;
        }

        private bool CompareInterlacedData(string imageData)
        {
            var imageByteData = JsonConvert.DeserializeObject<RawDataItem[][][]>(imageData);
            var colorsImage = new PngImage();
            var pngEncoder = new PngEncoder();
            var imageRawDataLocal = colorsImage.GetHueColors(200);
            var imageDataLocal = pngEncoder.pngImageTransformation.performPassExtraction (imageRawDataLocal);

            var itemsWithDiffernces = new List<Tuple<int, int>>();

            var dataSimilar = true;

            if (imageDataLocal.Length != imageByteData.Length)
            {
                return false;
            }

            for (var i = 0; i < imageDataLocal.Length; i++)
            {
                var interLace = imageByteData[i];
                var interLaceLocal = imageDataLocal[i];
                if(interLace.Length!= interLaceLocal.Length)
                {
                    return false;
                }

                for(var j=0; j<interLace.Length; j++)
                {
                    var scanLine = interLace[j];
                    var scanLineLocal = interLaceLocal[j];

                    if(scanLine.Length!=scanLineLocal.Length)
                    {
                        return false;
                    }

                    for(var k = 0; k<scanLine.Length; k++)
                    {
                        if(scanLine[k].alphaValue!= scanLineLocal[k].alphaValue || scanLine[k].redValue != scanLineLocal[k].redValue || scanLine[k].greenValue != scanLineLocal[k].greenValue || scanLine[k].blueValue != scanLineLocal[k].blueValue)
                        {
                            return false;
                        }
                    }
                }

            }

            return dataSimilar;
        }

        private bool CompareSerializedScanLinesData(string imageData)
        {
            var imageByteData = JsonConvert.DeserializeObject<byte[][][]>(imageData);
            var colorsImage = new PngImage();
            var pngEncoder = new PngEncoder();
            var imageRawDataLocal = colorsImage.GetHueColors(200);
            var imageDataLocal = pngEncoder.pngImageTransformation.serializeScanLines( pngEncoder.pngImageTransformation.performPassExtraction(imageRawDataLocal));


            var itemsWithDiffernces = new List<Tuple<int, int>>();

            var dataSimilar = true;

            if (imageDataLocal.Length != imageByteData.Length)
            {
                return false;
            }

            for (var i = 0; i < imageDataLocal.Length; i++)
            {
                var interLace = imageByteData[i];
                var interLaceLocal = imageDataLocal[i];
                if (interLace.Length != interLaceLocal.Length)
                {
                    return false;
                }

                for (var j = 0; j < interLace.Length; j++)
                {
                    var scanLine = interLace[j];
                    var scanLineLocal = interLaceLocal[j];

                    if (scanLine.Length != scanLineLocal.Length)
                    {
                        return false;
                    }

                    for (var k = 0; k < scanLine.Length; k++)
                    {
                        if (scanLine[k] != scanLineLocal[k] || scanLine[k] != scanLineLocal[k] || scanLine[k] != scanLineLocal[k] || scanLine[k] != scanLineLocal[k])
                        {
                            return false;
                        }
                    }
                }

            }

            return dataSimilar;
        }

    }
    public static class ImageDataConverter
    {
        private static readonly string[] AllowedImageFormats = new[] { ".jpeg", ".jpg", ".tiff", ".bmp", ".png", ".gif" };
        public static ConverterDataItem[][] GetImageData(byte[] imageContentData, string fileName)
        {
            var imageData = new List<ConverterDataItem[]>().ToArray();

            if (imageContentData != null && imageContentData.Any() && !string.IsNullOrEmpty(fileName) && Path.HasExtension(fileName) && AllowedImageFormats.Any(f => f.ToLower() == Path.GetExtension(fileName).ToLower()))
            {
                var imageDataList = new List<ConverterDataItem[]>();
                using (var stream = new MemoryStream(imageContentData))
                {
                    var image = new Bitmap(stream, true);

                    int x, y;


                    for (y = 0; y < image.Height; y++)
                    {
                        var imageDataListRow = new List<ConverterDataItem>();
                        for (x = 0; x < image.Width; x++)
                        {
                            var pixelColor = image.GetPixel(x, y);
                            imageDataListRow.Add(new ConverterDataItem(pixelColor.R, pixelColor.G, pixelColor.B, pixelColor.A));
                        }
                        imageDataList.Add(imageDataListRow.ToArray());
                    }
                    imageData = imageDataList.ToArray();
                }
            }

            return imageData;
        }
    }

    public class ConverterDataItem
    {
        public int R { get; private set; }
        public int G { get; private set; }
        public int B { get; private set; }
        public int A { get; private set; }

        public ConverterDataItem(int r, int g, int b, int a)
        {
            if (!IsValidByte(r) || !IsValidByte(g) || !IsValidByte(b) || !IsValidByte(a))
            {
                throw new ArgumentOutOfRangeException("One or more color value(s) is not a valid byte.");
            }

            R = r;
            G = g;
            B = b;
            A = a;
        }

        private bool IsValidByte(int c)
        {
            return c >= 0 && c <= 255;
        }
    }


}
