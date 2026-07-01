using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using System.IO;
using Newtonsoft.Json;
using System.IO.Compression;
using ComponentAce.Compression.Libs.zlib;

namespace DrawingView.Controllers
{
    public class ZLibController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public JsonResult CompressData(string unCompressedData, string alreadyCompressedData)
        {
            byte[] compressedData = null;
            var alreadyCompressedDataBytes = JsonConvert.DeserializeObject<byte[]>(alreadyCompressedData);
            var unCompressedDataBytes = JsonConvert.DeserializeObject<byte[]>(unCompressedData);
            using (var inStream = new MemoryStream(unCompressedDataBytes))
            {
                using (var outStream = new MemoryStream())
                {
                    try
                    {
                        var deflateStream = new ZOutputStream(outStream, zlibConst.Z_DEFAULT_COMPRESSION);
                        deflateStream.Write(unCompressedDataBytes,0, unCompressedDataBytes.Length);
                        deflateStream.Close();
                        compressedData = outStream.ToArray();
                    }
                    finally
                    {
                        outStream.Close();
                        inStream.Close();
                    }
                }
            }

            for (var i = 0; i < compressedData.Length; i++)
            {
                if (compressedData[i] != alreadyCompressedDataBytes[i])
                {

                }
            }

            var resultDataArray = compressedData.Select(b => (int)b).ToArray();
            return Json(new { resultData = resultDataArray });
        }

        [HttpPost]
        public JsonResult GetTestJsonData()
        {
            var dataArray = GetTestData().Select(b => (int)b).ToArray();
            return Json(new { testData = dataArray });
        }

        [HttpPost]
        public JsonResult GetDeflateLoopDataJson()
        {
            LoopDataItem[][] loopData = null;
            if (System.IO.File.Exists(@"C:\Temp\deflateLoopData.txt"))
            {
                var deflateLoopData = System.IO.File.ReadAllText(@"C:\Temp\deflateLoopData.txt");
                if (!string.IsNullOrEmpty(deflateLoopData))
                {
                    loopData = JsonConvert.DeserializeObject<LoopDataItem[][]>(deflateLoopData);
                }
            }
            return Json(new { deflateLoopDataJson = loopData });
        }

        private byte[] GetTestData()
        {
            var testData = System.IO.File.ReadAllBytes(@"C:\Temp\unCompressedData.txt");
            return testData;
        }
    }
}