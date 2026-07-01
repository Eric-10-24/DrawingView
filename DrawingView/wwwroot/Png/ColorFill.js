
class ColorFill {
    constructor() {
        ColorFill.object = this;
        ColorFill.object.FillColor = null;
        ColorFill.object.index = 0;
        ColorFill.object.ColorFillInProgress = false;
    }

    Fill(colorFillData) {
        let object = ColorFill.object;
        ColorFill.object.index++;
        ColorFill.object.ColorFillInProgress = true;
        if (object.isValidColorFillData(colorFillData))
        {
            object.referenceImage = colorFillData.referenceImage;
            object.backGroundColor = {};
            object.backGroundColor.r = colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].redValue;
            object.backGroundColor.g = colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].greenValue;
            object.backGroundColor.b = colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].blueValue;
            object.backGroundColor.a = colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].alphaValue;

            object.FillColor = colorFillData.currentDrawingColorRGBA;
            let point = colorFillData.origin;
            point.direction = 0;
            let points = object.getSurroundingBackgroundPoints(point);
            object.MarkFillComplete(point);
            while (points && !isNaN(points.length) && points.length > 0) {
                point = points.pop();
                let newPoints = object.getSurroundingBackgroundPoints(point);
                object.unshiftArray(newPoints, points);
                object.MarkFillComplete(point);
            }

            ColorFill.object.ColorFillInProgress = false;
            return true;
        }
        return false;
    };

    isValidColorFillData(colorFillData)
    {
        return colorFillData.currentDrawingColorRGBA &&
           !isNaN(colorFillData.currentDrawingColorRGBA.r) &&
            !isNaN(colorFillData.currentDrawingColorRGBA.g) &&
            !isNaN(colorFillData.currentDrawingColorRGBA.b) &&
            !isNaN(colorFillData.currentDrawingColorRGBA.a) &&
            colorFillData.origin &&
            colorFillData.origin.x &&
            colorFillData.origin.y &&
            colorFillData.referenceImage &&
            colorFillData.referenceImage[colorFillData.origin.y] &&
            colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x] &&
            !isNaN(colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].redValue) &&
            !isNaN(colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].greenValue) &&
            !isNaN(colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].blueValue) &&
            !isNaN(colorFillData.referenceImage[colorFillData.origin.y][colorFillData.origin.x].alphaValue);
    };

    unshiftArray(leftArray, rightArray) {
        let object = ColorFill.object;

        if (leftArray && rightArray && !isNaN(leftArray.length) && !isNaN(rightArray.length)) {
            for (let i = 0; i < leftArray.length; i++) {
                rightArray.unshift(leftArray[i]);
            }
        }
        return rightArray;
    };

    getSurroundingBackgroundPoints(point) {
        let object = ColorFill.object;
        let points = [];
        if (object.isValidPoint(point) && !isNaN(point.direction) && point.direction >= 0) {
            let possiblePoints = [{ x: point.x, y: point.y + 1, direction: 1 }, { x: point.x + 1, y: point.y, direction: 2 }, { x: point.x, y: point.y - 1, direction: 3 }, { x: point.x - 1, y: point.y, direction: 4 }];
            if (object.isBackground(point)) {
                points = points.concat(object.getValidPoints(possiblePoints));
            }
            else {
                if (point.direction === 1) {
                    possiblePoints = [{ x: point.x + 1, y: point.y, direction: 2 }, { x: point.x, y: point.y - 1, direction: 3 }, { x: point.x - 1, y: point.y, direction: 4 }];
                    points = points.concat(object.getValidPoints(possiblePoints));
                }
                else if (point.direction === 2) {
                    possiblePoints = [{ x: point.x, y: point.y + 1, direction: 1 }, { x: point.x, y: point.y - 1, direction: 3 }, { x: point.x - 1, y: point.y, direction: 4 }];
                    points = points.concat(object.getValidPoints(possiblePoints));
                }
                else if (point.direction === 3) {
                    possiblePoints = [{ x: point.x, y: point.y + 1, direction: 1 }, { x: point.x + 1, y: point.y, direction: 2 }, { x: point.x - 1, y: point.y, direction: 4 }];
                    points = points.concat(object.getValidPoints(possiblePoints));
                }

                else if (point.direction === 4) {
                    possiblePoints = [{ x: point.x, y: point.y + 1, direction: 1 }, { x: point.x + 1, y: point.y, direction: 2 }, { x: point.x, y: point.y - 1, direction: 3 }];
                    points = points.concat(object.getValidPoints(possiblePoints));
                }
            }

            return points;
        }
    };

    getValidPoints(possiblePoints) {
        let object = ColorFill.object;
        let validPoints = [];
        if (possiblePoints && !isNaN(possiblePoints.length)) {
            for (let i = 0; i < possiblePoints.length; i++) {
                let possiblePoint = possiblePoints[i];
                if (object.isBackground(possiblePoint) && !object.IsMarkedForFill(possiblePoint)) {
                    object.MarkForFill(possiblePoint);
                    validPoints.push(possiblePoint);
                }
            }
        }
        return validPoints;
    };

    MarkForFill(point) {
        let object = ColorFill.object;
        if (object.isValidPoint(point) && object.isBackground(point)) {
            object.referenceImage[point.y][point.x].isMarkedForFill = true;
        }
    };

    IsMarkedForFill(point) {
        let object = ColorFill.object;
        if (object.isValidPoint(point) && object.isBackground(point)) {
            let isMarkedForFill = object.referenceImage[point.y][point.x].isMarkedForFill;
            return isMarkedForFill && isMarkedForFill === true;
        }
        return false;
    };

    MarkFillCompleteMultiple(points) {
        if (points && !isNaN(points.length)) {
            let object = ColorFill.object;
            for (var i = 0; i < points.length; i++) {
                var point = points[i];
                object.MarkFillComplete(point);
            }
        }
    };

    MarkFillComplete(point) {
        let object = ColorFill.object;
        let rgba = object.FillColor;
        if (object.isValidPoint(point) && object.isBackground(point)) {
            var currentPoint = object.referenceImage[point.y][point.x];
            currentPoint.isBackGround = false;
            currentPoint.redValue = rgba.r;
            currentPoint.greenValue = rgba.g;
            currentPoint.blueValue = rgba.b;
            currentPoint.alphaValue = rgba.a;
            delete currentPoint.isMarkedForFill;


            let partitionIndex = currentPoint.partitionIndex;
            let partition = Drawing.object.drawingBoardPartitions[partitionIndex];
            let className = "ColorFill_".concat(ColorFill.object.index);
            let partitionElement = document.getElementById(partition.partitionElementId);
            partitionElement.insertAdjacentHTML('beforeend', ColorFill.object.getPointContent(point.x - partition.originX, point.y - partition.originY, partitionIndex + "_" + ++partition.elementCount, className, ColorFill.object.FillColor));

            Drawing.object.drawUpdateCount += 1;
            Drawing.object.incrementDrawingBoardPartitions(point.x, point.y);
        }
    };

    isValidPoint(point) {
        let object = ColorFill.object;
        return point && point.x && point.y && !isNaN(point.x) && !isNaN(point.y) && point.x >= 0 && point.y >= 0 && object.referenceImage[point.y] && object.referenceImage[point.y][point.x];
    };

    isBackground(point) {
        let object = ColorFill.object;
        return object.isValidPoint(point) &&
            ((object.referenceImage[point.y][point.x].redValue === object.backGroundColor.r &&
            object.referenceImage[point.y][point.x].greenValue === object.backGroundColor.g &&
            object.referenceImage[point.y][point.x].blueValue === object.backGroundColor.b &&
            object.referenceImage[point.y][point.x].alphaValue === object.backGroundColor.a) || object.referenceImage[point.y][point.x].isGridLine);
    };


    getPointContent(x, y, id, className, color) {
        let rgbaString = "rgba(".concat(color.r,",", color.g,",", color.b,",", color.a,")");
        var linePoint = "".concat("<div id='point_", id, "' draggable='false' style='height: 1px; width: 1px; background-color:", rgbaString, "; position:absolute; margin: 0px; padding: 0px; z-index:100;");
        linePoint += " top: ".concat(Math.round(y), "px; left: ", Math.round(x));
        linePoint += "px' class='" + className + "'></div>";
        return linePoint;
    };
}


let colorFill = new ColorFill();