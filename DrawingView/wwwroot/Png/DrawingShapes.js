class DrawingShapes {

    constructor() {
        DrawingShapes.Circle = new Circle();
        DrawingShapes.Rectangle = new Rectangle();
        DrawingShapes.Square = new Square();
        DrawingShapes.Line = new Line();
        DrawingShapes.Ellipse = new Ellipse();
        DrawingShapes.Triangle = new Triangle();
        DrawingShapes.Heart = new Heart();
        DrawingShapes.Spade = new Spade();
        DrawingShapes.Diamond = new Diamond();
        DrawingShapes.Flower = new Flower();


        DrawingShapes.object = this;
        DrawingShapes.object.shapeSelected = false;
        DrawingShapes.object.selectedShape = "";
        DrawingShapes.object.shapeElementIds = ['drawingBoardCircle', 'drawingBoardEllipse', 'drawingBoardRectangle', 'drawingBoardSquare', 'drawingBoardLine', 'drawingBoardTriangle', 'drawingBoardHeart', 'drawingBoardSpade', 'drawingBoardDiamond', 'drawingBoardFlower'];

        for (var i = 0; i < DrawingShapes.object.shapeElementIds.length; i++)
        {
            DrawingShapes.object.addEventListenersToShapeElement(DrawingShapes.object.shapeElementIds[i]);
        }

        DrawingShapes.object.shapeIndex = [];
        DrawingShapes.object.shapeIndexCount = 0;
        DrawingShapes.object.replacedShapeData = [];
        DrawingShapes.object.pendingShapeData = [];

    }


    addEventListenersToShapeElement(elementId, excludeClickEvent) {
        let shapeElement = document.getElementById(elementId);
        shapeElement.addEventListener('mouseleave', function (e) { DrawingShapes.object.borderChangeOnMouseLeave(this); e.stopPropagation(); });
        shapeElement.addEventListener('mouseenter', function (e) { DrawingShapes.object.borderChangeOnMouseEnter(this); e.stopPropagation(); });
        if (!excludeClickEvent)
        {
            shapeElement.addEventListener('click', function () { DrawingShapes.object.shapeElementOnclick(this); });
        }
    }

    borderChangeOnMouseEnter(element) {
        element.style.borderWidth = (DrawingColor.object.getNumberValue(element.style.borderWidth) * 2) + 'px';

    }
    borderChangeOnMouseLeave(element) {
        element.style.borderWidth = (DrawingColor.object.getNumberValue(element.style.borderWidth) / 2) + 'px';
    }

    shapeElementOnclick(element) {
        let styleBorderColor = element.style.borderColor;
        NumberLetterShapeElements.object.onShapeElementClick();

        if (element.id === DrawingImageDownloadElement.object.drawingBoardDownloadImageElementId) {
            return;
        }
        if (element.id === GridLinesElement.object.drawingBoardGridLinesElementId) {
            document.getElementById(GridLinesElement.object.drawingBoardGridLinesElementId).style.borderColor = element.style.borderColor === 'rgb(0, 0, 0)' ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)';
            return;
        }
        if (styleBorderColor === 'rgb(0, 0, 0)')
        {
            element.style.borderColor = 'rgb(255, 255, 255)';
            DrawingShapes.object.shapeSelected = false;
            DrawingShapes.object.selectedShape = "";
            Drawing.object.selectedShapeId = "";
        }
        else {
            for (var i = 0; i < DrawingShapes.object.shapeElementIds.length; i++) {
                let id = DrawingShapes.object.shapeElementIds[i];
                let element1 = document.getElementById(id);
                element1.style.borderColor = 'rgb(255, 255, 255)';
            }

            document.getElementById(Eraser.object.eraserElementId).style.borderColor = 'rgb(255, 255, 255)';
            document.getElementById(ColorFillElement.object.colorFillElementId).style.borderColor = 'rgb(255, 255, 255)';

            element.style.borderColor = 'rgb(0, 0, 0)';
            DrawingShapes.object.shapeSelected = true;
            DrawingShapes.object.selectedShape = element.getAttribute('shape');
            DrawingShapes.object.shapeIndexCount++;
            DrawingShapes.object.shapeIndex.push(DrawingShapes.object.shapeIndexCount);
            Drawing.object.selectedShapeId = element.id;
           
            
            NumberLetterShapeElements.object.onNumberLetterElementClicked(element);
        }
        
    }

    draw() {
            if (Drawing.object.shapeOrginX && Drawing.object.shapeOrginY && Drawing.object.drawStarted) {
                Drawing.object.shapeEndX = Drawing.object.mouseX;
                Drawing.object.shapeEndY = Drawing.object.mouseY;

                let origin1 = { x: Drawing.object.shapeOrginX, y: Drawing.object.shapeOrginY };
                let end1 = { x: Drawing.object.shapeEndX, y: Drawing.object.shapeEndY };
                let shapeData = [];
                if (NumberLetterShapeElements.object.SelectedNumberLetterShape)
                {
                    shapeData = pincilSize.adjustData(NumberLetterShapeElements.object.getDrawingShapeData({ origin: origin1, end: end1 }));
                }
                else {
                    if (DrawingShapes.object.selectedShape)
                    {
                        shapeData = pincilSize.adjustData(DrawingShapes[DrawingShapes.object.selectedShape].getDrawingShapeData({ origin: origin1, end: end1 }));
                    }
                }
                
                if (shapeData && shapeData.length)
                {
                    DrawingShapes.object.updateShape(shapeData, DrawingShapes.object.selectedShape);
                }
            }
            else {
                Drawing.object.shapeOrginX = Drawing.object.mouseX;
                Drawing.object.shapeOrginY = Drawing.object.mouseY;
                Drawing.object.drawStarted = true;
            }
    };

    updateShape(shapeData, shapeType) {
        let className = DrawingShapes.object.selectedShape.concat("_shape_", DrawingShapes.object.shapeIndexCount);
        let currentShapeContentItems = document.getElementsByClassName(className);
        if (currentShapeContentItems.length)
        {
            while (currentShapeContentItems.length) {
                let item = currentShapeContentItems[currentShapeContentItems.length - 1];
                let idFragments = item.id.split("_");
                let partitionIndex1 = idFragments[idFragments.length-2];
                let partition1 = Drawing.object.drawingBoardPartitions[partitionIndex1];
                partition1.elementCount--;
                item.remove();
                Drawing.object.drawUpdateCount -= 1;
            }
        }
        
        let drawingBoard = document.getElementById(Drawing.object.drawingElementId);
       
        DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount] = [];
        for (var i = 0; i < shapeData.length; i++)
        {
            var point = shapeData[i];
            if (point && point.x && point.y && !isNaN(point.x) && !isNaN(point.y))
            {
                var rgba = DrawingColor.object.currentDrawingColorRGBA;
                let item = { x: Math.round(point.x), y: Math.round(point.y), rgba: rgba, shape: shapeType.concat(DrawingShapes.object.shapeIndexCount) };


                if (Drawing.object.rawData.referenceImage[item.y] && Drawing.object.rawData.referenceImage[item.y][item.x])
                {
                    DrawingShapes.object.pendingShapeData[DrawingShapes.object.shapeIndexCount].push(item);
                    if (item && item.x && item.y && item.shape && item.rgba && Drawing.object.rawData.referenceImage[item.y] && Drawing.object.rawData.referenceImage[item.y][item.x]) {

                        let partitionIndex = Drawing.object.rawData.referenceImage[item.y][item.x].partitionIndex;
                        let partition = Drawing.object.drawingBoardPartitions[partitionIndex];
                        Drawing.object.drawUpdateCount += 1;

                        let partitionElement = document.getElementById(partition.partitionElementId);

                        partitionElement.insertAdjacentHTML('beforeend', DrawingShapes.object.getPointContent(item.x - partition.originX, item.y - partition.originY, partitionIndex +"_"+ ++partition.elementCount, className));

                    }
                }
            }
        }
        
    };

    getPointContent(x, y, id, className) {
        var linePoint = "".concat("<div id='point_", id, "' draggable='false' style='height: 1px; width: 1px; background-color:", DrawingColor.object.currentDrawingColor, "; position:absolute; margin: 0px; padding: 0px; z-index:100;");
        linePoint += " top: ".concat(Math.round(y), "px; left: ", Math.round(x));
        linePoint += "px' class='" + className +"'></div>";
        return linePoint;
    };
}


