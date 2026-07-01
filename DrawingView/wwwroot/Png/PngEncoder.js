class ImageSize {
    constructor(height1, width1) { this.height = height1; this.width = width1; }
    isValid() {
        return this.height != null && this.height != undefined && this.width != null && this.width != undefined;
    }
}
class Color {
    constructor(redValue1, greenValue1, blueValue1, alphaValue1 = 255) {
        this.redValue = redValue1;
        this.greenValue = greenValue1;
        this.blueValue = blueValue1;
        this.alphaValue = alphaValue1;
    }
    isValid() {
        return this.redValue != null && this.redValue != undefined && this.greenValue != null && this.greenValue != undefined && this.blueValue != null && this.blueValue != undefined && this.alphaValue != null && this.alphaValue != undefined;
    }
}
class RawDataTransformation {
    constructor(backgroundColor1, imageSize1) { this.backgroundColor = backgroundColor1; this.imageSize = imageSize1; }
    transformRawData(rawData, transformToTrueColor) {
        let imageArray = [];
        if (this.backgroundColor && this.backgroundColor.isValid() && this.imageSize && this.imageSize.isValid() && rawData && rawData.referenceImage) {
            if (transformToTrueColor) {
                imageArray = rawData.referenceImage;
                return imageArray;
            }
        }
        return imageArray;
    };

    GetRawDataFromUncompressedData(unCompressedPgnImage, isTrueColorFormat){

    };
}
class PngImageTransformation {
    performPassExtraction(imageData, height, width) {
        let passesLookUpArray = [[1, 6, 4, 6, 2, 6, 4, 6], [7, 7, 7, 7, 7, 7, 7, 7],
        [5, 6, 5, 6, 5, 6, 5, 6], [7, 7, 7, 7, 7, 7, 7, 7],
        [3, 6, 4, 6, 3, 6, 4, 6], [7, 7, 7, 7, 7, 7, 7, 7],
        [5, 6, 5, 6, 5, 6, 5, 6], [7, 7, 7, 7, 7, 7, 7, 7]];
        let interlaces = [[], [], [], [], [], [], []];
        for (let scanLineIndex = 0; scanLineIndex < height; scanLineIndex++) {
            let scanLine = imageData[scanLineIndex];
            let resultScanLines = [[], [], [], [], [], [], []];
            for (let scanLineColumnIndex = 0; scanLineColumnIndex < width; scanLineColumnIndex++) {
                let passesLookUpArrayRow = (scanLineIndex % 8);
                let passesLookUpArrayColumn = (scanLineColumnIndex % 8);
                let pass = passesLookUpArray[passesLookUpArrayRow][passesLookUpArrayColumn];
                let dataItem = scanLine[scanLineColumnIndex];
                resultScanLines[pass - 1].push(dataItem);
            }
            for (let resultScanLinesIndex = 0; resultScanLinesIndex < resultScanLines.length; resultScanLinesIndex++) {
                if (resultScanLines[resultScanLinesIndex].length > 0) {
                    interlaces[resultScanLinesIndex].push(resultScanLines[resultScanLinesIndex]);
                }
            }
        }
        return interlaces;
    }

