importScripts("/Png/PngEncoder.js", "/Png/ZLib.js","/Png/Base64Encoder.js", /*"/Png/DrawingUpdate.js", "/Png/ColorFill.js",*/ "/Png/GridLines.js");

class PgnWorker {

    encodePngRowData(pngWorkerRawData)
    {
        let referenceImage = [];
        let imageHeight, imageWidth, imageDataArray, partition;
        if (pngWorkerRawData.data && pngWorkerRawData.data.rawData && pngWorkerRawData.data.partition)
        {
            let partition1 = pngWorkerRawData.data.partition;
            for (let l = partition1.originX; l <= partition1.endX; l++) {
                for (let m = partition1.originY; m <= partition1.endY; m++) {
                    if (!referenceImage[m - partition1.originY]) {
                        referenceImage[m - partition1.originY] = [];
                    }
                    referenceImage[m - partition1.originY][l - partition1.originX] = pngWorkerRawData.data.rawData[m][l];
                }
            }
            imageHeight = partition1.endY - partition1.originY + 1;
            imageWidth = partition1.endX - partition1.originX + 1;
            imageDataArray = pngEncoder.encodePngImage({ referenceImage: referenceImage }, imageHeight, imageWidth, pngWorkerRawData.data.backgroundColor, this.CompareData);
            partition = partition1;
        }
        else {
            referenceImage = pngWorkerRawData.data.rawData;

            imageHeight = pngWorkerRawData.data.imageHeight;
            imageWidth = pngWorkerRawData.data.imageWidth;
            imageDataArray = pngEncoder.encodePngImage({ referenceImage: referenceImage }, imageHeight, imageWidth, pngWorkerRawData.data.backgroundColor, this.CompareData);
        }


        let base64StringData = base64.Encode(imageDataArray);
        let messageToPost = { partition: partition, imageData: base64StringData, rawData: pngWorkerRawData.data.rawData, rawDataCount: pngWorkerRawData.data.rawDataCount, messageIndex: pngWorkerRawData.data.messageIndex };

        if (pngWorkerRawData.isEncodingAllPartitions)
        {
            pgnWorker.allPartitionsUpdateData.push({ partition: partition, imageData: base64StringData });

            if (pgnWorker.allPartitionsUpdateData.length === pngWorkerRawData.data.partitions.length)
            {
                messageToPost.allPartitionsUpdateData = pgnWorker.allPartitionsUpdateData;

                messageToPost.isFillData = pngWorkerRawData.isFillData;
                messageToPost.isGridLinesData = pngWorkerRawData.isGridLinesData;
                postMessage(messageToPost);
                pgnWorker.allPartitionsUpdateData = [];
            }
        }
        else {
            messageToPost.isFillData = pngWorkerRawData.isFillData;
            messageToPost.isGridLinesData = pngWorkerRawData.isGridLinesData;
            postMessage(messageToPost);
        }

    }

    encodeAllParitions(pngWorkerRawData) {
        pngWorkerRawData.isEncodingAllPartitions = true;
        let partitions = pngWorkerRawData.data.partitions;
        pgnWorker.allPartitionsUpdateData = [];
        for (let i = 0; i < partitions.length; i++) {
            let partition = partitions[i];
            pngWorkerRawData.data.partition = partition;
            pngWorkerRawData.data.rawDataCount = partition.elementCount;
            pgnWorker.encodePngRowData(pngWorkerRawData);
        }
    }
}

let pgnWorker = new PgnWorker();




self.onmessage = function (pngWorkerRawData) {

    console.log("Handling PgnWorker onmessage. Messageid " + pngWorkerRawData.data.messageId);
    if (pngWorkerRawData && pngWorkerRawData.data && pngWorkerRawData.data.messageId===1)
    {
        pgnWorker.encodePngRowData(pngWorkerRawData);
    }
    else if (pngWorkerRawData && pngWorkerRawData.data && (pngWorkerRawData.data.messageId === 3 || pngWorkerRawData.data.messageId === 4) && pngWorkerRawData.data.gridLinesColorRGB)
    {
        let result = gridLines.AddRemoveGridLines({ referenceImage: pngWorkerRawData.data.rawData, currentDrawingColorRGBA: pngWorkerRawData.data.currentDrawingColorRGBA, backgroundColor: pngWorkerRawData.data.backgroundColor, isAddGridLines: pngWorkerRawData.data.messageId === 3, gridLinesColorRGB: pngWorkerRawData.data.gridLinesColorRGB});
        if (result) {
            pngWorkerRawData.isGridLinesData = true;
            pgnWorker.encodeAllParitions(pngWorkerRawData);
        }
        else {
            postMessage({ rawDataCount: pngWorkerRawData.data.rawDataCount, messageIndex: pngWorkerRawData.data.messageIndex });
        }
    }
    else if (pngWorkerRawData && pngWorkerRawData.data && pngWorkerRawData.data.messageId === 5)
    {
        pgnWorker.encodeAllParitions(pngWorkerRawData);
    }

};