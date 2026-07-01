
class GridLines {
    constructor() {
        GridLines.object = this;
        GridLines.object.GridLinesColorRGB = null;
    }

    AddRemoveGridLines(drawindData)
    {
        if (drawindData && drawindData.referenceImage && drawindData.referenceImage.length && drawindData.gridLinesColorRGB && drawindData.backgroundColor)
        {
            if (drawindData.gridLinesColorRGB && drawindData.isAddGridLines===true)
            {
                for (let i = 0; i < drawindData.referenceImage.length; i++)
                {
                    var row = drawindData.referenceImage[i];
                    for (let j = 0; j < row.length; j++)
                    {
                        if ((((i % 50) === 0 && (j % 7 === 0)) || ((j % 50) === 0 && (i % 7 === 0))) && row[j].isBackGround)
                        {
                            row[j].redValue = drawindData.gridLinesColorRGB.r;
                            row[j].greenValue = drawindData.gridLinesColorRGB.g;
                            row[j].blueValue = drawindData.gridLinesColorRGB.b;
                            row[j].isGridLine = true;
                        }
                    }
                }
                return true;
            }
            else if (drawindData.backgroundColor && drawindData.isAddGridLines===false)
            {
                for (let i = 0; i < drawindData.referenceImage.length; i++) {
                    var row1 = drawindData.referenceImage[i];
                    for (let j = 0; j < row1.length; j++) {
                        if (row1[j].isBackGround) {
                            row1[j].redValue = drawindData.backgroundColor.r;
                            row1[j].greenValue = drawindData.backgroundColor.g;
                            row1[j].blueValue = drawindData.backgroundColor.b;
                            if (row1[j].isGridLine === true)
                            {
                                delete row1[j].isGridLine;
                            }
                        }
                    }
                }
                return true;
            }
        }
        return false;
    }
}

let gridLines = new GridLines();