    serializeScanLines(imageData) {
        let pngImageTrueColorDataInterlacesBytes = [];
        for (let interLaceIndex = 0; interLaceIndex < imageData.length; interLaceIndex++) {
            let interLace = imageData[interLaceIndex];
            let resultingInterLace = [];
            for (let interLaceRowIndex = 0; interLaceRowIndex < interLace.length; interLaceRowIndex++) {
                let interLaceScanLine = interLace[interLaceRowIndex];
                let resultingInterLaceScanLine = [];
                for (let interLaceColumnIndex = 0; interLaceColumnIndex < interLaceScanLine.length; interLaceColumnIndex++) {
                    let dataItem = interLaceScanLine[interLaceColumnIndex];
                    resultingInterLaceScanLine.push(dataItem.redValue);
                    resultingInterLaceScanLine.push(dataItem.greenValue);
                    resultingInterLaceScanLine.push(dataItem.blueValue);
                    resultingInterLaceScanLine.push(dataItem.alphaValue);
                }
                resultingInterLace.push(resultingInterLaceScanLine);
            }
            pngImageTrueColorDataInterlacesBytes.push(resultingInterLace);
        }
        return pngImageTrueColorDataInterlacesBytes;
    }
    
    
    filterScanLines(imageData) {
        let filteredData = [];
        for (let interLaceIndex = 0; interLaceIndex < imageData.length; interLaceIndex++) {
            let interLace = imageData[interLaceIndex];
            let resultingInterLace = [];
            for (let interLaceRowIndex = 0; interLaceRowIndex < interLace.length; interLaceRowIndex++) {
                resultingInterLace.push(this.filterScanLine(interLace, interLaceRowIndex));
            }
            filteredData.push(resultingInterLace);
        }
        return filteredData;
    }
    filterScanLine(imageData, currentLineIndex) {
        let scanLine = imageData[currentLineIndex];
        let priorScanLine = [];
        if (currentLineIndex == 0) {
        for (let scanLineIndex = 0; scanLineIndex < scanLine.length; scanLineIndex++) {
                priorScanLine.push(0);
            }
        }
        else {
            priorScanLine.concat(imageData[currentLineIndex - 1]);
        }
        let resultingScanLine = [];
        let resultingScanLineSub = [];
        let resultingScanLineUp = [];
        let resultingScanLineAverage = [];
        let resultingScanLinePaeth = [];
        let bytesPerPixel = 4;

        let scanLineSum = 0, resultingScanLineSubSum = 0, resultingScanLineUpSum = 0, resultingScanLineAverageSum = 0, resultingScanLinePaethSum = 0;
        let selectSub = false, selectUp = false, selectAverage = false, selectPaeth = false;

        for (let scanLineIndex = 0; scanLineIndex < scanLine.length; scanLineIndex++) {
            let x, a, b, c;
            x = scanLine[scanLineIndex];
            b = priorScanLine[scanLineIndex];
            if (scanLineIndex < bytesPerPixel) {
                a = 0;
                c = 0;
            }
            else {
                a = scanLine[scanLineIndex - bytesPerPixel];
                c = priorScanLine[scanLineIndex - bytesPerPixel];
            }
            resultingScanLineSub.push(x - a);
            resultingScanLineUp.push(x - b);
            resultingScanLineAverage.push(x - Math.floor((a + b) / 2));
            resultingScanLinePaeth.push(x - this.paethPredictor(a, b, c));

            scanLineSum += Math.abs(scanLine[scanLineIndex]);
            resultingScanLineSubSum += Math.abs(resultingScanLineSub[scanLineIndex]);
            if (selectSub && resultingScanLineSub[scanLineIndex] < 0) {
                selectSub = false;
            }
            resultingScanLineUpSum += Math.abs(resultingScanLineUp[scanLineIndex]);
            if (selectUp && resultingScanLineUp[scanLineIndex] < 0) {
                selectUp = false;
            }
            resultingScanLineAverageSum += Math.abs(resultingScanLineAverage[scanLineIndex]);
            if (selectAverage && resultingScanLineAverage[scanLineIndex] < 0) {
                selectAverage = false;
            }
            resultingScanLinePaethSum += Math.abs(resultingScanLinePaeth[scanLineIndex]);
            ;
            if (selectPaeth && resultingScanLinePaeth[scanLineIndex] < 0) {
                selectPaeth = false;
            }

        }

        let minSum = Math.min(scanLineSum, resultingScanLineSubSum, resultingScanLineUpSum, resultingScanLineAverageSum, resultingScanLinePaethSum);
        if (selectPaeth && resultingScanLinePaethSum == minSum) {
            resultingScanLinePaeth.unshift(4);
            return resultingScanLinePaeth;
        }
        if (selectAverage && resultingScanLineAverageSum == minSum) {
            resultingScanLineAverage.unshift(3);
            return resultingScanLineAverage;
        }
        if (selectUp && resultingScanLineUpSum == minSum) {
            resultingScanLineUp.unshift(2);
            return resultingScanLineUp;
        }
        if (selectSub && resultingScanLineSubSum == minSum) {
            resultingScanLineSub.unshift(1);
            return resultingScanLineSub;
        }
        else {
            scanLine.unshift(0);
            return scanLine;
        }
    }
    paethPredictor(a, b, c) {
        let p = a + b - c;
        let pa = Math.abs(p - a);
        let pb = Math.abs(p - b);
        let pc = Math.abs(p - c);
        if (pa <= pb && pa <= pc) {
            return a;
        }
        if (pb <= pc) {
            return b;
        }
        else {
            return c;
        }
    }
    compressScanLines(imageData) {
        let unCompressedData = [];

        for (let interLaceIndex = 0; interLaceIndex < imageData.length; interLaceIndex++) {
            let interLace = imageData[interLaceIndex];
            if (interLace.length)
            {
                for (let interLaceScanLineIndex = 0; interLaceScanLineIndex < interLace.length; interLaceScanLineIndex++) {
                    let scanLine = interLace[interLaceScanLineIndex];
                    for (let scanLineColumnIndex = 0; scanLineColumnIndex < scanLine.length; scanLineColumnIndex++) {
                        unCompressedData.push(scanLine[scanLineColumnIndex]);
                    }
                }
            }
        }

        let compressedData = this.compressData(unCompressedData);
            
        return compressedData;
    }

    
    getTestData() {
        let xmlHttpRequest = new XMLHttpRequest();
        this.testData;
        this.testDataUpdated = false;
        let encoder = this;
        xmlHttpRequest.onreadystatechange = function () {
            if (xmlHttpRequest.readyState == 4 && xmlHttpRequest.status == 200) {
                 let testData1 = JSON.parse(xmlHttpRequest.responseText).testData;
                 encoder.testDataUpdated = true;
                 encoder.testData = testData1;
                 if (encoder.testData && encoder.testData.length)
                 {
                     encoder.getServerDeflateLoopData();
                 }
            }
        };
        xmlHttpRequest.open("POST", "/ZLib/GetTestJsonData", true);
        xmlHttpRequest.send();

    }
    getServerDeflateLoopData() {
        let xmlHttpRequest = new XMLHttpRequest();
        let encoder = this;
        xmlHttpRequest.onreadystatechange = function () {
            if (xmlHttpRequest.readyState == 4 && xmlHttpRequest.status == 200) {
                let deflateLoopData = JSON.parse(xmlHttpRequest.responseText).deflateLoopDataJson;
                window.serverDeflateLoopData = deflateLoopData;
                if (window.serverDeflateLoopData && window.serverDeflateLoopData.length)
                {
                    encoder.compressData(encoder.testData);
                }
            }
        };
        xmlHttpRequest.open("POST", "/ZLib/GetDeflateLoopDataJson", true);
        xmlHttpRequest.send();
    }