class DrawingShape {

    getDrawingShapeData(drawingData) {

    }

    
}

class Circle extends DrawingShape {

    getDrawingShapeData(drawingData) {
        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y)
        {
            let origin = drawingData.origin;
            let end = drawingData.end;
            let center = {};
            
            center.x = (origin.x) + ((end.x - origin.x) / 2);
            center.y = (origin.y) + ((end.y - origin.y) / 2);

            let circleData = [];
            let circleData1 = [];
            
            if (Math.round(center.x) !== origin.x && Math.round(center.y) !== origin.y && Math.round(center.x) !== end.x && Math.round(center.y) !== end.y) {

                let radius = Math.sqrt(Math.pow(center.x - end.x, 2) + Math.pow(center.y - end.y, 2));
                
                for (let i = 0; i < 360; i = i + 0.01) {
                    let c = Math.cos(i);
                    let s = Math.sin(i);

                    let x = Math.ceil((radius * c) + center.x);
                    let y = Math.ceil((radius * s) + center.y);

                    if (!circleData1[y]) {
                        circleData1[y] = [];
                    }
                    if (!circleData1[y][x]) {
                        circleData.push({ x: x, y: y });
                        circleData1[y][x] = { x: x, y: y };
                    }
                }

            }

            return circleData;
        }

