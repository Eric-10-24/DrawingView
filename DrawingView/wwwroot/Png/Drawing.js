class Drawing {
    constructor(drawingElementId) {
        Drawing.object = this;
        Drawing.object.drawingElementId = drawingElementId;
        Drawing.object.initializeDrawingObject();

        Drawing.object.pendingWorkerDataArray = [];

        var drawingBoard = document.getElementById(drawingElementId);

        //Mouse events
        drawingBoard.addEventListener('mousedown', Drawing.object.fnMouseDown);
        drawingBoard.addEventListener('mousemove', Drawing.object.fnTrackMouse);
        drawingBoard.addEventListener('mouseup', Drawing.object.fnMouseUp);
        drawingBoard.addEventListener('mouseleave', Drawing.object.fnMouseUp);

        //Touch events
        drawingBoard.addEventListener('touchstart', Drawing.object.fnMouseDown);
        drawingBoard.addEventListener('touchmove', Drawing.object.fnTrackMouse);
        drawingBoard.addEventListener('touchend', Drawing.object.fnMouseUp);
        drawingBoard.addEventListener('touchcancel', Drawing.object.fnMouseUp);


        drawingBoard.addEventListener('drag', Drawing.object.fnMouseUp);
        drawingBoard.addEventListener('click', Drawing.object.onClickFn);

        setInterval(function () {
            if (!Drawing.object.mouseDown  && !Drawing.object.allPartitionsUpdateInProgress && !ColorFill.object.ColorFillInProgress && !Drawing.object.droppedImageUpdateInProgress) {
                Drawing.object.updateDrawingImage();
            }

            if (Drawing.object.pendingWorkerData && Drawing.object.pendingWorkerData.length)
            {
                Drawing.object.onPngWorkerMessage(Drawing.object.pendingWorkerData.shift());
            }
        }, 1000);

        if (DrawingBoard.object.drawingBoardDataExists()) {
            Drawing.object.rawData.referenceImage = Drawing.object.getDrawingBoardData();
        }

        Drawing.object.partitionDrawingBoard();
    }

    initializeDrawingObject() {
        Drawing.object.mouseDown = false;
        Drawing.object.drawStarted = false;
        Drawing.object.waitingForWorkerData = false;
        Drawing.object.pendingWorkerData = [];
        Drawing.object.drawCount = 0;
        Drawing.object.drawingBoardPartitions = 0;
        Drawing.object.drawingBoardPartitionsToUpdate = {};
        Drawing.object.drawMaxmumUpdateCount = 100;
        Drawing.object.drawUpdateCount = 0;
        Drawing.object.droppedImageUpdateInProgress = false;
        Drawing.object.rawData = { referenceImage: [] };
    }

    updateBackGroundColorData(backGroundColor) {
        for (let rowIndex = 0; rowIndex < Drawing.object.rawData.referenceImage.length; rowIndex++) {
            let row = Drawing.object.rawData.referenceImage[rowIndex];

            for (var columnIndex = 0; columnIndex < row.length; columnIndex++) {
                if (row[columnIndex].isBackGround) {
                    let partitionIndex = row[columnIndex].partitionIndex;
                    row[columnIndex] = { alphaValue: 255, redValue: backGroundColor.r, greenValue: backGroundColor.g, blueValue: backGroundColor.b, isBackGround: true, shapes: [], partitionIndex:partitionIndex };
                }
            }
            
        }
    }
    
    updateDrawingImage(callBack) {
        var drawingBoard = document.getElementById(Drawing.object.drawingElementId);
        var imageWidth = Math.ceil(drawingBoard.clientWidth);
        var imageHeight = Math.ceil(drawingBoard.clientHeight);
        Drawing.object.drawUpdateCount = 0;
        let partition = Drawing.object.getPartitionToUpdate();
        while(partition)
        {
            partition.isUpdating = true;
            pngWorkerClient.postWorkerMessage({ partition: partition, rawData: Drawing.object.rawData.referenceImage, imageHeight: imageHeight, imageWidth: imageWidth, backgroundColor: drawingColor.getRGBAFromString(DrawingColor.object.currentBackgroundColor), rawDataCount: partition.elementCount, messageId: 1 }, function (imageData) { Drawing.object.onPngWorkerMessage(imageData); if (callBack) { callBack(); } });
            partition = Drawing.object.getPartitionToUpdate();
        }
    }

    getPartitionToUpdate()
    {
        for (let key in Drawing.object.drawingBoardPartitionsToUpdate)
        {
            let partitionIndex = Drawing.object.drawingBoardPartitionsToUpdate[key];
            if (!Drawing.object.drawingBoardPartitions[partitionIndex].isUpdating && Drawing.object.drawingBoardPartitions[partitionIndex].hasPendingUpdate)
            {
                return Drawing.object.drawingBoardPartitions[partitionIndex];
            }
        }
        return null;
    }

    updateAllPartitions() {
        console.log("Handling updateAllPartitions...");
        Drawing.object.allPartitionsUpdateInProgress = true;
        Drawing.object.allPartitionsUpdateData = [];


        var drawingBoard = document.getElementById(Drawing.object.drawingElementId);
        var imageWidth = Math.ceil(drawingBoard.clientWidth);
        var imageHeight = Math.ceil(drawingBoard.clientHeight);

        pngWorkerClient.postWorkerMessage({ partitions: Drawing.object.drawingBoardPartitions, rawData: Drawing.object.rawData.referenceImage, imageHeight: imageHeight, imageWidth: imageWidth, backgroundColor: drawingColor.getRGBAFromString(DrawingColor.object.currentBackgroundColor), messageId: 5 }, function (imageData) { Drawing.object.allPartitionsUpdateCallBack(imageData);});
            
    }

    allPartitionsUpdateCallBack(updateData) {
        if (updateData.allPartitionsUpdateData)
        {
            for (let i = 0; i < updateData.allPartitionsUpdateData.length; i++) {
                let updatedData1 = updateData.allPartitionsUpdateData[i];
                updateData.imageData = updatedData1.imageData;
                updateData.partition = updatedData1.partition;
                Drawing.object.onPngWorkerMessage(updateData);
            }
            DrawingColor.object.stopElementWait("drawingBoard");
            Drawing.object.allPartitionsUpdateInProgress = false;
            Drawing.object.allPartitionsUpdateData = [];
        }
    }

    onPngWorkerMessage(pngWorkerImageData) {

        if (Drawing.object.mouseDown === true && !Drawing.object.allPartitionsUpdateInProgress)
        {
            Drawing.object.pendingWorkerData.push(pngWorkerImageData);
            return;
        }
        
        if (pngWorkerImageData) {
            let base64StringData = pngWorkerImageData.imageData;
            if (base64StringData) {
                let dataUrl = "Data: image/png ;base64,".concat(base64StringData);
                let drawingBoard;
                if (pngWorkerImageData.partition)
                {
                    let partition = pngWorkerImageData.partition;
                    drawingBoard = document.getElementById(partition.partitionElementId);
                }
                else {
                    drawingBoard = document.getElementById(Drawing.object.drawingElementId);
                }

                let currentStyle = drawingBoard.getAttribute("style").replace(";base64", "");
                let styleItems = currentStyle.split(";");

                let newStyle = "";
                let backgroundImageAdded = false;
                let backgroundImageStyle = "background-image:url('" + dataUrl + "')"; 
                for (var i = 0; i < styleItems.length; i++)
                {
                    let item = styleItems[i];
                    let newItem = "";
                    if (item && (item.toLowerCase().indexOf("background-color") !== -1 || item.toLowerCase().indexOf("background-image") !== -1))
                    {
                        newItem = backgroundImageStyle;
                        backgroundImageAdded = true;
                    }
                    else {
                        newItem = item;
                    }

                    if (newStyle)
                    {
                        newStyle += ";" + newItem;
                    }
                    else {
                        newStyle += newItem;
                    }
                }
                if (!backgroundImageAdded)
                {
                    newStyle += newStyle === "" ? backgroundImageStyle : (";"+backgroundImageStyle);
                }
                drawingBoard.setAttribute("style", newStyle);

                
                var j = drawingBoard.children.length - 1;
                while (drawingBoard.children[j]) {
                    var childElement = drawingBoard.children[j--];
                    try {
                        let idFragments = childElement.id.split("_");
                        if (Number(idFragments[2]) <= pngWorkerImageData.rawDataCount) {
                            childElement.remove();
                            let partitionIndex1 = idFragments[idFragments.length - 2];
                            let partition1 = Drawing.object.drawingBoardPartitions[partitionIndex1];
                            partition1.totalCount--;
                        }
                    }
                    catch (error) {
                        console.log(error);
                    }
                }
                if (pngWorkerImageData.partition) {
                    if (!Drawing.object.allPartitionsUpdateInProgress)
                    {
                        let partitionIndex = pngWorkerImageData.partition.partitionIndex;
                        delete Drawing.object.drawingBoardPartitionsToUpdate[partitionIndex];
                        Drawing.object.drawingBoardPartitions[partitionIndex].hasPendingUpdate = false;
                        Drawing.object.drawingBoardPartitions[partitionIndex].isUpdating = false;
                    }
                }
                if (pngWorkerImageData.isFillData || pngWorkerImageData.isGridLinesData) {
                    Drawing.object.rawData.referenceImage = pngWorkerImageData.rawData;
                }
            }

        }
    }
    
    draw() {
        if (!drawingShapes.shapeSelected)
        {
             if (Drawing.object.lastMouseX && Drawing.object.lastMouseY && Drawing.object.drawStarted) {
                 var relativeContainerElement = document.getElementById(Drawing.object.drawingElementId);
                 Drawing.object.lineTo(Drawing.object.lastMouseX, Drawing.object.lastMouseY, Drawing.object.mouseX, Drawing.object.mouseY, relativeContainerElement);
                 Drawing.object.lastMouseX = Drawing.object.mouseX;
                 Drawing.object.lastMouseY = Drawing.object.mouseY;
            }
             else
             {
                 Drawing.object.lastMouseX = Drawing.object.mouseX;
                 Drawing.object.lastMouseY = Drawing.object.mouseY;
                 Drawing.object.drawStarted = true;
             }
        }
        else {
            if (Drawing.object.selectedShapeId !== Eraser.object.eraserElementId)
            {
                drawingShapes.draw();
            }
            else {
                Eraser.object.erase();
            }
        }
};

 lineTo(x1, y1, x2, y2, relativeContainerElement) {
    if ((Math.round(x2) !== Math.round(x1)) || (Math.round(y2) !== Math.round(y1))) {
        var linePoints = Drawing.object.getStraightLinePoints(x1, y1, x2, y2);
        for (var i = 0; i < linePoints.length; i++) {
            var point = linePoints[i];

            var rgba = DrawingColor.object.currentDrawingColorRGBA;
            let item = { rgba: rgba, x: Math.round(point.x), y: Math.round(point.y), shape: 'line' };
            let addItem = false;
            if (Drawing.object.rawData.referenceImage[item.y] && Drawing.object.rawData.referenceImage[item.y][item.x])
            {
                if (!Eraser.object.isErasing) {
                    let partitionIndex = Drawing.object.rawData.referenceImage[item.y][item.x].partitionIndex;
                    Drawing.object.rawData.referenceImage[item.y][item.x] = { alphaValue: item.rgba.a, redValue: item.rgba.r, greenValue: item.rgba.g, blueValue: item.rgba.b, shapes: [item.shape], partitionIndex: partitionIndex };
                    addItem = true;
                }
                else {
                    if (!Drawing.object.rawData.referenceImage[item.y][item.x].isGridLine && !Drawing.object.rawData.referenceImage[item.y][item.x].isBackGround)
                    {
                        let partitionIndex = Drawing.object.rawData.referenceImage[item.y][item.x].partitionIndex;
                        Drawing.object.rawData.referenceImage[item.y][item.x] = { alphaValue: item.rgba.a, redValue: item.rgba.r, greenValue: item.rgba.g, blueValue: item.rgba.b, shapes: [], isBackGround: true, partitionIndex: partitionIndex };
                        addItem = true;
                    }
                }
            }
            if (addItem === true)
            {
                let partitionIndex = Drawing.object.rawData.referenceImage[item.y][item.x].partitionIndex;
                let partition = Drawing.object.drawingBoardPartitions[partitionIndex];
                Drawing.object.incrementDrawingBoardPartitions(item.x, item.y);
                Drawing.object.drawUpdateCount += 1;

                let partitionElement = document.getElementById(partition.partitionElementId);
                
                partitionElement.insertAdjacentHTML('beforeend', Drawing.object.getRelativeLinePoint(Math.round(point.x) - partition.originX, Math.round(point.y) - partition.originY, partitionIndex +"_"+ partition.elementCount));
            }
        }
    }
};

 getStraightLinePoints(x1, y1, x2, y2) {
    var points = [];
    if ((x2 !== x1) || (y2 !== y1)) {
        if (!Drawing.object.lineShape)
        {
            Drawing.object.lineShape = new Line();
        }

        let origin = {x:x1,y:y1};
        let end = {x:x2,y:y2};

        points = pincilSize.adjustData(Drawing.object.lineShape.getDrawingShapeData({ origin: origin, end:end}));
    }

    return points;
};




 getRelativeLinePoint(relativeLeft, relativeTop, id) {
     var linePoint = "".concat("<div id='point_", id, "' draggable='false' style='height: 1px; width: 1px; background-color:", DrawingColor.object.currentDrawingColor,"; position:absolute; margin: 0px; padding: 0px; z-index:100;");
    linePoint += " top: ".concat(Math.round(relativeTop), "px; left: ", Math.round(relativeLeft));
    linePoint += "px'></div>";
    return linePoint;
};

 fnTrackMouse (e) {
     if (Drawing.object.mouseDown === true) {
        if (!e) {
            e = window.event;
        }
        if (!e) {
            return;
        }
        var drawingBoard = document.getElementById(Drawing.object.drawingElementId);
        var xy = Drawing.object.getMouseXY(e);
        if (xy) {
            var clientRect = drawingBoard.getBoundingClientRect();
            Drawing.object.mouseX = xy.x - clientRect.left;
            Drawing.object.mouseY = xy.y - clientRect.top;
        }
        if ((Drawing.object.mouseX < drawingBoard.clientWidth) && (Drawing.object.mouseY < drawingBoard.clientHeight)) {
            Drawing.object.draw();
        }
        else {
            Drawing.object.fnMouseUp();
        }
    }
};

onClickFn(e)
{
    if (Drawing.object.selectedShapeId && Drawing.object.selectedShapeId === ColorFillElement.object.colorFillElementId)
    {
        let xy = Drawing.object.getMouseXY(e);
        if (xy) {
            let drawingBoard = document.getElementById(Drawing.object.drawingElementId);
            let clientRect = drawingBoard.getBoundingClientRect();
            let origin = {};
            origin.x = Math.round(xy.x - clientRect.left);
            origin.y = Math.round(xy.y - clientRect.top);
            ColorFillElement.object.Fill(origin);
        }
    }
};
 getMouseXY (e) {
     if (e) {
         let isTouchEvent = e.type && (e.type === "touchstart" || e.type === "touchmove" || e.type === "touchend" || e.type === "touchcancel");

         if ((e.clientX && e.clientY) || isTouchEvent) {
            return { x: (isTouchEvent ? e.touches[0].clientX : e.clientX), y: (isTouchEvent ? e.touches[0].clientY : e.clientY) };
        }
    }
    else {
        return undefined;
    }
    return undefined;
};

 fnMouseDown() {
     Drawing.object.mouseDown = true;
};

fnMouseUp() {
    Drawing.object.mouseDown = false;
    Drawing.object.drawStarted = false;
    if (DrawingShapes.object.shapeSelected && !Drawing.object.isResizing) {

        if (DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount] && DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount].length) {
            for (let i = 0; i < DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount].length; i++)
            {
                let item = DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount][i];
                if (item && item.x && item.y && item.rgba && Drawing.object.rawData.referenceImage[item.y] && Drawing.object.rawData.referenceImage[item.y][item.x]) {
                    let partitionIndex = Drawing.object.rawData.referenceImage[item.y][item.x].partitionIndex;
                    Drawing.object.rawData.referenceImage[item.y][item.x] = { alphaValue: item.rgba.a, redValue: item.rgba.r, greenValue: item.rgba.g, blueValue: item.rgba.b, shapes: [], partitionIndex: partitionIndex};
                    Drawing.object.drawUpdateCount += 1;
                    Drawing.object.incrementDrawingBoardPartitions(item.x, item.y);
                }
            }
            DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount] = [];
            delete DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount];
        }
        DrawingShapes.object.shapeIndexCount++;
        DrawingShapes.object.shapeIndex.push(DrawingShapes.object.shapeIndexCount);
        window.getSelection().removeAllRanges();
    }
};

