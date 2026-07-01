class PngWorkerClient {

    constructor() {
        PngWorkerClient.object = this;
        PngWorkerClient.object.callBacks = [];
        PngWorkerClient.object.messages = [];

        PngWorkerClient.object.CreatedPngWorkersCount = 10;
        PngWorkerClient.object.PngWorkers = [];
        PngWorkerClient.object.CreatedPngWorkersClientCounts = 1;
        PngWorkerClient.object.CreatedPngWorkerstClientsInitializationIndex = 1;
        PngWorkerClient.object.CreatedPngWorkersCountClientsInitializationIndex = 0;
        PngWorkerClient.object.pendingWorkerMessageIntervalId = 0;
        PngWorkerClient.object.workerMessagesPending = true;

        PngWorkerClient.object.pendingWorkerMessageIndex = 0;
        PngWorkerClient.object.pendingWorkerMessage = [];
    }

    initializePngWorkers() {

        while (PngWorkerClient.object.CreatedPngWorkersCountClientsInitializationIndex <= PngWorkerClient.object.CreatedPngWorkersCount) {
            PngWorkerClient.object.PngWorkers.push(PngWorkerClient.object.initializePngWorker(PngWorkerClient.object.CreatedPngWorkersCountClientsInitializationIndex));
            PngWorkerClient.object.CreatedPngWorkersCountClientsInitializationIndex++;
        }
    }

    initializePngWorker(index)
    {
        var pngWorker = new Worker("/Png/PngWorker.js");
        let worker = { PngWorker: pngWorker };
        worker.index = index;
        worker.messageIndex = 0;
        worker.PngWorker.onmessage = function (workerMessageData) {
            console.log("Handling PngWorker client onmessage...");
            PngWorkerClient.object.onWorkerMessage(workerMessageData, index);
        };

        worker.callBacks = {};
        worker.isAvailable = true;
        return worker;
    }

    postWorkerMessage(data, callBack)
    {
        console.log("Handling postWorkerMessage...");
        let messagePosted = PngWorkerClient.object.posWorkerMessageAction(data, callBack);

        if (!messagePosted) {
            console.log("PostWorkerMessage message not posted...");
            PngWorkerClient.object.pendingWorkerMessageIndex++;
            PngWorkerClient.object.pendingWorkerMessage.push({ data: data, callBack: callBack });
            if (!PngWorkerClient.object.workerMessagesPending) {
                PngWorkerClient.object.pendingWorkerMessageIntervalId = setInterval(function () {
                    if (PngWorkerClient.object.workerMessagesPending) {
                        let message = PngWorkerClient.object.pendingWorkerMessage[0];
                        let messagePosted1 = PngWorkerClient.object.posWorkerMessageAction(message.data, message.callBack);
                        if (messagePosted1) {
                            PngWorkerClient.object.pendingWorkerMessage.shift();
                        }
                    }
                    PngWorkerClient.object.workerMessagesPending = PngWorkerClient.object.pendingWorkerMessage.length !== 0;
                    if (!PngWorkerClient.object.workerMessagesPending) {
                        clearInterval(PngWorkerClient.object.pendingWorkerMessageIntervalId);
                    }

                }, 10);
            }
        }
        else {
            console.log("PostWorkerMessage message posted...");
        }
        
    }

    posWorkerMessageAction(data, callBack) {

        let worker = PngWorkerClient.object.getAvailablePngWorker();
        if (worker) {
            worker.messageIndex++;
            if (callBack) {
                worker.callBacks[worker.messageIndex] = callBack;
            }
            worker.isAvailable = false;
            data.messageIndex = worker.messageIndex;
            console.log("Posting PngWorker message...");
            worker.PngWorker.postMessage(data);
            console.log("PngWorker message Posted...");

            if (Initializer.object.loggingEnabled) {
                if (data.partition)
                {
                    console.log("Updated partition: " + data.partition.partitionIndex + " using worker: " + worker.index);
                }
                else {
                    console.log("Updated using worker: " + worker.index);
                }
            }
            return true;
        }
        return false;
    };

    getAvailablePngWorker()
    {
        for (let i = 0; i < PngWorkerClient.object.PngWorkers.length; i++)
        {
            if (PngWorkerClient.object.PngWorkers[i].isAvailable)
            {
                return PngWorkerClient.object.PngWorkers[i];
            }
        }
        return null;
    }


    onWorkerMessage(message, workerIndex)
    {
        if (message && message.data && message.data.messageIndex)
        {
            let worker = PngWorkerClient.object.PngWorkers[workerIndex];

            if (worker.callBacks[message.data.messageIndex])
            {
                worker.callBacks[message.data.messageIndex](message.data);
                delete worker.callBacks[message.data.messageIndex];
                worker.isAvailable = true;
            }

            if (Initializer.object.loggingEnabled) {
                if (message.data.partition) {
                    console.log("Updated partition: " + message.data.partition.partitionIndex + " using worker: " + worker.index);
                }
                else {
                    console.log("Updated using worker: " + worker.index);
                }
            }
        }
    }
}

let pngWorkerClient = new PngWorkerClient();
pngWorkerClient.initializePngWorkers();