    compressData(unCompressedData) {
        let outStream = [];
        let outZStream = new ZOutputStream(outStream, zlibConst.Z_BEST_SPEED);
        try {
            outZStream = this.CopyZStream(unCompressedData, outZStream);
            return outZStream.out_Renamed;
        }
        catch (error)
        {
            console.log(error);
        }
    };

    CopyZStream(input, output) {
        output.Write(input, 0, input.length);
        output.Close();
        return output;
    };

    transformToCompressedPngImageData(imageData, height, width, compareFn) {
        let pngImageTrueColorDataInterlaces = this.performPassExtraction(imageData, height, width);

        let pngImageTrueColorDataInterlacesBytes = this.serializeScanLines(pngImageTrueColorDataInterlaces);

        let filteredPngImageTrueColorDataBytes = this.filterScanLines(pngImageTrueColorDataInterlacesBytes);



        let pngImageTransformedData = this.compressScanLines(filteredPngImageTrueColorDataBytes);



        return pngImageTransformedData;
    };

    transformToUnCompressedPngImageData(CompressedData, imageHeight, imageWidth, compareFn) {

    };
}
class Chunk {
    GetChunkData(imageData) {
        return null;
    }
    ;
    convertUnSignedNumberToByteArray(numberValue) {
        if (numberValue < 0) {
            throw "Value to convert must be greater than 0";
        }
        let result = [];
        if (numberValue <= 255) {
            result.push(numberValue);
            return result;
        }
        let currentNumberValue = numberValue;
        while (currentNumberValue > 0) {
            let currentValue = (currentNumberValue & 255)>>>0;
            result.push(currentValue);
            currentNumberValue = (currentNumberValue - currentValue) / 256;
        }
        return result.reverse();
    }
    ;
    getCRC32ByteArrayValue(dataArray) {
        let crc32 = this.cRC32Calculation.GetCRC32Value(dataArray);
        let crc32Array = this.convertUnSignedNumberToByteArray(crc32);
        if (crc32Array.length > 4) {
            throw "crc32 value must be four bytes";
        }
        if (crc32Array.length < 4) {
            return this.convertToLargerBytesArraylength(crc32Array, 4);
        }
        return crc32Array;
    }
    ;
    convertToLargerBytesArraylength(dataArray, newByteArrayLength) {
        let missingBytesCount = newByteArrayLength - dataArray.length;
        let newArray = [];
        if (missingBytesCount > 0) {
            for (let i = 0; i < missingBytesCount; i++) {
                newArray.push(0);
            }
        }
        return newArray.concat(dataArray);
    }
    ;
    constructor() { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; this.cRC32Calculation = new CRC32Calculation(); }
    ;
}
class CRC32Calculation {
    constructor() { this.PopulateCRC32LookUpTable(); }
    ;
    PopulateCRC32LookUpTable() {
        this.CRC32LookUpTable = [];
        let c, n, k;
        for (n = 0; n < 256; n++) {
            c = n;
            for (k = 0; k < 8; k++) {
                if ((c & 1)>>>0) {
                    c = (3988292384 ^ (c >>> 1)) >>> 0;
                }
                else {
                    c = c >>> 1;
                }
            }
            this.CRC32LookUpTable[n] = c;
        }
    }
    ;
    GetCRC32Value(blockData) {
        let c = 4294967295;
        let n;
        for (n = 0; n < blockData.length; n++) {
            c = (this.CRC32LookUpTable[((c ^ blockData[n]) & 255)>>>0] ^ (c >>> 8))>>>0;
        }
        return (c ^ 4294967295)>>>0;
    }
    ;
}
class PngImageChunksDataBuilder {
    constructor(imageHeight, imageWidth) {
        this.PngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
        this.ImageHeight = imageHeight;
        this.ImageWidth = imageWidth;
    };