//  updateImage() {
//      var drawingBoard = document.getElementById(Drawing.object.drawingElementId);
//     var imageWidth = drawingBoard.clientWidth;
//     var imageHeight = drawingBoard.clientHeight;
//     var imageData = pngEncoder.encodePngImage(Drawing.object.rawData, imageHeight, imageWidth);

//     let xmlHttpRequest = new XMLHttpRequest();
//     xmlHttpRequest.onreadystatechange = function () {
//         if (xmlHttpRequest.readyState === 4 && xmlHttpRequest.status === 200) {
//             compressedData = JSON.parse(xmlHttpRequest.responseText).compressedData;
//         }
//     };
//     xmlHttpRequest.open("POST", "/Png/UpdateImage", false);
//     let formData = new FormData();
//     formData.append("imageData", JSON.stringify(imageData));
//     xmlHttpRequest.send(formData);
// };

updateWithImage(imageData) {
    Drawing.object.droppedImageUpdateInProgress = true;
    if (imageData && imageData.Data && imageData.Data.length && imageData.startX && imageData.startY && imageData.startY < Drawing.object.rawData.referenceImage.length && Drawing.object.rawData.referenceImage[0] && imageData.startX < Drawing.object.rawData.referenceImage[0].length)
    {
        let startY = imageData.startY > 0 ? imageData.startY : 0;
        let startX = imageData.startX > 0 ? imageData.startX : 0;

        let endY = imageData.Data.length + startY;
        if (endY > Drawing.object.rawData.referenceImage.length)
        {
            endY = Drawing.object.rawData.referenceImage.length;
        }
        let endX = 0;
        if (imageData.Data.length && imageData.Data[0])
        {
            endX = imageData.Data[0].length + startX;

            if (endX > Drawing.object.rawData.referenceImage[0].length) {
                endX = Drawing.object.rawData.referenceImage[0].length;
            }

            for (let i = startY; i < endY; i++) {
                let imageRow = imageData.Data[i - startY];
                if (Drawing.object.rawData.referenceImage[i])
                {
                    for (let j = startX; j < endX; j++) {
                        let item = imageRow[j - startX];
                        if (Drawing.object.rawData.referenceImage[i][j]) {
                            let partitionIndex = Drawing.object.rawData.referenceImage[i][j].partitionIndex;
                            Drawing.object.rawData.referenceImage[i][j] = { alphaValue: item.a, redValue: item.r, greenValue: item.g, blueValue: item.b, isBackGround: false, shapes: [], partitionIndex: partitionIndex };
                        }
                        else {
                            break;
                        }
                        
                    }
                }
                else {
                    break;
                }
            }
        }
        Drawing.object.updateAllPartitions();

    }
    Drawing.object.droppedImageUpdateInProgress = false;
};