        return [];
    }

}

class Rectangle extends DrawingShape {

    getDrawingShapeData(drawingData) {
        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {
            let origin = drawingData.origin;
            let end = drawingData.end;
            let rectangleData = [];

            var indexOriginX = origin.x > end.x ? end : origin;
            var indexEndX = origin.x > end.x ? origin : end;

            

            for (var i = indexOriginX.x; i <= indexEndX.x; i++)
            {
                rectangleData.push({ x: i, y: indexOriginX.y });
                if (indexOriginX.y !== indexEndX.y);
                {
                    rectangleData.push({ x: i, y: indexEndX.y});
                }
            }


            var indexOriginY = origin.y > end.y ? end : origin;
            var indexEndY = origin.y > end.y ? origin : end;

            for (var i1 = indexOriginY.y; i1 <= indexEndY.y; i1++) {
                rectangleData.push({ x: indexOriginY.x, y: i1 });
                if (indexOriginY.y !== indexEndY.y);
                {
                    rectangleData.push({ x: indexEndY.x, y: i1 });
                }
            }
            return rectangleData;
        }
        return [];
        }

}


class Square extends DrawingShape {
    
    getDrawingShapeData(drawingData) {
        let rectangle = new Rectangle();
        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {

            let origin = drawingData.origin;
            let end = drawingData.end;

            if (Math.abs(origin.x - end.x) > Math.abs(origin.y - end.y))
            {
                let newEndX = origin.x > end.x ? (origin.x - (Math.abs(origin.y - end.y))) : (origin.x + (Math.abs(origin.y - end.y)));
                let newEndY = origin.y > end.y ? (origin.y - (Math.abs(origin.y - end.y))) : (origin.y + (Math.abs(origin.y - end.y)));
                let newEnd = { x: newEndX, y: newEndY };
                return rectangle.getDrawingShapeData({ origin: origin, end: newEnd });
            }

            else if (Math.abs(origin.x - end.x) < Math.abs(origin.y - end.y)) {
                let newEndX = origin.x > end.x ? (origin.x - (Math.abs(origin.x - end.x))) : (origin.x + (Math.abs(origin.x - end.x)));
                let newEndY = origin.y > end.y ? (origin.y - (Math.abs(origin.x - end.x))) : (origin.y + (Math.abs(origin.x - end.x)));
                let newEnd = { x: newEndX, y: newEndY };
                return rectangle.getDrawingShapeData({ origin: origin, end: newEnd }); 
            }
            else {
                return rectangle.getDrawingShapeData(drawingData);
            }
        }
        return [];
    }

}


