class Initializer {

    constructor() {
        Initializer.object = this;
        Initializer.object.loggingEnabled = true;
    }
    initialize() {
        drawingObject = new Drawing("drawingBoard");
        drawingShapes = new DrawingShapes();
        eraser = new Eraser(drawingObject, drawingShapes);
        pincilSize = new PincilSize();
        drawingBoardResizer = new DrawingBoardResizer();
        imageDragDrop = new ImageDragDrop();
        colorFillElement = new ColorFillElement(drawingShapes);
        gridLinesElement = new GridLinesElement(drawingShapes);
        drawingImageDownloadElement = new DrawingImageDownloadElement(drawingShapes);
        numberLetterShapeElements = new NumberLetterShapeElements(drawingShapes);
        numbersAndLetters = new NumbersAndLetters();
    }
}


let drawingObject;
let drawingShapes;

let eraser;
let pincilSize;
let drawingBoardResizer;
let imageDragDrop;
let colorFillElement;
let gridLinesElement;
let drawingImageDownloadElement;
let numberLetterShapeElements;
let numbersAndLetters;
let initializer = new Initializer();
initializer.initialize();