setImageData() {
    let xmlHttpRequest = new XMLHttpRequest();
    xmlHttpRequest.onreadystatechange = function () {
        
    };
    xmlHttpRequest.open("POST", "/Png/SetImageData", false);
    let formData = new FormData();
    formData.append("imageContentData", JSON.stringify(Drawing.object.rawData.referenceImage));

    xmlHttpRequest.send(formData);
}

partitionDrawingBoard() {
    let drawingBoard = document.getElementById("drawingBoard");
    let height = drawingBoard.getBoundingClientRect().height;
    let width = drawingBoard.getBoundingClientRect().width;
    let partitionSize = 200;

    let partitions = [];
    let partitioningComplete = false;
    let partitionRows = Math.ceil(height / partitionSize);
    let partitionColumns = Math.ceil(width / partitionSize);
    drawingBoard.innerHTML = "";
    for (let i = 0; i < partitionRows; i++)
    {
        for (let j = 0; j < partitionColumns; j++)
        {
            let partition = { elementCount: 0, totalCount:0};
            partition.originX = partitionSize * j;
            partition.endX = (partition.originX + partitionSize - 1) >= width ? width - 1 : (partition.originX + partitionSize-1);
            partition.originY = partitionSize * i;
            partition.endY = (partition.originY + partitionSize - 1) >= height ? height - 1 : (partition.originY + partitionSize-1);


            let partitionId = "partition_".concat(partitions.length);
            partition.partitionElementId = partitionId;
            var partitionElement = "".concat("<div id='", partitionId, "' draggable='false' style='height:" + (partition.endY - partition.originY + 1) + "px; width:" + (partition.endX - partition.originX + 1)+"px; position:absolute; margin: 0px; padding: 0px; z-index:90;");
            partitionElement += " top: ".concat(partition.originY, "px; left: ", partition.originX);
            partitionElement += "px'></div>";

            drawingBoard.insertAdjacentHTML('beforeend', partitionElement);

            partitions.push(partition);
        }
    }

    let isValidRGBAItemFn = Drawing.object.isValidRGBAItem;
    for (let k = 0; k < partitions.length; k++)
    {
        let partition1 = partitions[k];
        for (let l = partition1.originX; l <= partition1.endX; l++)
        {
            for (let m = partition1.originY; m <= partition1.endY; m++)
            {
                if (!Drawing.object.rawData.referenceImage[m])
                {
                    Drawing.object.rawData.referenceImage[m] = [];
                }
                let rgba = Drawing.object.rawData.referenceImage[m][l];
                if (!(rgba && isValidRGBAItemFn(rgba.redValue) && isValidRGBAItemFn(rgba.greenValue) && isValidRGBAItemFn(rgba.blueValue) && isValidRGBAItemFn(rgba.alphaValue)))
                {
                    let backgroundColor = DrawingColor.object.currentBackgroundColorRGBA;
                    Drawing.object.rawData.referenceImage[m][l] = { alphaValue: backgroundColor.a, redValue: backgroundColor.r, greenValue: backgroundColor.g, blueValue: backgroundColor.b, isBackGround: true };
                }
                else {
                    Drawing.object.rawData.referenceImage[m][l] = { alphaValue: rgba.alphaValue, redValue: rgba.redValue, greenValue: rgba.greenValue, blueValue: rgba.blueValue, isBackGround: rgba.isBackGround };
                }
                Drawing.object.rawData.referenceImage[m][l].partitionIndex = k;
            }
        }
        partition1.partitionIndex = k;
    }

    Drawing.object.drawingBoardPartitions = partitions;
}