class Ellipse extends DrawingShape {

    getDrawingShapeData(drawingData) {
        
        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {

            let origin = drawingData.origin;
            let end = drawingData.end;

            let center = {};
            
            center.x = (origin.x) + ((end.x - origin.x) / 2);
            center.y = (origin.y) + ((end.y - origin.y) / 2);

            let rotation = 0;

            if (origin.y !== end.y)
            {
                let h = Math.sqrt(Math.pow(center.x - end.x, 2) + Math.pow(center.y - end.y, 2));
                let c1 = (end.x - center.x) / h;
                let s = (end.y - center.y) / h;

                rotation = Math.atan(s/c1);

                let e = 0.9;
                let a1 = Math.abs(end.x - center.x);
                let b1 = Math.abs(end.y - center.y);

                let a, b, c;

                if (a1 > b1)
                {
                    a = a1;
                }
                else {
                    a = b1;
                }
                c = e * a;
                b = Math.sqrt(Math.pow(a, 2) - Math.pow(c, 2));


                let indexOrigin = center.x - h;
                let indexEnd = center.x + h;
                let ellipseData1 = [];
                let ellipseData = [];
                for (let i = indexOrigin; i <= indexEnd; i = i + 0.01) {
                    let dataItem1 = {}
                    let dataItem2 = {}
                    dataItem1.x = Math.round(i);
                    dataItem2.x = Math.round(i);


                    let A = (Math.pow(Math.cos(rotation), 2) / (Math.pow(a, 2))) + (Math.pow(Math.sin(rotation), 2) / (Math.pow(b, 2)));

                    let B = 2 * Math.cos(rotation) * Math.sin(rotation) * ((1 / (Math.pow(a, 2))) - (1 / (Math.pow(b, 2))));

                    let C = (Math.pow(Math.cos(rotation), 2) / (Math.pow(b, 2))) + (Math.pow(Math.sin(rotation), 2) / (Math.pow(a, 2)));


                    let h1 = center.x;
                    let k = center.y;

                    let A1 = C;

                    let B1 = (B * i) - ((2 * C * k) + (B * h1));

                    let C1 = (A * (Math.pow(i, 2))) - (((2 * A * h1) + (k * B)) * i) + ((A*Math.pow(h1,2))+(B*h1*k) +(C*Math.pow(k,2)) - 1);

                    if (A1 === 0)
                    {
                        dataItem1.y = (-C1 / B1);
                    }
                    else {
                        dataItem1.y = Math.round((Math.sqrt(Math.pow(B1,2) - (4*A1*C1)) - B1)/(2*A1));
                        dataItem2.y = Math.round((-Math.sqrt(Math.pow(B1, 2) - (4 * A1 * C1)) - B1) / (2 * A1));

                    }
                    
                    if (!isNaN(dataItem1.y))
                    {
                        if (!ellipseData1[dataItem1.y]) {
                            ellipseData1[dataItem1.y] = [];
                        }

                        if (!ellipseData1[dataItem1.y][dataItem1.x]) {
                            ellipseData1[dataItem1.y][dataItem1.x] = dataItem1;
                            ellipseData.push(dataItem1);
                        }
                    }
                    
                    if(!isNaN(dataItem2.y))
                    {
                        if (!ellipseData1[dataItem2.y]) {
                            ellipseData1[dataItem2.y] = [];
                        }

                        if (!ellipseData1[dataItem2.y][dataItem2.x]) {
                            ellipseData1[dataItem2.y][dataItem2.x] = dataItem2;
                            ellipseData.push(dataItem2);
                        }
                    }

                }
                return ellipseData;
            }



            
        }
        
        return [];
    }

}


class Triangle extends DrawingShape {