    buildChunksData(imageData) {
        let chunks = this.GetPngImageChunks().sort(function (a, b) { return a.ChunkDataOrder - b.ChunkDataOrder; });
        let chunksData = this.PngSignature;
        for (let index = 0; index < chunks.length; index++) {
            let chunk = chunks[index];
            let chunkData = chunk.GetChunkData(imageData);
            chunksData = chunksData.concat(chunkData);
        }
        return chunksData;
    };


    GetCompressedDataFromChunksData(pngImageData)
    {

    };


    GetPngImageChunks() {
        return [
            new IHDRChunk(this.ImageHeight, this.ImageWidth),
            new IDATChunk(),
            new IENDChunk()
        ];
    };
}
class IHDRChunk extends Chunk {
    constructor(imageHeight, imageWidth) {
        super();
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
    GetChunkData(imageData) {
        if (this.ImageHeight == 0 || this.ImageWidth == 0) {
            throw "Image Height and Image Width must be greater than 0";
        }
        else {
            let chunkType = [73, 72, 68, 82];
            let imageHeightArray = this.convertToLargerBytesArraylength(this.convertUnSignedNumberToByteArray(this.ImageHeight), 4);
            let imageWidthArray = this.convertToLargerBytesArraylength(this.convertUnSignedNumberToByteArray(this.ImageWidth), 4);
            let chunkData = imageWidthArray.concat(imageHeightArray, [this.BitDepth, this.ColourType, this.CompressionMethod, this.FilterMethod, this.InterLaceMethod]);
            let chunkDataLengthArray = this.convertToLargerBytesArraylength(this.convertUnSignedNumberToByteArray(chunkData.length), 4);
            let iHDRChunkCRC = this.getCRC32ByteArrayValue(chunkType.concat(chunkData));
            return chunkDataLengthArray.concat(chunkType, chunkData, iHDRChunkCRC);
        }
    };
}
class PLTEChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 3; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class IDATChunk extends Chunk {
    GetChunkData(imageData) {
        let resultDataChunksData = [];
        let splitData = this.splitChunkData(imageData);
        let chunkType = [73, 68, 65, 84];
        for (let index = 0; index < splitData.length; index++) {
            let chunkData = splitData[index];
            let chunkDataLengthArray = this.convertToLargerBytesArraylength(this.convertUnSignedNumberToByteArray(chunkData.length), 4);
            let iHDRChunkCRC = this.getCRC32ByteArrayValue(chunkType.concat(chunkData));
            resultDataChunksData = resultDataChunksData.concat(chunkDataLengthArray.concat(chunkType, chunkData, iHDRChunkCRC));
        }
        return resultDataChunksData;
    };