isValidRGBAItem(item) {
    return item && !isNaN(item);
}

incrementDrawingBoardPartitions(itemX, itemY)
{
    let partitionIndex = Drawing.object.rawData.referenceImage[itemY][itemX].partitionIndex;
    Drawing.object.drawingBoardPartitions[partitionIndex].elementCount++;
    Drawing.object.drawingBoardPartitions[partitionIndex].totalCount++;
    if (Drawing.object.drawingBoardPartitions[partitionIndex].totalCount > Drawing.object.drawMaxmumUpdateCount && !Drawing.object.drawingBoardPartitions[partitionIndex].hasPendingUpdate)
    {
        Drawing.object.drawingBoardPartitionsToUpdate[partitionIndex] = partitionIndex;
        Drawing.object.drawingBoardPartitions[partitionIndex].hasPendingUpdate = true;
    }
}

clearDrawingBoard() {
    DrawingColor.object.setElementWait("drawingBoard");
    Drawing.object.rawData.referenceImage = [];
    Drawing.object.initializeDrawingObject();
    if (DrawingBoard.object.drawingBoardDataExists()) {
        window.localStorage.setItem(DrawingBoard.object.DrawingBoardDataKey,"");
    }

    Drawing.object.partitionDrawingBoard();
    PngWorkerClient.object.callBacks = [];
    GridLinesElement.object.updateGridLinesElementBorderColor(false);
    DrawingColor.object.stopElementWait("drawingBoard");
}


}