    getDrawingShapeData(drawingData) {

        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {

            let origin = drawingData.origin;
            let end = drawingData.end;
            
            let end1 = {};
            end1.x = ((Math.abs(end.x - origin.x)) / 2) + origin.x;
            end1.y = origin.y - ((Math.abs(origin.x - end.x)));

            let line = new Line();

            let data1 = line.getDrawingShapeData({ origin: end1, end: end });
            let data2 = line.getDrawingShapeData({ origin: origin, end: end1 });
            let data3 = line.getDrawingShapeData({ origin: origin, end: end });

            let triangleData = [];


            if (data1 && data1.length && data2 && data2.length && data3 && data3.length) {
                for (var i = 0; i < data1.length; i++)
                {
                    if (data1[i].x && data1[i].y && data1[i].x > 0 && data1[i].y > 0)
                    {
                        triangleData.push(data1[i]);
                    }
                }

                for (var i1 = 0; i1 < data2.length; i1++) {
                    if (data2[i1].x && data2[i1].y && data2[i1].x > 0 && data2[i1].y > 0) {
                        triangleData.push(data2[i1]);
                    }
                }

                for (var i2 = 0; i2 < data3.length; i2++) {
                    if (data3[i2].x && data3[i2].y && data3[i2].x > 0 && data3[i2].y > 0) {
                        triangleData.push(data3[i2]);
                    }
                }
            }

            return triangleData;
        }
        

        return [];
    }

}


class Line extends DrawingShape {

    getDrawingShapeData(drawingData) {

        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {
            
            let origin = drawingData.origin;
            let end = drawingData.end;
            let lineData = [];
            let lineData1 = [];
            if ((end.x !== origin.x) || (end.y !== origin.y)) {

                let h = Math.sqrt(Math.pow(origin.x - end.x, 2) + Math.pow(origin.y - end.y, 2));
                let c = (end.x - origin.x) / h;
                let s = (end.y - origin.y) / h;

                for (let i = 0; i < h; i = i + 1)
                {
                    let x = Math.ceil((i * c) + origin.x);
                    let y = Math.ceil((i * s) + origin.y);

                    if (!lineData1[y])
                    {
                        lineData1[y] = [];
                    }
                    if (!lineData1[y][x]) {
                        lineData.push({ x: x, y: y });
                        lineData1[y][x] = { x: x, y: y };
                    }
                }

            }
            
            return lineData;
        }

        return [];
    }

}



class Heart extends DrawingShape
{
    getDrawingShapeData(drawingData) {

        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {
            
            let origin = drawingData.origin;
            let end = drawingData.end;
            let center = {};

            center.x = (origin.x) + ((end.x - origin.x) / 2);
            center.y = (origin.y) + ((end.y - origin.y) / 2);

            let scale = Math.sqrt(Math.pow((center.x - origin.x), 2) + Math.pow((center.y - origin.y), 2))/4;

            let heartData = [];
            let heartData1 = [];

            if (Math.round(center.x) !== origin.x && Math.round(center.y) !== origin.y && Math.round(center.x) !== end.x && Math.round(center.y) !== end.y) {
                
                for (let i = 0; i < 360; i = i + 0.01) {
                    let x1 = 16 * Math.pow(Math.sin(i), 3);

                    let y1 = -(13 * Math.cos(i)) + (5 * Math.cos(2 * i)) + (Math.cos(4 * i));

                    let x = Math.round(x1 * scale + origin.x);
                    let y = Math.round(y1 * scale + origin.y);

                    if (!heartData1[y]) {
                        heartData1[y] = [];
                    }
                    if (!heartData1[y][x]) {
                        heartData.push({ x: x, y: y });
                        heartData1[y][x] = { x: x, y: y };
                    }
                }

            }
            
            return heartData;
        }

        return [];

    }
}



