class NumberLetterShapeElements {
    constructor(drawingShapes) {
        NumberLetterShapeElements.object = this;
        NumberLetterShapeElements.object.drawingShapes = drawingShapes;
        NumberLetterShapeElements.object.SelectedNumberLetterShapeElementId = undefined;
        NumberLetterShapeElements.object.SelectedNumberLetterShape = undefined;

        NumberLetterShapeElements.object.NumberShapeElementsElementId = 'drawingBoardNumbers';
        NumberLetterShapeElements.object.LetterShapeElementsElementId = 'drawingBoardLetters';

        NumberLetterShapeElements.object.NumberShapeElementsContainerId = 'drawingBoardNumbersContainer';
        NumberLetterShapeElements.object.LetterShapeElementsContainerId = 'drawingBoardLettersContainer';

        NumberLetterShapeElements.object.shapeItems = [];
        NumberLetterShapeElements.object.drawingShapes.addEventListenersToShapeElement(NumberLetterShapeElements.object.NumberShapeElementsElementId);
        NumberLetterShapeElements.object.drawingShapes.addEventListenersToShapeElement(NumberLetterShapeElements.object.LetterShapeElementsElementId);

        let numberElements = document.getElementById(NumberLetterShapeElements.object.NumberShapeElementsContainerId).children;

        let letterElements = document.getElementById(NumberLetterShapeElements.object.LetterShapeElementsContainerId).children;

        for (let i = 0; i < numberElements.length; i++) {
            numberElements[i].addEventListener('click', NumberLetterShapeElements.object.NumberLetterShapeElementClick);
            numberElements[i].addEventListener('mouseleave', function (e) { DrawingShapes.object.borderChangeOnMouseLeave(document.getElementById(e.target.id)); e.stopPropagation(); });
            numberElements[i].addEventListener('mouseenter', function (e) { DrawingShapes.object.borderChangeOnMouseEnter(document.getElementById(e.target.id)); e.stopPropagation(); });
        }
        for (let i = 0; i < letterElements.length; i++) {
            letterElements[i].addEventListener('click', NumberLetterShapeElements.object.NumberLetterShapeElementClick);
            letterElements[i].addEventListener('mouseleave', function (e) { DrawingShapes.object.borderChangeOnMouseLeave(document.getElementById(e.target.id)); e.stopPropagation(); });
            letterElements[i].addEventListener('mouseenter', function (e) { DrawingShapes.object.borderChangeOnMouseEnter(document.getElementById(e.target.id)); e.stopPropagation(); });
        }

    }

    NumberLetterShapeElementClick(e) {
        let element = document.getElementById(e.target.id);
        let styleBorderColor = element.style.borderColor;
        
        let numberElements = document.getElementById(NumberLetterShapeElements.object.NumberShapeElementsContainerId).children;
        let letterElements = document.getElementById(NumberLetterShapeElements.object.LetterShapeElementsContainerId).children;
        for (let i = 0; i < numberElements.length; i++) {
            numberElements[i].style.borderColor = 'rgb(255, 255, 255)';
        }

        for (let i = 0; i < letterElements.length; i++) {
            letterElements[i].style.borderColor = 'rgb(255, 255, 255)';
        }

        if (styleBorderColor === 'rgb(0, 0, 0)') {
            element.style.borderColor = 'rgb(255, 255, 255)';
            NumberLetterShapeElements.object.SelectedNumberLetterShapeElementId = undefined;
            NumberLetterShapeElements.object.SelectedNumberLetterShape = undefined;
        }
        else {
            element.style.borderColor = 'rgb(0, 0, 0)';
            NumberLetterShapeElements.object.SelectedNumberLetterShapeElementId = e.target.id;
            NumberLetterShapeElements.object.SelectedNumberLetterShape = e.target.id.split("_")[1];
            DrawingShapes.object.selectedShape = NumberLetterShapeElements.object.SelectedNumberLetterShape + "_";
        }
        e.stopPropagation();
    }


    getDrawingShapeData(drawingData) {
        if (drawingData && drawingData.origin && drawingData.end && drawingData.origin.x && drawingData.origin.y && drawingData.end.x && drawingData.end.y && Math.abs(Math.round(drawingData.origin.x) - Math.round(drawingData.end.x))<=70) {
            let origin = drawingData.origin;
            let end = drawingData.end;

            let shapeData = [];
            let shapeDataRaw = NumbersAndLetters.object.getNumberOrLetter(NumberLetterShapeElements.object.SelectedNumberLetterShape, !isNaN(NumberLetterShapeElements.object.SelectedNumberLetterShape), Math.abs(Math.round(origin.x) - Math.round(end.x)));
            for (let i = 0; i < shapeDataRaw.length; i++)
            {
                let row = shapeDataRaw[i];
                for (let j = 0; j < row.length; j++)
                {
                    if (!row[j].isBackGround)
                    {
                        shapeData.push({ x: Math.round(origin.x) + i, y: Math.round(origin.y) + j });
                    }
                }
            }
            return shapeData;
        }
        return [];
    }

    onShapeElementClick() {
        document.getElementById(NumberLetterShapeElements.object.NumberShapeElementsElementId).style.borderColor = 'rgb(255, 255, 255)';
        document.getElementById(NumberLetterShapeElements.object.NumberShapeElementsContainerId).style.display = 'none';

        document.getElementById(NumberLetterShapeElements.object.LetterShapeElementsElementId).style.borderColor = 'rgb(255, 255, 255)';
        document.getElementById(NumberLetterShapeElements.object.LetterShapeElementsContainerId).style.display = 'none';

        if (NumberLetterShapeElements.object.SelectedNumberLetterShapeElementId) {
            document.getElementById(NumberLetterShapeElements.object.SelectedNumberLetterShapeElementId).style.borderColor = 'rgb(255, 255, 255)';
            NumberLetterShapeElements.object.SelectedNumberLetterShapeElementId = undefined;
            NumberLetterShapeElements.object.SelectedNumberLetterShape = undefined;
        }
    }

    onNumberLetterElementClicked(element) {
        if (element.id === NumberLetterShapeElements.object.NumberShapeElementsElementId) {
            document.getElementById(NumberLetterShapeElements.object.NumberShapeElementsContainerId).style.display = 'block';
        }
        if (element.id === NumberLetterShapeElements.object.LetterShapeElementsElementId) {
            document.getElementById(NumberLetterShapeElements.object.LetterShapeElementsContainerId).style.display = 'block';
        }
    }


}