class Eraser {
    constructor(drawingObject, drawingShapes) {
        Eraser.object = this;
        Eraser.object.drawingObject = drawingObject;
        Eraser.object.drawingShapes = drawingShapes;
        Eraser.object.eraserElementId = 'drawingBoardEraser';
        Eraser.object.drawingShapes.addEventListenersToShapeElement(Eraser.object.eraserElementId);
    }
    
    erase() {
        Eraser.object.isErasing = true;
        PincilSize.object.size = PincilSize.object.size*2;
        if (Drawing.object.eraseOrginX && Drawing.object.eraseOrginY && Drawing.object.drawStarted) {
            let currentDrawingColorRGBA = JSON.stringify(DrawingColor.object.currentDrawingColorRGBA);
            DrawingColor.object.currentDrawingColorRGBA = DrawingColor.object.currentBackgroundColorRGBA;

            let currentDrawingColor = JSON.stringify(DrawingColor.object.currentDrawingColor);
            DrawingColor.object.currentDrawingColor = DrawingColor.object.currentBackgroundColor;

            Drawing.object.eraseEndX = Drawing.object.mouseX;
            Drawing.object.eraseEndY = Drawing.object.mouseY;
            var relativeContainerElement = document.getElementById(Drawing.object.drawingElementId);
            Drawing.object.lineTo(Drawing.object.eraseOrginX, Drawing.object.eraseOrginY, Drawing.object.eraseEndX, Drawing.object.eraseEndY, relativeContainerElement);
            DrawingColor.object.currentDrawingColorRGBA = JSON.parse(currentDrawingColorRGBA);
            DrawingColor.object.currentDrawingColor = JSON.parse(currentDrawingColor);
        }
        else {
            Drawing.object.drawStarted = true;
        }
        Drawing.object.eraseOrginX = Drawing.object.mouseX;
        Drawing.object.eraseOrginY = Drawing.object.mouseY;
        Eraser.object.isErasing = false;
        PincilSize.object.size = PincilSize.object.size / 2;
    }
}

class PincilSize {
    constructor() {
        PincilSize.object = this;
        PincilSize.object.size = 1;
    }


    adjustData(size1Data) {
        let size = Math.floor(PincilSize.object.size / 2);
        if (PincilSize.object.size < 1)
        {
            return size1Data;
        }
        else {
            let data = size1Data;
            let dataInfo = [];
            if (data && data.length > 0) {
                for (let o = 0; o < data.length; o++) {
                    let item1 = data[o];
                    if (item1 && item1.x && item1.y) {
                        if (!dataInfo[item1.y]) {
                            dataInfo[item1.y] = [];
                        }
                        dataInfo[item1.y][item1.x] = item1;
                    }
                }

            
            if(dataInfo.length)
            {
                let originalData = JSON.parse(JSON.stringify(data));

                if (originalData.length)
                {
                    for (let p = 0; p < originalData.length; p++)
                    {
                        let item = originalData[p];

                        for (let k = item.y - size; k <= item.y + size; k++) {
                            for (let l = item.x - size; l <= item.x + size; l++) {
                                if (k >= 0 && l >= 0 && k !== item.y && l !== item.x) {
                                    let newItem = JSON.parse(JSON.stringify(item));
                                    newItem.x = l;
                                    newItem.y = k;
                                    if (!dataInfo[k]) {
                                        dataInfo[k] = [];
                                    }
                                    if (!dataInfo[k][l]) {
                                        dataInfo[k][l] = newItem;
                                        data.push(newItem);
                                    }
                                }
                            }
                        }
                    }
                }
            }
            }
            return data;
        }
    }

}

