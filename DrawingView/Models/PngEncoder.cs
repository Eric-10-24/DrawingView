using ComponentAce.Compression.Libs.zlib;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DrawingView.Models
{
    public class ImageSize
    {
        public int height { get; set; }
        public int width { get; set; }
        public ImageSize(int height1, int width1)
        { this.height = height1; this.width = width1; }
        public bool isValid()
        {
            return !(this.height == 0 || this.width == 0);
        }
    }
    public class Color
    {
        public byte redValue { get; set; }
        public byte greenValue { get; set; }
        public byte blueValue { get; set; }
        public byte alphaValue { get; set; }
        public Color(byte redValue1, byte greenValue1, byte blueValue1, byte alphaValue1 = 255)
        {
            this.redValue = redValue1;
            this.greenValue = greenValue1;
            this.blueValue = blueValue1;
            this.alphaValue = alphaValue1;
        }
        public bool isValid()
        {
            return true;
        }
    }

    public class RawDataItem
    {
        public byte redValue { get; set; }
        public byte greenValue { get; set; }
        public byte blueValue { get; set; }
        public byte alphaValue { get; set; }
    }

    public class RawData
    {
        public RawDataItem[][] referenceImage { get; set; }
    }
    public class RawDataTransformation
    {
        public Color backgroundColor { get; set; }
        public ImageSize imageSize { get; set; }
        public RawDataTransformation(Color backgroundColor1, ImageSize imageSize1)
        { this.backgroundColor = backgroundColor1; this.imageSize = imageSize1; }
        public RawDataItem[][] transformRawData(RawData rawData, bool transformToTrueColor)
        {
            RawDataItem[][] imageArray;
            if (this.backgroundColor.isValid() && this.imageSize.isValid() && rawData.referenceImage!=null)
            {
                if (transformToTrueColor)
                {

                    imageArray = rawData.referenceImage;
                    return imageArray;
                }
            }
            return null;
        }
    }
    public class PngImageTransformation
    {
        public RawDataItem[][][] performPassExtraction(RawDataItem[][] imageData)
        {
            var passesLookUpArray =new[] { new[] { 1, 6, 4, 6, 2, 6, 4, 6 }, new[]{7, 7, 7, 7, 7, 7, 7, 7 },
            new[]{5, 6, 5, 6, 5, 6, 5, 6 }, new[]{7, 7, 7, 7, 7, 7, 7, 7 },
            new[]{3, 6, 4, 6, 3, 6, 4, 6 }, new[]{7, 7, 7, 7, 7, 7, 7, 7 },
            new[]{5, 6, 5, 6, 5, 6, 5, 6 }, new[]{7, 7, 7, 7, 7, 7, 7, 7 } };
            var interlaces = new List<List<RawDataItem[]>>() { new List<RawDataItem[]>(), new List<RawDataItem[]>(), new List<RawDataItem[]>(), new List<RawDataItem[]>(), new List<RawDataItem[]>(), new List<RawDataItem[]>(), new List<RawDataItem[]>() };
            for (var scanLineIndex = 0; scanLineIndex < imageData.Length; scanLineIndex++)
            {
                var scanLine = imageData[scanLineIndex];
                var resultScanLines = new List<List<RawDataItem>>() { new List<RawDataItem>(), new List<RawDataItem>(), new List<RawDataItem>(), new List<RawDataItem>(), new List<RawDataItem>(), new List<RawDataItem>(), new List<RawDataItem>() }; ;
                for (var scanLineColumnIndex = 0; scanLineColumnIndex < scanLine.Length; scanLineColumnIndex++)
                {
                    var passesLookUpArrayRow = (scanLineIndex % 8);
                    var passesLookUpArrayColumn = (scanLineColumnIndex % 8);
                    var pass = passesLookUpArray[passesLookUpArrayRow][passesLookUpArrayColumn];
                    var dataItem = scanLine[scanLineColumnIndex];
                    resultScanLines[pass - 1].Add(dataItem);
                }
                for (var resultScanLinesIndex = 0; resultScanLinesIndex < resultScanLines.Count; resultScanLinesIndex++)
                {
                    if (resultScanLines[resultScanLinesIndex].Count > 0)
                    {
                        interlaces[resultScanLinesIndex].Add(resultScanLines[resultScanLinesIndex].ToArray());
                    }
                }
            }
            return interlaces.Select(i=> i.ToArray()).ToArray();
        }
        public byte[][][] serializeScanLines(RawDataItem[][][] imageData)
        {
            var pngImageTrueColorDataInterlacesBytes = new List<List<List<byte>>>();
            for (var interLaceIndex = 0; interLaceIndex < imageData.Length; interLaceIndex++)
            {
                var interLace = imageData[interLaceIndex];
                var resultingInterLace = new List<List<byte>>();
                for (var interLaceRowIndex = 0; interLaceRowIndex < interLace.Length; interLaceRowIndex++)
                {
                    var interLaceScanLine = interLace[interLaceRowIndex];
                    var resultingInterLaceScanLine = new List<byte>();
                    for (var interLaceColumnIndex = 0; interLaceColumnIndex < interLaceScanLine.Length; interLaceColumnIndex++)
                    {
                        var dataItem = interLaceScanLine[interLaceColumnIndex];
                        resultingInterLaceScanLine.Add((dataItem).redValue);
                        resultingInterLaceScanLine.Add((dataItem).greenValue);
                        resultingInterLaceScanLine.Add((dataItem).blueValue);
                        resultingInterLaceScanLine.Add((dataItem).alphaValue);
                    }
                    resultingInterLace.Add(resultingInterLaceScanLine);
                }
                pngImageTrueColorDataInterlacesBytes.Add(resultingInterLace);
            }
            return pngImageTrueColorDataInterlacesBytes.Select(i=> i.Select(i1=> i1.ToArray()).ToArray()).ToArray();
        }
        public byte[] filterScanLines(byte[][][] imageData)
        {
            var filteredData = new List<byte>();
            for (var interLaceIndex = 0; interLaceIndex < imageData.Length; interLaceIndex++)
            {
                var interLace = imageData[interLaceIndex];
                for (var interLaceRowIndex = 0; interLaceRowIndex < interLace.Length; interLaceRowIndex++)
                {
                    filteredData.AddRange(this.filterScanLine(interLace, interLaceRowIndex));
                }
            }
            return filteredData.ToArray();
        }
        public byte[] filterScanLine(byte[][] imageData, int currentLineIndex)
        {
            var scanLine = imageData[currentLineIndex];
            var priorScanLine = new List<byte>();
            //{
            if (currentLineIndex == 0)
            {
                priorScanLine = scanLine.Select(i=> (byte)0).ToList();
            }
            else
            {
                priorScanLine.AddRange(imageData[currentLineIndex - 1]);
            }
            var resultingScanLine = new List<int>();
            var resultingScanLineSub = new List<int>();
            var resultingScanLineUp = new List<int>();
            var resultingScanLineAverage = new List<int>();
            var resultingScanLinePaeth = new List<int>();
            var bytesPerPixel = 4;
            for (var scanLineIndex = 0; scanLineIndex < scanLine.Length; scanLineIndex++)
            {
                byte x, a, b, c;
                x = scanLine[scanLineIndex];
                b = priorScanLine[scanLineIndex];
                if (scanLineIndex < bytesPerPixel)
                {
                    a = 0;
                    c = 0;
                }
                else
                {
                    a = scanLine[scanLineIndex - bytesPerPixel];
                    c = priorScanLine[scanLineIndex - bytesPerPixel];
                }
                resultingScanLineSub.Add(x - a);
                resultingScanLineUp.Add(x - b);
                resultingScanLineAverage.Add(x - (int)Math.Floor((decimal)((a + b) / 2)));
                resultingScanLinePaeth.Add(x - this.paethPredictor(a, b, c));
            }
            int scanLineSum = 0, resultingScanLineSubSum = 0, resultingScanLineUpSum = 0, resultingScanLineAverageSum = 0, resultingScanLinePaethSum = 0;
            bool selectSub = false, selectUp = false, selectAverage = false, selectPaeth = false;
            for (var index = 0; index < scanLine.Length; index++)
            {
                scanLineSum += Math.Abs(scanLine[index]);
                resultingScanLineSubSum += Math.Abs(resultingScanLineSub[index]);
                if (selectSub && resultingScanLineSub[index] < 0)
                {
                    selectSub = false;
                }
                resultingScanLineUpSum += Math.Abs(resultingScanLineUp[index]);
                if (selectUp && resultingScanLineUp[index] < 0)
                {
                    selectUp = false;
                }
                resultingScanLineAverageSum += Math.Abs(resultingScanLineAverage[index]);
                if (selectAverage && resultingScanLineAverage[index] < 0)
                {
                    selectAverage = false;
                }
                resultingScanLinePaethSum += Math.Abs(resultingScanLinePaeth[index]);
                ;
                if (selectPaeth && resultingScanLinePaeth[index] < 0)
                {
                    selectPaeth = false;
                }
            }
            var minSum = (new[] { scanLineSum, resultingScanLineSubSum, resultingScanLineUpSum, resultingScanLineAverageSum, resultingScanLinePaethSum }).Min(i=>i);
            if (selectPaeth && resultingScanLinePaethSum == minSum)
            {
                return (new byte[] { 4}).Concat( resultingScanLinePaeth.Select(i=>(byte) i).ToArray()).ToArray();
            }
            if (selectAverage && resultingScanLineAverageSum == minSum)
            {
                return (new byte[] { 3 }).Concat(resultingScanLineAverage.Select(i => (byte)i).ToArray()).ToArray();
            }
            if (selectUp && resultingScanLineUpSum == minSum)
            {
                return (new byte[] { 2 }).Concat(resultingScanLineUp.Select(i => (byte)i).ToArray()).ToArray();
            }
            if (selectSub && resultingScanLineSubSum == minSum)
            {
                return (new byte[] { 1 }).Concat(resultingScanLineSub.Select(i => (byte)i).ToArray()).ToArray();
            }
            else
            {
                return (new byte[] { 0 }).Concat(scanLine.Select(i => i).ToArray()).ToArray();
            }
        }
        public int paethPredictor(int a, int b, int c)
        {
            var p = a + b - c;
            var pa = Math.Abs(p - a);
            var pb = Math.Abs(p - b);
            var pc = Math.Abs(p - c);
            if (pa <= pb && pa <= pc)
            {
                return a;
            }
            if (pb <= pc)
            {
                return b;
            }
            else
            {
                return c;
            }
        }
        public byte[] compressScanLines(byte[] imageData)
        {
            var localCompressedData = this.compressData(imageData);
            return localCompressedData;
        }

        public byte[] compressData(byte[] unCompressedData)
        {
            byte[] compressedData;
                using (var outStream = new MemoryStream())
            {
                try
                {
                    var deflateStream = new ZOutputStream(outStream, zlibConst.Z_BEST_SPEED);
                    deflateStream.Write(unCompressedData, 0, unCompressedData.Length);
                    deflateStream.Close();
                    compressedData = outStream.ToArray();
                }
                finally
                {
                    outStream.Close();
                }
            }
            return compressedData;
        }

        public byte[] transformToCompressedPngImageData(RawDataItem[][] imageData)
        {
            var pngImageTrueColorDataInterlaces = this.performPassExtraction(imageData);
            var pngImageTrueColorDataInterlacesBytes = this.serializeScanLines(pngImageTrueColorDataInterlaces);
            var filteredPngImageTrueColorDataInterlacesBytes = this.filterScanLines(pngImageTrueColorDataInterlacesBytes);
            var pngImageTransformedData = this.compressScanLines(filteredPngImageTrueColorDataInterlacesBytes);
            return pngImageTransformedData;
        }
    
    }

    public class Chunk
    {
         public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public CRC32Calculation cRC32Calculation { get; set; }
        public virtual byte[] GetChunkData(byte[]  imageData)
        {
            return null;
        }
    
        public byte[] convertIntegerToByteArray(uint numberValue)
        {
            if (numberValue < 0)
            {
                throw new Exception( "Value to convert must be greater than 0");
            }
            var result = new List<byte>();
            if (numberValue <= 255)
            {
                result.Add((byte)numberValue);
                return result.ToArray();
            }
            var currentNumberValue = numberValue;
            while (currentNumberValue > 0)
            {
                var currentValue = (currentNumberValue & 255);
                result.Add((byte)currentValue);
                currentNumberValue = (currentNumberValue - currentValue) / 256;
            }
            return result.ToArray().Reverse().ToArray();
        }
    
        public byte[] getCRC32ByteArrayValue(byte[] dataArray)
        {
            var crc32 = this.cRC32Calculation.GetCRC32Value(dataArray);
            var crc32Array = this.convertIntegerToByteArray(crc32);
            if (crc32Array.Length > 4)
            {
                throw new Exception("crc32 value must be four bytes");
            }
            if (crc32Array.Length < 4)
            {
                return this.convertToLargerBytesArraylength(crc32Array, 4);
            }
            return crc32Array;
        }
    
        public byte[] convertToLargerBytesArraylength(byte[] dataArray, int newByteArrayLength)
        {
            var missingBytesCount = newByteArrayLength - dataArray.Length;
            var newArray = new List<byte>();
            if (missingBytesCount > 0)
            {
                for (var i = 0; i < missingBytesCount; i++)
                {
                    newArray.Add(0);
                }
            }
            newArray.AddRange(dataArray);
            return newArray.ToArray();
        }

        public Chunk()
        { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; this.cRC32Calculation = new CRC32Calculation(); }
    
    }
    public class CRC32Calculation
    {
        public uint[] CRC32LookUpTable { get; set; }
        public CRC32Calculation()
        { this.PopulateCRC32LookUpTable(); }
    
        public void PopulateCRC32LookUpTable()
        {
            var CRC32LookUpList = new List<uint>();
            uint c;
            for (var n = 0; n < 256; n++)
            {
                c = (uint)n;
                for (var k = 0; k < 8; k++)
                {
                    if (((c & 1) >> 0)!=0)
                    {
                        c = (3988292384 ^ (c >> 1)) >> 0;
                    }
                    else
                    {
                        c = c >> 1;
                    }
                }
                CRC32LookUpList.Add(c);
            }
            CRC32LookUpTable = CRC32LookUpList.ToArray();
        }
    
        public uint GetCRC32Value(byte[] blockData)
        {
            uint c = 4294967295;
            for (var n = 0; n < blockData.Length; n++)
            {
                c = (this.CRC32LookUpTable[(int)((c ^ blockData[n]) & 255)] ^ (c >> 8));
            }
            return (c ^ 4294967295);
        }
    
    }
    public class PngImageChunksDataBuilder
    {
        public byte[] PngSignature { get; set; }
        public int ImageHeight { get; set; }
        public int ImageWidth { get; set; }
        public PngImageChunksDataBuilder(int imageHeight, int imageWidth)
        {
            this.PngSignature = new byte[] { 137, 80, 78, 71, 13, 10, 26, 10 };
            this.ImageHeight = imageHeight;
            this.ImageWidth = imageWidth;
        }
    
        public byte[] buildChunksData(byte[] imageData)
        {
            var chunks = this.GetPngImageChunks().OrderBy(c=>c.ChunkDataOrder).ToArray();
            var chunksData = this.PngSignature;
            for (var index = 0; index < chunks.Length; index++)
            {
                var chunk = chunks[index];
                var chunkData = chunk.GetChunkData(imageData);
                chunksData = chunksData.Concat(chunkData).ToArray();
            }
            return chunksData;
        }
    
        public Chunk[] GetPngImageChunks()
        {
            return new Chunk[] {
                new IHDRChunk(this.ImageHeight, this.ImageWidth),
                new IDATChunk(),
                new IENDChunk()
            };
        }
    
    }
    public class IHDRChunk: Chunk
    {
        public byte BitDepth { get; set; }

        public byte ColourType { get; set; }
        public byte FilterMethod { get; set; }
        public byte CompressionMethod { get; set; }
        public byte InterLaceMethod { get; set; }
        public int ImageHeight { get; set; }
        public int ImageWidth { get; set; }

        public IHDRChunk(int imageHeight, int imageWidth): base() {
            this.BitDepth = 8;
            this.ColourType = 6;
            this.FilterMethod = 0;
            this.CompressionMethod = 0;
            this.InterLaceMethod = 1;
            this.ImageHeight = imageHeight;
            this.ImageWidth = imageWidth;
            this.ChunkDataOrder = 1;
            this.EncodeChunk = true;
            this.DecodeChunk = true;
        }
        public override byte[] GetChunkData(byte[] imageData) {
            if (this.ImageHeight == 0 || this.ImageWidth == 0)
            {
                throw new Exception( "Image Height and Image Width must be greater than 0");
            }
            else
            {
                var chunkType = new byte[] { 73, 72, 68, 82 };
                var imageHeightArray = this.convertToLargerBytesArraylength(this.convertIntegerToByteArray((uint)this.ImageHeight), 4);
                var imageWidthArray = this.convertToLargerBytesArraylength(this.convertIntegerToByteArray((uint)this.ImageWidth), 4);
                var chunkData = imageWidthArray.Concat(imageHeightArray).Concat(new[] { this.BitDepth, this.ColourType, this.CompressionMethod, this.FilterMethod, this.InterLaceMethod }).ToArray();
                var chunkDataLengthArray = this.convertToLargerBytesArraylength(this.convertIntegerToByteArray((uint)chunkData.Count()), 4);
                var iHDRChunkCRC = this.getCRC32ByteArrayValue((chunkType.Concat(chunkData)).ToArray());
                return chunkDataLengthArray.Concat(chunkType).Concat(chunkData).Concat(iHDRChunkCRC).ToArray();
            }
        }
        
    }

    public class PLTEChunk : Chunk
    {
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        public PLTEChunk()
        { this.ChunkDataOrder = 3; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class IDATChunk : Chunk
    {
        public override byte[] GetChunkData(byte[] imageData)
        {
            var resultDataChunksData = new List<byte>();
            var splitData = this.splitChunkData(imageData);
            var chunkType = new byte[] { 73, 68, 65, 84 };
            for (var index = 0; index < splitData.Length; index++)
            {
                var chunkData = splitData[index];
                var chunkDataLengthArray = this.convertToLargerBytesArraylength(this.convertIntegerToByteArray((uint)chunkData.Length), 4);
                var iHDRChunkCRC = this.getCRC32ByteArrayValue(chunkType.Concat(chunkData).ToArray());
                resultDataChunksData.AddRange(chunkDataLengthArray.Concat(chunkType).Concat(chunkData).Concat(iHDRChunkCRC));
            }
            return resultDataChunksData.ToArray();
        }
        
        public byte[][] splitChunkData(byte[] imageData)
        {
            var maximumChunkDataLength = 4294967295;
            if (imageData.Length <= maximumChunkDataLength)
            {
                return (new List<byte[]>() { imageData }).ToArray();
            }
            var currentIndex = maximumChunkDataLength; var lastIndex = 0;
            var resultDataArray = new List<byte[]>(); //??
            while (lastIndex < imageData.Length)
            {
                throw new Exception("Maximum length exceeded");
            }
            return null;
        }

        public IDATChunk(): base() { this.ChunkDataOrder = 6; this.EncodeChunk = true; this.DecodeChunk = true; }
        
    }
    public class IENDChunk : Chunk
    {
    public override byte[] GetChunkData(byte[] imageData)
    {
        var chunkType = new byte[] { 73, 69, 78, 68 };
        var chunkData = new byte[] { };
        var chunkDataLengthArray = new byte[] { 0, 0, 0, 0 };
        var iHDRChunkCRC = this.getCRC32ByteArrayValue(chunkType);
        return chunkDataLengthArray.Concat(chunkType).Concat(iHDRChunkCRC).ToArray();
    }
        
        public IENDChunk(): base() { this.ChunkDataOrder = 7; this.EncodeChunk = true; this.DecodeChunk = true; }
        
    }
    public class cHRMChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }

        cHRMChunk()
        { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class gAMAChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        gAMAChunk()
        { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class iCCPChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        iCCPChunk()
        { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class sBITChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        sBITChunk()
        { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class sRGBChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        sRGBChunk()
        { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class bKGDChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        bKGDChunk()
        { this.ChunkDataOrder = 4; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class hISTChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        hISTChunk()
        { this.ChunkDataOrder = 4; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class tRNSChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        tRNSChunk()
        { this.ChunkDataOrder = 4; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class pHYsChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        pHYsChunk()
        { this.ChunkDataOrder = 5; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class sPLTChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        sPLTChunk()
        { this.ChunkDataOrder = 5; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class tIMEChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        tIMEChunk()
        { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class iTXtChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        iTXtChunk()
        { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class tEXtChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        tEXtChunk()
        { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class zTXtChunk
    {
        public int ChunkDataOrder { get; set; }
        public bool EncodeChunk { get; set; }
        public bool DecodeChunk { get; set; }
        public byte[] GetChunkData(byte[] imageData)
        {
            return null;
        }
        zTXtChunk()
        { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    
    }
    public class PngEncoder
    {
        public ImageSize imageSize { get; set; }
        public RawDataTransformation rawDataTransformation { get; set; }
        public PngImageChunksDataBuilder pngImageChunksDataBuilder { get; set; }
        public Color backgroundColor { get; set; }
        public PngImageTransformation pngImageTransformation { get; set; }


        public PngEncoder()
        {
            this.backgroundColor = new Color(255, 242, 0);
            this.pngImageTransformation = new PngImageTransformation();
        }
    
        public byte[] encodePngImage(RawData imageRawData, int imageHeight, int imageWidth)
        {
            this.imageSize = new ImageSize(imageHeight, imageWidth);
            this.rawDataTransformation = new RawDataTransformation(this.backgroundColor, this.imageSize);
            this.pngImageChunksDataBuilder = new PngImageChunksDataBuilder(imageHeight, imageWidth);
            var transformedRawData = this.rawDataTransformation.transformRawData(imageRawData, true);
            var transformedPgnImage = this.pngImageTransformation.transformToCompressedPngImageData(transformedRawData);
            var pngImageData = this.pngImageChunksDataBuilder.buildChunksData(transformedPgnImage);
            return pngImageData;
        }
         
        public byte[] compressPngImage(RawData imageRawData, int imageHeight, int imageWidth)
        {
            this.imageSize = new ImageSize(imageHeight, imageWidth);
            this.rawDataTransformation = new RawDataTransformation(this.backgroundColor, this.imageSize);
            var transformedRawData = this.rawDataTransformation.transformRawData(imageRawData, true);
            var transformedPgnImage = this.pngImageTransformation.transformToCompressedPngImageData(transformedRawData);
            return transformedPgnImage;
        }

    }
}