class Spade extends DrawingShape {
    getDrawingShapeData(drawingData) {

        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {

            let origin = drawingData.origin;
            let end = drawingData.end;
            let center = {};

            center.x = (origin.x) + ((end.x - origin.x) / 2);
            center.y = (origin.y) + ((end.y - origin.y) / 2);

            let scale = Math.sqrt(Math.pow((center.x - origin.x), 2) + Math.pow((center.y - origin.y), 2));

            let spadeData = [];
            let spadeData1 = [];

            let lastItem1;

            if (Math.round(center.x) !== origin.x && Math.round(center.y) !== origin.y && Math.round(center.x) !== end.x && Math.round(center.y) !== end.y) {
                for (let i = 0; i < 6.283185; i = i + 0.001) {
                    let x1 = 16 * Math.pow(Math.sin(i), 3);

                    let y1 = (13 * Math.cos(i)) - (5 * Math.cos(2 * i)) - (Math.cos(4 * i));

                    let x = Math.round(x1 * scale + center.x);
                    let y = Math.round(y1 * scale + center.y);


                    if (!spadeData1[y]) {
                        spadeData1[y] = [];
                    }
                    if (!spadeData1[y][x]) {
                        spadeData.push({ x: x, y: y });
                        
                        spadeData1[y][x] = { x: x, y: y };
                    }
                }

                lastItem1 = {};
                let x1 = 16 * Math.pow(Math.sin(6.106209), 3);
                let y1 = (13 * Math.cos(6.106209)) - (5 * Math.cos(2 * 6.106209)) - (Math.cos(4 * 6.106209));

                lastItem1.x = Math.round(x1 * scale + center.x);
                lastItem1.y = Math.round(y1 * scale + center.y);

                if (spadeData.length && lastItem1)
                {
                    if (lastItem1)
                    {
                        let line = new Line();

                        let end1 = {}, end2 = {};
                        let scale1 = scale * 4;
                        end1.y = lastItem1.y + scale1 +10;
                        end2.y = lastItem1.y + scale1 + 10;

                        end1.x = lastItem1.x - scale1;
                        end2.x = lastItem1.x + scale1;

                        let data1 = line.getDrawingShapeData({ origin: end1, end: end2 });
                        let data2 = line.getDrawingShapeData({ origin: lastItem1, end: end1 });
                        let data3 = line.getDrawingShapeData({ origin: lastItem1, end: end2 });

                        
                        if (data1 && data1.length && data2 && data2.length && data3 && data3.length) {
                            for (var i = 0; i < data1.length; i++) {
                                if (data1[i].x && data1[i].y && data1[i].x > 0 && data1[i].y > 0) {
                                    spadeData.push(data1[i]);
                                }
                            }

                            for (var i1 = 0; i1 < data2.length; i1++) {
                                if (data2[i1].x && data2[i1].y && data2[i1].x > 0 && data2[i1].y > 0) {
                                    spadeData.push(data2[i1]);
                                }
                            }

                            for (var i2 = 0; i2 < data3.length; i2++) {
                                if (data3[i2].x && data3[i2].y && data3[i2].x > 0 && data3[i2].y > 0) {
                                    spadeData.push(data3[i2]);
                                }
                            }
                        }


                        if (data2 && data2.length && data3 && data3.length)
                        {
                            let intersectionItem1 = {};
                            let intersectionItem2 = {};
                            let i1 = 5.820000000000278;
                            let x1 = 16 * Math.pow(Math.sin(i1), 3);
                            let y1 = (13 * Math.cos(i1)) - (5 * Math.cos(2 * i1)) - (Math.cos(4 * i1));

                            intersectionItem1.x = Math.round(x1 * scale + center.x);
                            intersectionItem1.y = Math.round(y1 * scale + center.y);

                            let i2 = 0.3970000000000003;
                            let x2 = 16 * Math.pow(Math.sin(i2), 3);
                            let y2 = (13 * Math.cos(i2)) - (5 * Math.cos(2 * i2)) - (Math.cos(4 * i2));

                            intersectionItem2.x = Math.round(x2 * scale + center.x);
                            intersectionItem2.y = Math.round(y2 * scale + center.y);



                            let x3 = intersectionItem1.x + 1;
                            let x4 = intersectionItem2.x -1;

                            let i = spadeData.length-1;
                            while (spadeData[i])
                            {
                                if (spadeData[i].x >= x3 && spadeData[i].x <= x4 && spadeData[i].y >= center.y && spadeData[i].y <= end1.y )
                                {
                                    spadeData.splice(i, 1);
                                }

                                i--;
                            }
                        }
                    }
                }

            }

            return spadeData;
        }

        return [];

    }
}