class DrawingBoardResizer {
    constructor() {
        DrawingBoardResizer.object = this;
        let drawingBoardResizer = document.getElementById('drawingBoardResizer');

        drawingBoardResizer.addEventListener('mouseenter', DrawingBoardResizer.object.drawingBoardResizerMouseEnter);
        drawingBoardResizer.addEventListener('mousedown', DrawingBoardResizer.object.drawingBoardResizerMouseDown);
        drawingBoardResizer.addEventListener('mouseleave', DrawingBoardResizer.object.drawingBoardResizerMouseLeave);

        let drawingBoardContainer = document.getElementById('drawingBoardContainer');

        DrawingBoardResizer.object.minDrawingBoardContainerWidth = 800;
        DrawingBoardResizer.object.minDrawingBoardContainerHeight = 515;

        DrawingBoardResizer.object.minDrawingBoardWidth = 754;
        DrawingBoardResizer.object.minDrawingBoardHeight = 469;

        DrawingBoardResizer.object.maxDrawingBoardWidth = 754 *1.5;
        DrawingBoardResizer.object.maxDrawingBoardHeight = 469 * 1.5;
    }
    
    drawingBoardResizerMouseEnter() {
            let drawingBoardResizer = document.getElementById("drawingBoardResizer");
            DrawingBoardResizer.object.originalCursor = drawingBoardResizer.style.cursor;
            drawingBoardResizer.style.cursor = 'nwse-resize';
    }

    drawingBoardResizerMouseLeave() {
        if (!DrawingBoardResizer.object.mouseDown)
        {
            let drawingBoardResizer = document.getElementById("drawingBoardResizer");
            drawingBoardResizer.style.cursor = DrawingBoardResizer.object.originalCursor;
        }
    }
    
    drawingBoardResizerMouseDown() {
        if (!Drawing.object.mouseDown)
        {
            DrawingBoardResizer.object.mouseDown = true;


            var drawingBoardContainer = document.getElementById('drawingBoardContainer');
            var drawingBoardResizerDiv = document.getElementById('drawingBoardResizerDiv');
            var drawingBoardResizerDivLimit = document.getElementById('drawingBoardResizerDivLimit');

            drawingBoardResizerDiv.style.display = 'block';
            var drawingBoardContainerRect = drawingBoardContainer.getBoundingClientRect();

            drawingBoardResizerDiv.style.height = drawingBoardContainerRect.height + 'px';
            drawingBoardResizerDiv.style.width = drawingBoardContainerRect.width + 'px';


            drawingBoardResizerDiv.style.top = drawingBoardContainerRect.top + 'px';
            drawingBoardResizerDiv.style.left = drawingBoardContainerRect.left + 'px';


            drawingBoardResizerDivLimit.style.top = drawingBoardContainerRect.top + 'px';
            drawingBoardResizerDivLimit.style.left = drawingBoardContainerRect.left + 'px';

            var htmlElement = document.getElementsByTagName('html')[0];
            htmlElement.addEventListener('mousemove', DrawingBoardResizer.object.fnTrackMouse);
            htmlElement.addEventListener('mouseup', DrawingBoardResizer.object.fnMouseUp);

        }
    }


    fnMouseUp() {
        DrawingBoardResizer.object.mouseDown = false;

        
        var htmlElement = document.getElementsByTagName('html')[0];
        try {
            htmlElement.removeEventListener('mouseup', DrawingBoardResizer.object.fnMouseUp);
        }
        catch (error1)
        {
            console.log(error1);
        }
        try {
            htmlElement.removeEventListener('mousemove', DrawingBoardResizer.object.fnTrackMouse);
        }
        catch (error2) {
            console.log(error2);
        }
        
       
        window.getSelection().removeAllRanges();

        var drawingBoard = document.getElementById('drawingBoard');
        var drawingBoardContainer = document.getElementById('drawingBoardContainer');
        var drawingBoardResizerDiv = document.getElementById('drawingBoardResizerDiv');

        if (DrawingBoardResizer.object.sizeUpdated)
        {
            var drawingBoardContainerRect = drawingBoardContainer.getBoundingClientRect();
            var drawingBoardResizerDivRect = drawingBoardResizerDiv.getBoundingClientRect();
            var drawingBoardRect = drawingBoard.getBoundingClientRect();

            var heightDifference = drawingBoardResizerDivRect.height - drawingBoardContainerRect.height;
            var widthDifference = drawingBoardResizerDivRect.width - drawingBoardContainerRect.width;

            if ((drawingBoardRect.height + heightDifference) >= DrawingBoardResizer.object.minDrawingBoardHeight && (drawingBoardRect.height + heightDifference) <= (DrawingBoardResizer.object.maxDrawingBoardHeight))
            {
                drawingBoard.style.height = Math.round(drawingBoardRect.height + heightDifference) + 'px';
            }

            if ((drawingBoardRect.width + widthDifference) >= DrawingBoardResizer.object.minDrawingBoardWidth && (drawingBoardRect.width + widthDifference) <= (DrawingBoardResizer.object.maxDrawingBoardWidth))
            {
                drawingBoard.style.width = Math.round(drawingBoardRect.width + widthDifference) + 'px';
            }
            DrawingColor.object.setElementWait("drawingBoard");
            drawingBoard.style.backgroundColor = DrawingColor.object.currentBackgroundColor;
            Drawing.object.partitionDrawingBoard();
            Drawing.object.updateAllPartitions();

        }

        drawingBoardResizerDiv.style.display = 'none';

        drawingBoardResizerDiv.style.height = 0 + 'px';
        drawingBoardResizerDiv.style.width = 0 + 'px';
        htmlElement.style.cursor = 'default';

        var drawingBoardResizerDivLimit = document.getElementById('drawingBoardResizerDivLimit');
        drawingBoardResizerDivLimit.style.height = '0px';
        drawingBoardResizerDivLimit.style.width = '0px';
        drawingBoardResizerDivLimit.style.display = 'none';
        DrawingBoardResizer.object.sizeUpdated = false;
    }


