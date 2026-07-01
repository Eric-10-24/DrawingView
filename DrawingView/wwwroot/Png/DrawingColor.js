class DrawingColor {
    constructor() {
        DrawingColor.object = this;
        DrawingColor.object.misMatchingItemsData = JSON.parse('[]');

        DrawingColor.object.waitImageAnimateIntervalId;
        DrawingColor.object.waitImageIdCount = 0;
        DrawingColor.object.colorToSelect = 0;
        DrawingColor.object.previousColorElementIndex = 0;
        DrawingColor.object.currentDrawingColor = 'rgba(169, 169, 169,1)';
        DrawingColor.object.currentDrawingColorRGBA = DrawingColor.object.getRGBAFromString('rgba(169, 169, 169,1)');

        DrawingColor.object.currentBackgroundColor = 'rgba(255, 255, 240,1)';
        DrawingColor.object.currentBackgroundColorRGBA = DrawingColor.object.getRGBAFromString('rgba(255, 255, 240,1)');

        DrawingColor.object.colors = "RGB(255,192,203);RGB(255,182,193);RGB(255, 105, 180);RGB(255, 20, 147);RGB(219, 112, 147);RGB(199, 21, 133);RGB(255, 160, 122);RGB(250, 128, 114);RGB(233, 150, 122);RGB(240, 128, 128);RGB(205, 92, 92);RGB(220, 20, 60);RGB(178, 34, 34);RGB(139, 0, 0);RGB(255, 0, 0);RGB(255, 69, 0);RGB(255, 99, 71);RGB(255, 127, 80);RGB(255, 140, 0);RGB(255, 165, 0);RGB(255, 255, 0);RGB(255, 255, 224);RGB(255, 250, 205);RGB(250, 250, 210);RGB(255, 239, 213);RGB(255, 228, 181);RGB(255, 218, 185);RGB(238, 232, 170);RGB(240, 230, 140);RGB(189, 183, 107);RGB(255, 215, 0);RGB(255, 248, 220);RGB(255, 235, 205);RGB(255, 228, 196);RGB(255, 222, 173);RGB(245, 222, 179);RGB(222, 184, 135);RGB(210, 180, 140);RGB(188, 143, 143);RGB(244, 164, 96);RGB(218, 165, 32);RGB(184, 134, 11);RGB(205, 133, 63);RGB(210, 105, 30);RGB(139, 69, 19);RGB(160, 82, 45);RGB(165, 42, 42);RGB(128, 0, 0);RGB(85, 107, 47);RGB(128, 128, 0);RGB(107, 142, 35);RGB(154, 205, 50);RGB(50, 205, 50);RGB(0, 255, 0);RGB(124, 252, 0);RGB(127, 255, 0);RGB(173, 255, 47);RGB(0, 255, 127);RGB(0, 250, 154);RGB(144, 238, 144);RGB(152, 251, 152);RGB(143, 188, 143);RGB(102, 205, 170);RGB(60, 179, 113);RGB(46, 139, 87);RGB(34, 139, 34);RGB(0, 128, 0);RGB(0, 100, 0);RGB(0, 255, 255);RGB(0, 255, 255);RGB(224, 255, 255);RGB(175, 238, 238);RGB(127, 255, 212);RGB(64, 224, 208);RGB(72, 209, 204);RGB(0, 206, 209);RGB(32, 178, 170);RGB(95, 158, 160);RGB(0, 139, 139);RGB(0, 128, 128);RGB(176, 196, 222);RGB(176, 224, 230);RGB(173, 216, 230);RGB(135, 206, 235);RGB(135, 206, 250);RGB(0, 191, 255);RGB(30, 144, 255);RGB(100, 149, 237);RGB(70, 130, 180);RGB(65, 105, 225);RGB(0, 0, 255);RGB(0, 0, 205);RGB(0, 0, 139);RGB(0, 0, 128);RGB(25, 25, 112);RGB(230, 230, 250);RGB(216, 191, 216);RGB(221, 160, 221);RGB(238, 130, 238);RGB(218, 112, 214);RGB(255, 0, 255);RGB(255, 0, 255);RGB(186, 85, 211);RGB(147, 112, 219);RGB(138, 43, 226);RGB(148, 0, 211);RGB(153, 50, 204);RGB(139, 0, 139);RGB(128, 0, 128);RGB(75, 0, 130);RGB(72, 61, 139);RGB(106, 90, 205);RGB(123, 104, 238);RGB(255, 255, 255);RGB(255, 250, 250);RGB(240, 255, 240);RGB(245, 255, 250);RGB(240, 255, 255);RGB(240, 248, 255);RGB(248, 248, 255);RGB(245, 245, 245);RGB(255, 245, 238);RGB(245, 245, 220);RGB(253, 245, 230);RGB(255, 250, 240);RGB(255, 255, 240);RGB(250, 235, 215);RGB(250, 240, 230);RGB(255, 240, 245);RGB(255, 228, 225);RGB(220, 220, 220);RGB(211, 211, 211);RGB(192, 192, 192);RGB(169, 169, 169);RGB(128, 128, 128);RGB(105, 105, 105);RGB(119, 136, 153);RGB(112, 128, 144);RGB(47, 79, 79);RGB(0, 0, 0)";

        let drawingBoardHueContainer = document.getElementById("drawingBoardHueContainer");
        drawingBoardHueContainer.addEventListener('click', DrawingColor.object.hueOnClick);

        let drawingBoardhueColors = document.getElementById("drawingBoardhueColors");
        drawingBoardhueColors.addEventListener('mouseleave', function () { DrawingColor.object.borderChangeOnMouseLeave(drawingBoardhueColors); });
        drawingBoardhueColors.addEventListener('mouseenter', function () { DrawingColor.object.borderChangeOnMouseEnter(drawingBoardhueColors); });
        drawingBoardhueColors.addEventListener('click', DrawingColor.object.hueColorsOnClick);


        let MoreColorsBack = document.getElementById("MoreColorsBack");
        MoreColorsBack.addEventListener('mouseleave', function () { DrawingColor.object.borderChangeOnMouseLeave(MoreColorsBack); });
        MoreColorsBack.addEventListener('mouseenter', function () { DrawingColor.object.borderChangeOnMouseEnter(MoreColorsBack); });
        MoreColorsBack.addEventListener('click', DrawingColor.object.backFromMoreColorsClick);

        let moreColorsElement = document.getElementById("moreColorsElement");
        moreColorsElement.addEventListener('mouseleave', function () { DrawingColor.object.borderChangeOnMouseLeave(moreColorsElement); });
        moreColorsElement.addEventListener('mouseenter', function () { DrawingColor.object.borderChangeOnMouseEnter(moreColorsElement); });
        moreColorsElement.addEventListener('click', DrawingColor.object.moreColorsClick);

        let x11ColorsImage = document.getElementById("x11ColorsImage");
        x11ColorsImage.addEventListener('click', DrawingColor.object.imageOnClick);


        let drawingBackGroundColor = document.getElementById("drawingBackGroundColor");
        drawingBackGroundColor.addEventListener('mouseleave', function () { DrawingColor.object.borderChangeOnMouseLeave(drawingBackGroundColor); });
        drawingBackGroundColor.addEventListener('mouseenter', function () { DrawingColor.object.borderChangeOnMouseEnter(drawingBackGroundColor); });
        drawingBackGroundColor.addEventListener('click', function () { DrawingColor.object.colorToSelectClick(drawingBackGroundColor);});


        let drawingColor = document.getElementById("drawingColor");
        drawingColor.addEventListener('mouseleave', function () { DrawingColor.object.borderChangeOnMouseLeave(drawingColor); });
        drawingColor.addEventListener('mouseenter', function () { DrawingColor.object.borderChangeOnMouseEnter(drawingColor); });
        drawingColor.addEventListener('click', function () { DrawingColor.object.colorToSelectClick(drawingColor); });


        let drawingBoardColorsToPick = document.getElementById("drawingBoardColorsToPick");
        drawingBoardColorsToPick.addEventListener('mouseleave', function () { DrawingColor.object.borderChangeOnMouseLeave(drawingBoardColorsToPick); });
        drawingBoardColorsToPick.addEventListener('mouseenter', function () { DrawingColor.object.borderChangeOnMouseEnter(drawingBoardColorsToPick); });
        drawingBoardColorsToPick.addEventListener('click', function () { DrawingColor.object.colorSelectorClick(this); });
        
    }


    imageOnClick() {
    var rect = document.getElementById("x11ColorsImage").getBoundingClientRect();
    var offsetX = window.event.clientX - rect.left;
    var index = Math.floor((offsetX / 21));
    var color = DrawingColor.object.colors.split(";")[index];

    DrawingColor.object.setSelectedColor(color);
}

    hueColorsOnClick() {
        var hueColorsImage = document.getElementById("drawingBoardhueColors");
        var rect = hueColorsImage.getBoundingClientRect();

        var x = Math.round(window.event.clientX - rect.left); var y = Math.round(window.event.clientY - rect.top);

    var rgb = window.hueColors[y][x];

    var color = "RGB(".concat(rgb.redValue, ",", rgb.greenValue, ",", rgb.blueValue, ")");

    DrawingColor.object.setSelectedColor(color);
}

    setSelectedColor(color) {
        DrawingColor.object.addPreviousColorElement();
     DrawingColor.object.setSelectedColorWithNoAlphaColorsChange(color);
    }

    setSelectedColorWithNoAlphaColorsChange(color) {
        if (DrawingColor.object.colorToSelect === 0) {
            document.getElementById("drawingColor").style.backgroundColor = color;
            DrawingColor.object.currentDrawingColor = color;
            DrawingColor.object.currentDrawingColorRGBA = DrawingColor.object.getRGBAFromString(color);
        }
        else {
            DrawingColor.object.setElementWait("drawingBoard");

            setTimeout(function () {
                document.getElementById("drawingBackGroundColor").style.backgroundColor = color;
                DrawingColor.object.currentBackgroundColor = color;
                DrawingColor.object.currentBackgroundColorRGBA = DrawingColor.object.getRGBAFromString(color);

                drawingObject.updateBackGroundColorData(DrawingColor.object.currentBackgroundColorRGBA);
                drawingObject.updateAllPartitions();
            }, 0);
        }
 }

 hueOnClick() {
     DrawingColor.object.setElementWait("drawingBoardhueColors");
     var rect = document.getElementById("drawingBoardhueColors").getBoundingClientRect();
    var offsetX = window.event.clientX - rect.left;
    document.getElementById("drawingBoardHue").style.marginLeft = (offsetX + 'px');
    var hueColors = DrawingColor.object.GetHueColors(offsetX);
    window.hueColors = hueColors;
    pngWorkerClient.postWorkerMessage({ rawData: hueColors, imageHeight: 239, imageWidth: 360, rawDataCount: 0, messageId: 1 }, function (imageData) { DrawingColor.object.updateHeuColors(imageData); DrawingColor.object.stopElementWait("drawingBoardhueColors"); });
 }

 alphaColorOnClick(element) {
     
     let rect = document.getElementById(element.id).getBoundingClientRect();
     let offsetX = window.event.clientX - rect.left;
     offsetX = offsetX >= 197 ? 200 : offsetX;
     offsetX = offsetX <= 3 ? 0 : offsetX;
     let offsetXForMargin = offsetX === 200 ? 197 : offsetX;
     document.getElementById(element.children[0].id).style.marginLeft = (offsetXForMargin + 'px');
     let currentColorElementId = element.id === "drawingBoardAlphaColorContainer" ? "drawingColor" : "drawingBackGroundColor";
     let rgba = document.getElementById(currentColorElementId).style.backgroundColor.split("(")[1].split(")")[0];
     let rgbaFragments = rgba.split(",");
     let newRgba = "rgba(".concat(rgbaFragments[0], ",", rgbaFragments[1], ",", rgbaFragments[2], ",", ((offsetX >= 197 ? 0 : (255 - (offsetX + (offsetX <= 3 ? 0 : 55)))) / 255), ")");

     DrawingColor.object.setSelectedColorWithNoAlphaColorsChange(newRgba);

 }

 previousColorElementAddEvents(element) {
     element.setAttribute('onmouseleave', "DrawingShapes.object.borderChangeOnMouseLeave(this);");
     element.setAttribute('onmouseenter', "DrawingShapes.object.borderChangeOnMouseEnter(this);");
     element.setAttribute('onclick', "DrawingColor.object.setSelectedColor(this.style.backgroundColor);");
 }

 addPreviousColorElement()
 {
     DrawingColor.object.previousColorElementIndex++;
     let previousColorElementContainer = DrawingColor.object.colorToSelect === 0 ? "drawingBoardPreviousColorContainer" : "drawingBoardPreviousBackGroundColorContainer";
     let previousColorElementContainerElement = document.getElementById(previousColorElementContainer);
     if (previousColorElementContainerElement.style.display === "none")
     {
         previousColorElementContainerElement.style.display = "flex";
     }

     let previousColor = DrawingColor.object.colorToSelect === 0 ? document.getElementById("drawingColor").style.backgroundColor : document.getElementById("drawingBackGroundColor").style.backgroundColor;
     let colorWasUsedPreviously = false;
     for (let i = 0; i < previousColorElementContainerElement.children.length; i++)
     {
         if (previousColorElementContainerElement.children[i].style.backgroundColor === previousColor)
         {
             colorWasUsedPreviously = true;
             break;
         }
     }

     if (!colorWasUsedPreviously)
     {
         let previousColorElementType = DrawingColor.object.colorToSelect === 0 ? "1" : "2";
         let previousColorElementId = "previousColorElementIndex_".concat(previousColorElementType, "_", DrawingColor.object.previousColorElementIndex);

         let previousColorELementContent = "<div id='" + previousColorElementId + "' style='margin-top:2px; margin-left:2px; margin-right:2px; height: 30px; cursor: pointer; width: 30px; min-width: 30px; border: 2px solid white; border-radius:5px ; padding: 0px; font-weight:bold; position: relative; z-index:300; background-color:" + previousColor + "'></div>";

         previousColorElementContainerElement.insertAdjacentHTML("beforeend", previousColorELementContent);
         DrawingColor.object.previousColorElementAddEvents(document.getElementById(previousColorElementId));
     }
 }
    

 colorOnChangeAlpha(color, alphaElementId) {
     if (color && color.split(",").length >= 3 && alphaElementId && document.getElementById(alphaElementId))
     {
         DrawingColor.object.setElementWait(alphaElementId);
         var alphaColors = DrawingColor.object.GetAlphaColors(color);
         pngWorkerClient.postWorkerMessage({ rawData: alphaColors, imageHeight: 10, imageWidth: 200, rawDataCount: 0, messageId: 1 }, function (imageData) { DrawingColor.object.updateAlphaColors(imageData, alphaElementId); DrawingColor.object.stopElementWait(alphaElementId); });
     }
 }


 updateHeuColors(pngWorkerImageData) {
    let base64StringData = pngWorkerImageData.imageData;
    if (base64StringData) {
        let dataUrl = "Data: image/png ;base64,".concat(base64StringData);

        let initialStyle = 'height: 239px; cursor:pointer; width:360px; border:2px solid white; padding:0px; position:relative; z-index:60; overflow:auto; margin-top:4px; margin:auto';
        let drawingBoardhueColors = document.getElementById("drawingBoardhueColors");
        drawingBoardhueColors.setAttribute("style", initialStyle.concat(";background-image:url('", dataUrl, "')"));
        
    }
 }


 updateAlphaColors(pngWorkerImageData, alphaElementId) {
     let base64StringData = pngWorkerImageData.imageData;
     if (base64StringData) {
         let dataUrl = "Data: image/png ;base64,".concat(base64StringData);

         let initialStyle = 'height: 10px; cursor:pointer; width:200px; border:2px solid white; padding:0px; z-index:60; margin-top:4px';
         let drawingBoardAlphaColors = document.getElementById(alphaElementId);
         drawingBoardAlphaColors.setAttribute("style", initialStyle.concat(";background-image:url('", dataUrl, "')"));

     }
 }



 GetHueColors(hue) {
    var hueColors = [];

    for (var i = 0; i < 239; i++) {
        window.i = 238 - i;
        for (var j = 0; j < 360; j++) {
            if (hueColors[238 - i] === undefined) {
                hueColors[238 - i] = [];
            }
            window.j = 359 - j;
            var hueData = DrawingColor.object.GetRGB(hue, j / 360, i / 239);

            hueColors[238 - i][359 - j] = { alphaValue: 255, redValue: hueData[0], greenValue: hueData[1], blueValue: hueData[2] };
        }
    }

    return hueColors;
 }

 GetAlphaColors(color)
 {
     let alphaColors = [];
     if (color && color.split(",").length >= 3)
     {
         let colorRGBAFragments = color.split(",");
         let colorRGBA = [];
         colorRGBA.push(Number(colorRGBAFragments[0]));
         colorRGBA.push(Number(colorRGBAFragments[1]));
         colorRGBA.push(Number(colorRGBAFragments[2]));

         for (let i = 0; i < 10; i++) {
             alphaColors[i] = [];
             for (let j = 0; j < 200; j++) {
                 alphaColors[i][j] = { alphaValue: j >= 197 ? 255 : (255 - (j+(j<=3?0:56))), redValue: colorRGBA[0], greenValue: colorRGBA[1], blueValue: colorRGBA[2] };
             }
         }
     }
     return alphaColors;
 }

 AddToRecentColors() {

 }

 RoundTo2Decimals(value) {
    var s = 0;
    var s1 = (value).toString().split(".");
    if (s1.length === 1) {
        s = value;
    }
    else {
        s = Number(s1[0].concat(s1[1].length > 0 ? "." : "", s1[1].length > 0 ? s1[1].charAt(0) : "", s1[1].length > 1 ? s1[1].charAt(1) : ""));
    }
    return s;
}


 GetRGB(h, s, l) {
    var c = (1 - Math.abs((2 * l) - 1)) * s;
    var h1 = h / 60;

    var x = c * (1 - Math.abs((h1 % 2) - 1));

    var r1g1b1 = [];

    if (0 <= h1 && 1 >= h1) {
        r1g1b1[0] = c;
        r1g1b1[1] = x;
        r1g1b1[2] = 0;
    }

    else if (1 <= h1 && 2 >= h1) {
        r1g1b1[0] = x;
        r1g1b1[1] = c;
        r1g1b1[2] = 0;
    }

    else if (2 <= h1 && 3 >= h1) {
        r1g1b1[0] = 0;
        r1g1b1[1] = c;
        r1g1b1[2] = x;
    }

    else if (3 <= h1 && 4 >= h1) {
        r1g1b1[0] = 0;
        r1g1b1[1] = x;
        r1g1b1[2] = c;
    }

    else if (4 <= h1 && 5 >= h1) {
        r1g1b1[0] = x;
        r1g1b1[1] = 0;
        r1g1b1[2] = c;
    }

    else if (5 <= h1 && 6 > h1) {
        r1g1b1[0] = c;
        r1g1b1[1] = 0;
        r1g1b1[2] = x;
    }
    else {
        r1g1b1[0] = 0;
        r1g1b1[1] = 0;
        r1g1b1[2] = 0;
    }
    var m = l - (0.5 * c);

    var r = Math.floor((r1g1b1[0] + m) * 255);
    var g = Math.floor((r1g1b1[1] + m) * 255);
    var b = Math.floor((r1g1b1[2] + m) * 255);


    return [r, g, b];
}

 getTestItemData(i1, j1) {
    for (var i = 0; i < DrawingColor.object.misMatchingItemsData.length; i++) {
        var item = DrawingColor.object.misMatchingItemsData[i];
        if (item.i === i1 && item.j === j1) {
            return item;
        }
    }
    return undefined;
}

 moreColorsClick() {
    document.getElementById("colorSelectorContainer").style.display = "none";
    document.getElementById("MoreColorsContainer").style.display = "block";
    DrawingColor.object.setElementWait('drawingBoardhueColors');

    var colorToBeSelected = DrawingColor.object.colorToSelect === 0 ? DrawingColor.object.currentDrawingColor : DrawingColor.object.currentBackgroundColor;

    var rgb = DrawingColor.object.getRGBAFromString(colorToBeSelected);
    var hue = DrawingColor.object.GetHue(rgb.r, rgb.g, rgb.b);

    document.getElementById("drawingBoardHue").style.marginLeft = (hue + 'px');
    var hueColors = DrawingColor.object.GetHueColors(hue);
    window.hueColors = hueColors;
    pngWorkerClient.postWorkerMessage({ rawData: hueColors, imageHeight: 239, imageWidth: 360, rawDataCount: 0, messageId: 1 }, function (imageData) {
    DrawingColor.object.updateHeuColors(imageData); DrawingColor.object.stopElementWait('drawingBoardhueColors');});
}

 backFromMoreColorsClick() {
    document.getElementById("MoreColorsContainer").style.display = "none";
    document.getElementById("colorSelectorContainer").style.display = "block";
}

 colorSelectorClick(element) {
    var drawingBoardColorContainerDisplay = document.getElementById("drawingBoardColorContainer").style.display;

    if (drawingBoardColorContainerDisplay === 'none') {
        document.getElementById("drawingBoardColorContainer").style.display = 'block';
        DrawingColor.object.backFromMoreColorsClick();
        element.style.borderColor = 'darkgrey';

        DrawingColor.object.colorOnChangeAlpha(DrawingColor.object.currentDrawingColor.split("(")[1].split(")")[0], "drawingBoardAlphaColorContainer");
        DrawingColor.object.colorOnChangeAlpha(DrawingColor.object.currentBackgroundColor.split("(")[1].split(")")[0], "drawingBoardBackGroundAlphaColorContainer");
    }
    else {
        document.getElementById("drawingBoardColorContainer").style.display = 'none';
        element.style.borderColor = 'white';
    }
}

 borderChangeOnMouseEnter(element) {
     element.style.borderWidth = (DrawingColor.object.getNumberValue(element.style.borderWidth) * 2) + 'px';
}
 borderChangeOnMouseLeave(element) {
     element.style.borderWidth = (DrawingColor.object.getNumberValue(element.style.borderWidth) / 2) + 'px';
}

 getNumberValue(styleValue) {
    var numberValue = "";
    for (var i = 0; i < styleValue.length; i++) {
        if (isNaN(styleValue.charAt(i))) {
            break;
        }
        numberValue += styleValue.charAt(i);
    }

    return Number(numberValue);
}

 colorToSelectClick(element) {
    if (element.id === 'drawingColor') {
        DrawingColor.object.colorToSelect = 0;
        element.style.borderColor = 'darkgrey';
        document.getElementById("drawingBackGroundColor").style.borderColor = 'black';
    }
    else {
        DrawingColor.object.colorToSelect = 1;
        element.style.borderColor = 'darkgrey';
        document.getElementById("drawingColor").style.borderColor = 'black';
    }

}
    
 setElementWait(element) {
     DrawingColor.object.waitImageIdCount++;

     if (!DrawingColor.object.ElementsWithWait) {
         DrawingColor.object.ElementsWithWait = {};
     }
     DrawingColor.object.ElementsWithWait[element] = {};
     var waitImage = DrawingColor.object.addWaitImageContent(DrawingColor.object.waitImageIdCount, element);
     var waitImageContainerId = "waitImageContainer" + DrawingColor.object.waitImageIdCount;
     var waitImageId = "waitImage".concat(DrawingColor.object.waitImageIdCount);
     DrawingColor.object.ElementsWithWait[element].waitImageId = waitImageId;
     DrawingColor.object.ElementsWithWait[element].waitImageContainerId = waitImageContainerId;

     DrawingColor.object.animateWaitImage(element);

}

 stopElementWait(element) {
     if (DrawingColor.object.ElementsWithWait[element])
     {
         let htmlElement = document.getElementById(DrawingColor.object.ElementsWithWait[element].waitImageContainerId);
         if (htmlElement)
         {
             htmlElement.remove();
         }
         DrawingColor.object.stopAnimateWaitImage(DrawingColor.object.ElementsWithWait[element].waitImageAnimateIntervalId);
         delete DrawingColor.object.ElementsWithWait[element];
     }
}

 animateWaitImage(element) {

     DrawingColor.object.ElementsWithWait[element].waitImageAnimateIntervalId = window.setInterval(function () {
         var waitImageContainerId = DrawingColor.object.ElementsWithWait[element].waitImageContainerId;
         var waitImageId = DrawingColor.object.ElementsWithWait[element].waitImageId;

         var waitImageContainer = document.getElementById(waitImageContainerId);
         var waitImage = null;
         if (waitImageContainer) {
             waitImage = waitImageContainer.contentWindow.document.getElementById(waitImageId);;
         }
        if (waitImage) {
            waitImage.style.transform = 'rotateZ(' + ((DrawingColor.object.getImageRotationValue(waitImage.style.transform) + 30) % 360) + 'deg)';
        }
        else {
            DrawingColor.object.stopAnimateWaitImage(DrawingColor.object.ElementsWithWait[element].waitImageAnimateIntervalId);
            DrawingColor.object.setElementWait(element);
        }
     }, 300);

 }



 stopAnimateWaitImage(intervalId) {
     window.clearInterval(intervalId);
}

 getImageRotationValue(rotateContent) {
    var rotateNumber = "";
    for (var i = 0; i < rotateContent.length; i++) {
        if (isNaN(rotateContent.charAt(i)) === false) {
            rotateNumber += rotateContent.charAt(i);
        }

    }
    return Number(rotateNumber);
}


 GetHue(r, g, b) {
    var R = r / 255;
    var B = b / 255;
    var G = g / 255;

    var RGB = [R, G, B];

    var m = Math.min(RGB[0], RGB[1], RGB[2]);
    var M = Math.max(RGB[0], RGB[1], RGB[2]);
    var c = M - m;

    if (M === R) {
        return (((G - B) / c) % 6) * 60;
    }


    if (M === G) {
        return (((B - R) / c) + 2) * 60;
    }


    if (M === B) {
        return (((R - G) / c) + 4) * 60;
    }

    return 0;
}

 getRGBAFromString(rgbaString) {

    var rgbaStrings = rgbaString.split(',');

    var r = Number(rgbaStrings[0].split('(')[1]);
    var g = Number(rgbaStrings[1]);
    var b = Number(rgbaStrings.length === 4 ? rgbaStrings[2] : rgbaStrings[2].split(')')[0] );
    var a = Math.round((Number(rgbaStrings.length === 4 ? rgbaStrings[3].split(')')[0] : 1)) * 255); 
    return { r:r, g:g, b:b, a:a };
 }

 addWaitImageContent(waitImageIndex, elementId) {
     let iframeElement= "<iframe draggable='false' id='waitImageContainer".concat(waitImageIndex, "' style='min-height:1px; height:100%; min-width:1px; width:100%; position:absolute; background-color: rgba(0,0,0,0.4);   border: 3px solid darkgrey; border-radius: 5px; display: flex; align-items: center; z-index:200; top:0px; left:0px'></iframe>");

     document.getElementById(elementId).insertAdjacentHTML('beforeend', iframeElement);
     let waitImageElement = "<div  draggable='false'  style='min-height:1px; height:100%; min-width:1px; width:100%; position:absolute; display: flex; align-items: center; z-index:200; top:0px; left:0px; overflow:hidden'><div draggable='false' id='waitImage".concat(waitImageIndex, "' style='height: 10%; min-height:0.1px; min-width:0.1px; width:10%; background-color: rgba(255, 242, 0,1); margin:auto; padding:0px; color: rgba(255, 0, 0,1);font-weight:bold; position:relative; z-index:60; transform:rotateZ(0deg); background-image:repeating-conic-gradient(yellow 10%, green 20%); border-radius: 50%;height: 100px;width: 100px;background-color: green'></div></div>");
     document.getElementById("waitImageContainer".concat(waitImageIndex)).contentWindow.document.getElementsByTagName("body")[0].insertAdjacentHTML("beforeend", waitImageElement);
 }

}

let drawingColor = new DrawingColor();