class Flower extends DrawingShape {

    getDrawingShapeData(drawingData) {
        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {
            let origin = drawingData.origin;
            let end = drawingData.end;
            let center = {};

            center.x = (origin.x) + ((end.x - origin.x) / 2);
            center.y = (origin.y) + ((end.y - origin.y) / 2);

            let flowerData = [];
            let flowerData1 = [];

            if (Math.round(center.x) !== origin.x && Math.round(center.y) !== origin.y && Math.round(center.x) !== end.x && Math.round(center.y) !== end.y) {

                let radius = Math.sqrt(Math.pow(center.x - end.x, 2) + Math.pow(center.y - end.y, 2));


                for (let i = -0.9801853071794806; i < 4.12; i = i + 0.001) {
                    let c = Math.cos(i);
                    let s = -Math.sin(i);

                    let x = Math.ceil((radius * c) + center.x);
                    let y = Math.ceil((radius * s) + center.y);


                    if (!flowerData1[y]) {
                        flowerData1[y] = [];
                    }
                    if (!flowerData1[y][x]) {
                        flowerData.push({ x: x, y: y });
                        flowerData1[y][x] = { x: x, y: y };
                    }
                }

                let center1 = {};
                let c1 = Math.cos(4.712389);
                let s1 = Math.sin(4.712389);

                center1.x = Math.ceil((radius * c1) + center.x) + (0.8 * radius);
                center1.y = Math.ceil((radius * s1) + center.y) + (radius*2.8);
                for (let i = 1.295; i < 5.65; i = i + 0.001) {
                    let c = -Math.cos(i);
                    let s = -Math.sin(i);

                    let x = Math.ceil((radius * c) + center1.x);
                    let y = Math.ceil((radius * s) + center1.y);



                    if (!flowerData1[y]) {
                        flowerData1[y] = [];
                    }
                    if (!flowerData1[y][x]) {
                        flowerData.push({ x: x, y: y });
                        flowerData1[y][x] = { x: x, y: y };
                    }
                }

                center1.x = center1.x - (1.6*radius);
                for (let i = -2.49; i < 1.8269999999999096; i= i + 0.001) {
                    let c = -Math.cos(i);
                    let s = -Math.sin(i);

                    let x = Math.ceil((radius * c) + center1.x);
                    let y = Math.ceil((radius * s) + center1.y);


                    if (!flowerData1[y]) {
                        flowerData1[y] = [];
                    }
                    if (!flowerData1[y][x]) {
                        flowerData.push({ x: x, y: y });
                        flowerData1[y][x] = { x: x, y: y };
                    }
                }

                let i1 = -2.49;
                let lastItem1 = {};
                let c = -Math.cos(i1);
                let s = -Math.sin(i1);

                lastItem1.x = Math.ceil((radius * c) + center1.x);
                lastItem1.y = Math.ceil((radius * s) + center1.y);


                if (flowerData.length && lastItem1) {
                    if (lastItem1) {
                        let line = new Line();

                        let end1 = {}, end2 = {};
                        let scale1 = radius*0.8;
                        end1.y = lastItem1.y + scale1 + 5;
                        end2.y = lastItem1.y + scale1 + 5;

                        end1.x = lastItem1.x - scale1;
                        end2.x = lastItem1.x + scale1;

                        let data1 = line.getDrawingShapeData({ origin: end1, end: end2 });
                        let data2 = line.getDrawingShapeData({ origin: lastItem1, end: end1 });
                        let data3 = line.getDrawingShapeData({ origin: lastItem1, end: end2 });


                        if (data1 && data1.length && data2 && data2.length && data3 && data3.length) {
                            for (var i = 0; i < data1.length; i++) {
                                if (data1[i].x && data1[i].y && data1[i].x > 0 && data1[i].y > 0) {
                                    flowerData.push(data1[i]);
                                }
                            }

                            for (var i2 = 0; i2 < data2.length; i2++) {
                                if (data2[i2].x && data2[i2].y && data2[i2].x > 0 && data2[i2].y > 0) {
                                    flowerData.push(data2[i2]);
                                }
                            }

                            for (var i4 = 0; i4 < data3.length; i4++) {
                                if (data3[i4].x && data3[i4].y && data3[i4].x > 0 && data3[i4].y > 0) {
                                    flowerData.push(data3[i4]);
                                }
                            }
                        }


                        if (data2 && data2.length && data3 && data3.length) {
                            let intersectionItem1 = {};
                            let intersectionItem2 = {};
                            let i3 = 5.423000000000177;


                            let c = -Math.cos(i3);
                            let s = -Math.sin(i3);

                            intersectionItem1.x = Math.ceil((radius * c) + center1.x);
                            intersectionItem1.y = Math.ceil((radius * s) + center1.y);

                            let i2 = -2.31000000000002;

                            let c2 = -Math.cos(i2);
                            let s2 = -Math.sin(i2);


                            center1.x = Math.ceil((radius * c1) + center.x) + (0.8 * radius);

                            intersectionItem2.x = Math.ceil((radius * c2) + center1.x);
                            intersectionItem2.y = Math.ceil((radius * s2) + center1.y);
                            
                            
                            let x3 = intersectionItem1.x + 1;
                            let x4 = intersectionItem2.x - 1;

                            if (radius > 40)
                            {
                                console.log(radius);
                            }

                            let i = flowerData.length - 1;
                            while (flowerData[i]) {
                                if (flowerData[i].x >= x3 && flowerData[i].x <= x4 && flowerData[i].y >= center1.y && flowerData[i].y < intersectionItem2.y && flowerData[i].y < intersectionItem1.y) {
                                    flowerData.splice(i, 1);
                                }

                                i--;
                            }
                        }
                    }
                }



            }

            return flowerData;
        }

        return [];
    }
}