    fnTrackMouse(e) {
        if (e && e.buttons && e.buttons===1 && DrawingBoardResizer.object.mouseDown === true) {
            var htmlElement = document.getElementsByTagName('html')[0];
            htmlElement.style.cursor = 'nwse-resize';
            if (!e) {
                e = window.event;
            }
            if (!e) {
                return;
            }

            var xy = Drawing.object.getMouseXY(e);
            var drawingBoardContainer = document.getElementById('drawingBoardContainer');
            var rect = drawingBoardContainer.getBoundingClientRect();

            if (xy) {
                DrawingBoardResizer.object.mouseX = xy.x - rect.left;
                DrawingBoardResizer.object.mouseY = xy.y - rect.top;
            }

            var drawingBoard = document.getElementById('drawingBoard');
            var drawingBoardResizerDiv = document.getElementById('drawingBoardResizerDiv');
            
            var drawingBoardResizerDivRect = drawingBoardResizerDiv.getBoundingClientRect();
            var drawingBoardRect = drawingBoard.getBoundingClientRect();

            if ((DrawingBoardResizer.object.mouseX >= DrawingBoardResizer.object.minDrawingBoardContainerWidth) || (DrawingBoardResizer.object.mouseY >= DrawingBoardResizer.object.minDrawingBoardContainerHeight)) {

                if (DrawingBoardResizer.object.mouseX < DrawingBoardResizer.object.minDrawingBoardContainerWidth)
                {
                    DrawingBoardResizer.object.mouseX = DrawingBoardResizer.object.minDrawingBoardContainerWidth;
                }

                if (DrawingBoardResizer.object.mouseY < DrawingBoardResizer.object.minDrawingBoardContainerHeight)
                {
                    DrawingBoardResizer.object.mouseY = DrawingBoardResizer.object.minDrawingBoardContainerHeight;
                }

                drawingBoardResizerDiv.style.height = DrawingBoardResizer.object.mouseY +'px';
                drawingBoardResizerDiv.style.width = DrawingBoardResizer.object.mouseX + 'px';

                DrawingBoardResizer.object.sizeUpdated = true;

                var drawingBoardResizerDivLimit = document.getElementById('drawingBoardResizerDivLimit');
                drawingBoardResizerDivLimit.style.height = '0px';
                drawingBoardResizerDivLimit.style.width = '0px';
                drawingBoardResizerDivLimit.style.display = 'none';

                drawingBoardResizerDiv = document.getElementById('drawingBoardResizerDiv');
                drawingBoardContainer = document.getElementById('drawingBoardContainer');
                var drawingBoardContainerRect = drawingBoardContainer.getBoundingClientRect();
                drawingBoardResizerDivRect = drawingBoardResizerDiv.getBoundingClientRect();

                var heightDifference = drawingBoardResizerDivRect.height - drawingBoardContainerRect.height;
                var widthDifference = drawingBoardResizerDivRect.width - drawingBoardContainerRect.width;

                if (((drawingBoardRect.height + heightDifference) > (DrawingBoardResizer.object.maxDrawingBoardHeight)) || ((drawingBoardRect.width + widthDifference) > (DrawingBoardResizer.object.maxDrawingBoardWidth))) {
                    
                    drawingBoardResizerDivLimit.style.height = ((DrawingBoardResizer.object.maxDrawingBoardHeight) + 40) + 'px';
                    drawingBoardResizerDivLimit.style.width = ((DrawingBoardResizer.object.maxDrawingBoardWidth) + 40) + 'px';
                    drawingBoardResizerDivLimit.style.display = 'block';
                    drawingBoardResizerDivLimit.style.borderWidth = '3px';
                    if (((drawingBoardRect.height + heightDifference) < (DrawingBoardResizer.object.maxDrawingBoardHeight))) {
                        drawingBoardResizerDivLimit.style.borderBottomWidth = '0px';
                        drawingBoardResizerDivLimit.style.borderTopWidth = '0px';
                    }

                    if (((drawingBoardRect.width + widthDifference) < (DrawingBoardResizer.object.maxDrawingBoardWidth))) {
                        drawingBoardResizerDivLimit.style.borderRightWidth = '0px';
                        drawingBoardResizerDivLimit.style.borderLeftWidth = '0px';
                    }
                }
            }

        }
        else {
            DrawingBoardResizer.object.fnMouseUp();
        }
    };
    
}