    splitChunkData(imageData) {
        let maximumChunkDataLength = 4294967295;
        if (imageData.length <= maximumChunkDataLength) {
            return [imageData];
        }
        let currentIndex = maximumChunkDataLength, lastIndex = 0;
        let resultDataArray = [];
        while (lastIndex < imageData.length) {
            resultDataArray.push(imageData.slice(lastIndex, currentIndex));
            lastIndex = currentIndex;
            currentIndex = lastIndex + maximumChunkDataLength;
        }
        return resultDataArray;
    };
    constructor() { super(); this.ChunkDataOrder = 6; this.EncodeChunk = true; this.DecodeChunk = true; };
}
class IENDChunk extends Chunk {
    GetChunkData(imageData) {
        let chunkType = [73, 69, 78, 68];
        let chunkData = [];
        let chunkDataLengthArray = [0, 0, 0, 0];
        let iHDRChunkCRC = this.getCRC32ByteArrayValue(chunkType);
        return chunkDataLengthArray.concat(chunkType, iHDRChunkCRC);
    }
    ;
    constructor() { super(); this.ChunkDataOrder = 7; this.EncodeChunk = true; this.DecodeChunk = true; }
    ;
}
class cHRMChunk {
    GetChunkData(imageData) {
        return null;
    }
    ;
    constructor() { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class gAMAChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class iCCPChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class sBITChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class sRGBChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 2; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class bKGDChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 4; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class hISTChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 4; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class tRNSChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 4; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class pHYsChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 5; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class sPLTChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = 5; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class tIMEChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class iTXtChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class tEXtChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class zTXtChunk {
    GetChunkData(imageData) {
        return null;
    }
    constructor() { this.ChunkDataOrder = -1; this.EncodeChunk = false; this.DecodeChunk = false; }
    ;
}
class PngEncoder {
    constructor() {
        this.backgroundColor = new Color(255, 242, 0);
        this.pngImageTransformation = new PngImageTransformation();
    }
    ;
    encodePngImage(imageRawData, imageHeight, imageWidth, backgroundColor1, compareFn) {
        if (backgroundColor1 && backgroundColor1.r && backgroundColor1.g && backgroundColor1.b)
        {
            this.backgroundColor = new Color(Number(backgroundColor1.r), Number(backgroundColor1.g), Number(backgroundColor1.b));
        }
        this.imageSize = new ImageSize(imageHeight, imageWidth);
        this.rawDataTransformation = new RawDataTransformation(this.backgroundColor, this.imageSize);
        this.pngImageChunksDataBuilder = new PngImageChunksDataBuilder(imageHeight, imageWidth);
        let transformedRawData = this.rawDataTransformation.transformRawData(imageRawData, true);


        let transformedPgnImage = this.pngImageTransformation.transformToCompressedPngImageData(transformedRawData, imageHeight, imageWidth, compareFn);

        let pngImageData = this.pngImageChunksDataBuilder.buildChunksData(transformedPgnImage);
        return pngImageData;
    };


}
let pngEncoder = new PngEncoder();