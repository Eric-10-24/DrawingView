class Base64 {
    constructor() {
        Base64.object = this;
    }
    
    Encode(byteArray) {
        let base64String = "";
        if (byteArray && byteArray.length)
        {
            let buffer = [];
            let bufferString = "";
            let currentReaderLocation = 0;

            while (currentReaderLocation < byteArray.length)
            {
                buffer = byteArray.slice(currentReaderLocation, currentReaderLocation + 3);

                if (buffer.length == 3)
                {
                    bufferString = Base64.object.getCompleteByteString(buffer[0].toString(2)) + Base64.object.getCompleteByteString(buffer[1].toString(2)) + Base64.object.getCompleteByteString(buffer[2].toString(2));
                    base64String += Base64.object.BinaryValueMap[bufferString.slice(0, 6)] + Base64.object.BinaryValueMap[bufferString.slice(6, 12)] + Base64.object.BinaryValueMap[bufferString.slice(12, 18)] + Base64.object.BinaryValueMap[bufferString.slice(18, 24)];
                }

                if (buffer.length == 2)
                {
                    bufferString = Base64.object.getCompleteByteString(buffer[0].toString(2)) + Base64.object.getCompleteByteString(buffer[1].toString(2));
                    base64String += Base64.object.BinaryValueMap[bufferString.slice(0, 6)] + Base64.object.BinaryValueMap[bufferString.slice(6, 12)] + Base64.object.BinaryValueMap[bufferString.slice(12, 16).concat('00')] + '=';
                }
                if (buffer.length == 1) {
                    bufferString = Base64.object.getCompleteByteString(buffer[0].toString(2));
                    base64String += Base64.object.BinaryValueMap[bufferString.slice(0, 6)] + Base64.object.BinaryValueMap[bufferString.slice(6, 8).concat('0000')] + '==';
                }
                currentReaderLocation += 3;
            }
        }
        return base64String;
    };

    getCompleteByteString(byteString)
    {
        if (byteString != undefined && byteString != null) {
            let emptyBytelengths = ["00000000", "0000000", "000000", "00000", "0000", "000", "00", "0", ""];
            return emptyBytelengths[byteString.length].concat(byteString);
        }
        return "";
    }

    Decode() {
        //TODO: Add a decoder
    };

}
let base64 = new Base64();

Base64.object.BinaryValueMap = {
    "000000": "A", "010000": "Q", "100000": "g", "110000": "w",
    "000001": "B", "010001": "R", "100001": "h", "110001": "x",
    "000010": "C", "010010": "S", "100010": "i", "110010": "y",
    "000011": "D", "010011": "T", "100011": "j", "110011": "z",
    "000100": "E", "010100": "U", "100100": "k", "110100": "0",
    "000101": "F", "010101": "V", "100101": "l", "110101": "1",
    "000110": "G", "010110": "W", "100110": "m", "110110": "2",
    "000111": "H", "010111": "X", "100111": "n", "110111": "3",
    "001000": "I", "011000": "Y", "101000": "o", "111000": "4",
    "001001": "J", "011001": "Z", "101001": "p", "111001": "5",
    "001010": "K", "011010": "a", "101010": "q", "111010": "6",
    "001011": "L", "011011": "b", "101011": "r", "111011": "7",
    "001100": "M", "011100": "c", "101100": "s", "111100": "8",
    "001101": "N", "011101": "d", "101101": "t", "111101": "9",
    "001110": "O", "011110": "e", "101110": "u", "111110": "+",
    "001111": "P", "011111": "f", "101111": "v", "111111": "/",
};