class ColorFillElement
{
    constructor(drawingShapes) {
        ColorFillElement.object = this;
        ColorFillElement.object.FillColor = null;
        ColorFillElement.object.drawingShapes = drawingShapes;
        ColorFillElement.object.colorFillElementId = 'drawingBoardColorFill';
        ColorFillElement.object.drawingShapes.addEventListenersToShapeElement(ColorFillElement.object.colorFillElementId);
    }
    Fill(origin)
    {
        if (origin && origin.x && origin.y && Drawing.object.rawData.referenceImage[origin.y] && Drawing.object.rawData.referenceImage[origin.y][origin.x])
        {
            let originPoint = Drawing.object.rawData.referenceImage[origin.y][origin.x];
            let currentColorRGBA = DrawingColor.object.currentDrawingColorRGBA;
            if (!(originPoint.redValue === currentColorRGBA.r && originPoint.greenValue === currentColorRGBA.g && originPoint.blueValue === currentColorRGBA.b && originPoint.alphaValue === currentColorRGBA.a))
            {
                let result = colorFill.Fill({ referenceImage: Drawing.object.rawData.referenceImage, currentDrawingColorRGBA: currentColorRGBA, origin: origin });
            }
        }
    };
}

class GridLinesElement
{
    constructor(drawingShapes) {
        GridLinesElement.object = this;
        GridLinesElement.object.GridLinesColor = "";

        GridLinesElement.object.GridLinesColor = 'rgb(169, 169, 169)';
        GridLinesElement.object.GridLinesColorRGB = DrawingColor.object.getRGBAFromString(GridLinesElement.object.GridLinesColor);

        GridLinesElement.object.drawingShapes = drawingShapes;
        GridLinesElement.object.drawingBoardGridLinesElementId = 'drawingBoardGridLines';
        GridLinesElement.object.drawingShapes.addEventListenersToShapeElement(GridLinesElement.object.drawingBoardGridLinesElementId);

        document.getElementById(GridLinesElement.object.drawingBoardGridLinesElementId).addEventListener("click", GridLinesElement.object.AddRemoveGridLinesClick);
    }

    AddGridLines() {
        GridLinesElement.object.AddRemoveGridLines(false);
    }

    RemoveGridLines() {
        GridLinesElement.object.AddRemoveGridLines(false);
    }

    AddRemoveGridLines(isAddGridLines)
    {
        let backgroundColorRGB = DrawingColor.object.currentBackgroundColorRGBA;
        DrawingColor.object.setElementWait(Drawing.object.drawingElementId);

        let drawingBoard = document.getElementById(Drawing.object.drawingElementId);
        let imageWidth = Math.ceil(drawingBoard.clientWidth);
        let imageHeight = Math.ceil(drawingBoard.clientHeight);

        pngWorkerClient.postWorkerMessage({ partitions: Drawing.object.drawingBoardPartitions,  rawData: Drawing.object.rawData.referenceImage, imageHeight: imageHeight, imageWidth: imageWidth, backgroundColor: backgroundColorRGB, rawDataCount: Drawing.object.drawCount, gridLinesColorRGB: GridLinesElement.object.GridLinesColorRGB, messageId: isAddGridLines ? 3 : 4 }, function (imageData) { Drawing.object.allPartitionsUpdateCallBack(imageData);});

        Drawing.object.waitingForWorkerData = true;
        Drawing.object.allPartitionsUpdateInProgress = true;
    }

    AddRemoveGridLinesClick()
    {
        let element = document.getElementById("drawingBoardGridLines");
        if (element.style.borderColor === 'rgb(0, 0, 0)') {
            GridLinesElement.object.AddRemoveGridLines(true);
        }
        else {
            GridLinesElement.object.AddRemoveGridLines(false);
        }
    }

    updateGridLinesElementBorderColor(isAddingGridLines) {
        let element = document.getElementById("drawingBoardGridLines");

        if (isAddingGridLines)
        {
            element.style.borderColor = 'rgb(0, 0, 0)';
        }
        else {
            element.style.borderColor = 'rgb(255, 255, 255)';
        }

    }
}

class DrawingImageDownloadElement
{
    constructor(drawingShapes) {
        DrawingImageDownloadElement.object = this;
        
        DrawingImageDownloadElement.object.drawingShapes = drawingShapes;
        DrawingImageDownloadElement.object.drawingBoardDownloadImageElementId = 'drawingBoardDownloadImage';
        DrawingImageDownloadElement.object.drawingShapes.addEventListenersToShapeElement(DrawingImageDownloadElement.object.drawingBoardDownloadImageElementId, true);

        document.getElementById(DrawingImageDownloadElement.object.drawingBoardDownloadImageElementId).addEventListener("click", DrawingImageDownloadElement.object.DownloadDrawingImageClick);
    }


    DownloadDrawingImageClick() {
        console.log("Handling DownloadDrawingImageClick...");
        DrawingColor.object.setElementWait("drawingBoard");

        var drawingBoard = document.getElementById(Drawing.object.drawingElementId);
        var imageWidth = Math.ceil(drawingBoard.clientWidth);
        var imageHeight = Math.ceil(drawingBoard.clientHeight);

        console.log("Invoking postWorkerMessage...");
        pngWorkerClient.postWorkerMessage({ rawData: Drawing.object.rawData.referenceImage, imageHeight: imageHeight, imageWidth: imageWidth, backgroundColor: drawingColor.getRGBAFromString(DrawingColor.object.currentBackgroundColor), messageId: 1 }, function (imageData) { DrawingImageDownloadElement.object.DownloadDrawingImage(imageData); DrawingColor.object.stopElementWait("drawingBoard"); });
    }

    DownloadDrawingImage(imageData) {
        console.log("Handling DownloadDrawingImage...");
        var drawingBoard = document.getElementById(Drawing.object.drawingElementId);
        let style = drawingBoard.getAttribute("style");
        let styleItems = style.split(";");

        let backgroundImageData = imageData.imageData;
        

        if (backgroundImageData)
        {
            document.getElementById("imageFormImageData").value = backgroundImageData;
            document.getElementById("imageForm").submit();
        }

    }

}



