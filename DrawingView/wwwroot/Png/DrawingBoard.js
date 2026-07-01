class DrawingBoard {
    constructor() {
        DrawingBoard.object = this;
        DrawingBoard.object.DrawingBoardElementId = "drawingBoard";
        DrawingBoard.object.DrawingBoardDataKey = "DrawingBoardData";
    }

    getDrawingBoardElement() {
        return document.getElementById(DrawingBoard.object.DrawingBoardElementId);
    }


    saveDrawingBoard() {
        window.localStorage.setItem(DrawingBoard.object.DrawingBoardDataKey, JSON.stringify(Drawing.object.rawData.referenceImage));
    }

    drawingBoardDataExists()
    {
        let localStorageData = window.localStorage.getItem(DrawingBoard.object.DrawingBoardDataKey);
        return localStorageData !== null && localStorageData !== undefined && localStorageData !== "";
    }

    getDrawingBoardData() {
        try {
            if (DrawingBoard.object.drawingBoardDataExists())
            {
                let localStorageData = JSON.parse(window.localStorage.getItem(DrawingBoard.object.DrawingBoardDataKey));
                if (localStorageData.length && localStorageData[0] && localStorageData[0].length)
                {
                    return localStorageData;
                }
            }
        }
        catch (err)
        {
            return null;
        }
        let localStorageData = window.localStorage.getItem(DrawingBoard.object.DrawingBoardDataKey);
        return localStorageData !== null && localStorageData !== undefined && localStorageData !== "";
    }
}
let drawingBoard = new DrawingBoard();