class Diamond extends DrawingShape {

    getDrawingShapeData(drawingData) {

        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y) {

            let origin = drawingData.origin;
            let end = drawingData.end;
            
            end.y = origin.y;

            let end1 = {};
            let end2 = {};

            end1.x = ((Math.abs(end.x - origin.x)) / 2) + (end.x > origin.x ? origin.x : end.x);
            end2.y = origin.y + ((Math.abs(origin.x - end.x)));


            end2.x = ((Math.abs(end.x - origin.x)) / 2) + (end.x > origin.x ?  origin.x : end.x);
            end1.y = origin.y - ((Math.abs(origin.x - end.x)));


            let line = new Line();

            let data1 = line.getDrawingShapeData({ origin: end1, end: end });
            let data2 = line.getDrawingShapeData({ origin: origin, end: end1 });
            let data3 = line.getDrawingShapeData({ origin: end2, end: end });
            let data4 = line.getDrawingShapeData({ origin: origin, end: end2 });

            let DiamondData = [];


            if (data1 && data1.length && data2 && data2.length && data3 && data3.length) {
                for (var i = 0; i < data1.length; i++) {
                    if (data1[i].x && data1[i].y && data1[i].x > 0 && data1[i].y > 0) {
                        DiamondData.push(data1[i]);
                    }
                }

                for (var i1 = 0; i1 < data2.length; i1++) {
                    if (data2[i1].x && data2[i1].y && data2[i1].x > 0 && data2[i1].y > 0) {
                        DiamondData.push(data2[i1]);
                    }
                }

                for (var i2 = 0; i2 < data3.length; i2++) {
                    if (data3[i2].x && data3[i2].y && data3[i2].x > 0 && data3[i2].y > 0) {
                        DiamondData.push(data3[i2]);
                    }
                }

                for (var i3 = 0; i3 < data4.length; i3++) {
                    if (data4[i3].x && data4[i3].y && data4[i3].x > 0 && data4[i3].y > 0) {
                        DiamondData.push(data4[i3]);
                    }
                }
            }

            return DiamondData;
        }


        return [];
    }
}
