class ImageDragDrop
{
    constructor() {
        ImageDragDrop.object = this;
        ImageDragDrop.object.readingFailed = false;
        ImageDragDrop.object.reader;
        ImageDragDrop.object.imageReaderResult;
        ImageDragDrop.object.filename;
        ImageDragDrop.object.waitImageData = null;
        ImageDragDrop.object.startX = 0;
        ImageDragDrop.object.startY = 0;
    }
    

 readerError() {
    alert('File upload failed.');
    ImageDragDrop.object.readingFailed = true;
    ImageDragDrop.object.imageReaderResult = null;
}

 readerComplete() {
     if (!ImageDragDrop.object.readingFailed) {
         ImageDragDrop.object.imageReaderResult = ImageDragDrop.object.reader.result;
         ImageDragDrop.object.updateImage(ImageDragDrop.object.imageReaderResult);
    }
     ImageDragDrop.object.readingFailed = false;
}

 readerStart() {
     DrawingColor.object.setElementWait("drawingBoard");
     //ImageDragDrop.object.waitImageData = waitImageData;
}

 allowDrop(event) {
    event.preventDefault();
}

 drop(e) {
     e.preventDefault();

     var rect = document.getElementById("drawingBoard").getBoundingClientRect();
     ImageDragDrop.object.startX = window.event.clientX - rect.left;
     ImageDragDrop.object.startY = window.event.clientY - rect.top;

    ImageDragDrop.object.reader = new FileReader();
    ImageDragDrop.object.reader.onloadstart = ImageDragDrop.object.readerStart;
    ImageDragDrop.object.reader.onerror = ImageDragDrop.object.readerError;
    ImageDragDrop.object.reader.onload = ImageDragDrop.object.readerComplete;

    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        var file = e.dataTransfer.files[0];
        if (file) {
            ImageDragDrop.object.filename = file.name;
            ImageDragDrop.object.reader.readAsDataURL(file);
        }
    }
}

 updateImage(imageReaderResult1) {
    if (imageReaderResult1) {
        let xmlHttpRequest = new XMLHttpRequest();
        xmlHttpRequest.onreadystatechange = function () {
            if (xmlHttpRequest.readyState === 4 && xmlHttpRequest.status === 200) {
                var resultData = JSON.parse(xmlHttpRequest.responseText).resultData;
                if (resultData) {
                    let imageData = {};
                    imageData.Data = resultData;
                    imageData.waitImageData = ImageDragDrop.object.waitImageData;
                    imageData.startX = ImageDragDrop.object.startX;
                    imageData.startY = ImageDragDrop.object.startY;
                    drawingObject.updateWithImage(imageData);
                }
            }
        };
        xmlHttpRequest.open("POST", "/Png/GetImageData", true);
        let formData = new FormData();
        let imagedata = imageReaderResult1.split("base64,")[1];
        formData.append("imageContentData", imagedata);
        formData.append('filename', ImageDragDrop.object.filename);
        xmlHttpRequest.send(formData);
    }
}

}